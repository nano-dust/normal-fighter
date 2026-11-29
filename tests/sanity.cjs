const fs=require("node:fs"),vm=require("node:vm"),assert=require("node:assert/strict"),path=require("node:path");
const ctx=vm.createContext({console});
for(const file of ["traits.js","debuffs.js","game.js"])vm.runInContext(fs.readFileSync(path.join(__dirname,"..",file),"utf8"),ctx,{filename:file});
vm.runInContext(`
function check(ok,label){if(!ok)throw new Error(label);}
let count=0;
for(const m of ["male","female"]){
 const list=TRAITS[m], ids=new Set(list.map(x=>x.id));
 check(ids.size===list.length,"duplicate trait IDs");
 for(const x of list)check(RULES.some(d=>d.req.length===1&&d.req[0]===x.id),"missing base rule "+x.id);
 const titles=new Set(RULES.map(d=>d.title));check(titles.size===RULES.length,"duplicate rule titles");
 for(let seed=0;seed<100;seed++){
  for(const x of list){
   const r={picked:new Set([x.id]),seed};
   check(calculate(m,r).active.length===0,"single trait budget");
   if(x.group)for(const y of list)if(y.id!==x.id&&y.group===x.group)check(blocked(y,r,list),"exclusive group");
  }
  let selected=[];
  for(const x of list){
   if(blocked(x,{picked:new Set(selected)},list))continue;
   const before=calculate(m,{picked:new Set(selected),seed});
   selected.push(x.id);
   const after=calculate(m,{picked:new Set(selected),seed});
   const reverse=calculate(m,{picked:new Set(selected.slice().reverse()),seed});
   check(JSON.stringify(after.active)===JSON.stringify(reverse.active),"order independence");
   check(after.cost>55||after.active.length===0,"safe budget");
   check(after.active.every(d=>d.req.every(id=>selected.includes(id))&&!d.ban.some(id=>selected.includes(id))),"invalid active rule");
   for(const d of before.active){
    if(!d.ban.some(id=>selected.includes(id)))check(after.active.some(a=>a.title===d.title),"unexpected disappearing debuff "+d.title);
   }
   count++;
  }
 }
}
console.log("PASS: "+count+" incremental scenarios");
`,ctx);