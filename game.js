// V8.24 deterministic hybrid engine.
const BUDGET=55;
const $=id=>document.getElementById(id);
const hash=s=>{let h=2166136261;for(const ch of s){h^=ch.charCodeAt(0);h=Math.imul(h,16777619)}h^=h>>>16;h=Math.imul(h,0x85ebca6b);h^=h>>>13;return (h^(h>>>16))>>>0};
const rarity={C:["COMMON",1],R:["RARE",2],E:["EPIC",4],L:["LEGENDARY",7]};
const fresh=()=>({picked:new Set(),seed:Math.floor(Math.random()*4294967296),filter:"전체",result:"",newDefects:new Set()});
let mode="male",rounds={male:fresh(),female:fresh()};
function calculate(m,r){
 const list=TRAITS[m],map=new Map(list.map(x=>[x.id,x])),ids=[...r.picked].sort(),baseCost=ids.reduce((n,id)=>n+map.get(id).cost,0),boost=traumaMode(m,r),cost=effectiveKarma(baseCost,boost),over=Math.max(0,cost-BUDGET);
 const pool=RULES.filter(d=>(!d.mode||d.mode===m)&&d.req.every(id=>map.has(id))&&(!d.anyOf||d.anyOf.some(id=>map.has(id)))),active=[];
 if(over){
  let running=ids.filter(id=>map.get(id).pure).reduce((n,id)=>n+map.get(id).cost,0);
  const order=ids.filter(id=>!map.get(id).pure).sort((a,b)=>hash(r.seed+":priority:"+a)-hash(r.seed+":priority:"+b)||a.localeCompare(b));
  const compatible=d=>d.req.every(id=>r.picked.has(id))&&(!d.anyOf||d.anyOf.some(id=>r.picked.has(id)))&&!d.ban.some(id=>r.picked.has(id));
  for(const id of order){
   running+=map.get(id).cost;
   if(effectiveKarma(running,boost)<=BUDGET)continue;
   const choices=pool.filter(d=>d.req.length===1&&!d.anyOf&&d.req[0]===id&&compatible(d)).sort((a,b)=>hash(r.seed+":risk:"+a.title)-hash(r.seed+":risk:"+b.title)||a.title.localeCompare(b.title));
   active.push(...choices.slice(0,effectiveKarma(running,boost)>100&&map.get(id).cost>=25?2:1));
  }
  for(const d of pool)if((d.req.length>1||d.anyOf)&&compatible(d)&&over>=(d.req.length>=3?16:1)+hash(r.seed+":combo:"+d.title)%15)active.push(d);
 }
 return {map,ids,baseCost,boost,cost,over,active:[...new Map(active.map(d=>[d.title,d])).values()].sort((a,b)=>rarity[a.grade][1]-rarity[b.grade][1]),pool};
}
function newDefectTitles(before,after){const old=new Set(before.map(d=>d.title));return new Set(after.filter(d=>!old.has(d.title)).map(d=>d.title))}
function blocked(x,r,list){return !r.picked.has(x.id)&&!!x.group&&list.some(y=>y.group===x.group&&r.picked.has(y.id))}
function karmaLevel(cost){return cost<=55?0:cost<=80?1:cost<=110?2:cost<=150?3:4}
function karmaMessage(cost){return cost<=55?"아직 감당할 수 있는 욕심입니다.":cost<=80?"업보가 쌓이기 시작합니다.":cost<=110?"모든 선택에는 대가가 따릅니다.":cost<=150?"우주는 공평합니다.":"신도 이런 배우자는 창조하지 못했습니다."}
function effectiveKarma(base,boost){return boost?Math.round(base*11/10):base}
function traumaMode(m,r){return m==="female"&&r.picked.has("looks")}
function renderPerks(s,addedPerk){
 const panel=$("perks");
 const existing=new Map([...panel.querySelectorAll(".chip[data-id]")].map(node=>[node.dataset.id,node]));
 const wanted=new Set(s.ids);
 for(const [id,node] of existing)if(!wanted.has(id)){node.remove();existing.delete(id)}
 if(!s.ids.length){if(!panel.querySelector(".empty"))panel.innerHTML='<div class="empty">평범한 이상형을 선택하세요.</div>';return}
 panel.querySelector(".empty")?.remove();
 let cursor=panel.firstElementChild;
 for(const id of s.ids){
  let chip=existing.get(id);
  if(!chip){chip=document.createElement("span");chip.className="chip";chip.dataset.id=id}
  if(chip.textContent!==s.map.get(id).name)chip.textContent=s.map.get(id).name;
  if(chip!==cursor)panel.insertBefore(chip,cursor);
  cursor=chip.nextElementSibling;
  if(id===addedPerk){chip.classList.add("chip-pop");chip.addEventListener("animationend",()=>chip.classList.remove("chip-pop"),{once:true})}
 }
}
function render(addedPerk=null){
 const r=rounds[mode],list=TRAITS[mode],s=calculate(mode,r),cats=[...new Set(list.map(x=>x.cat))];
 document.documentElement.classList.toggle("trauma-mode",traumaMode(mode,r));
 document.documentElement.style.setProperty("--accent",mode==="male"?"#ff789d":"#62dce7");
 $("male").classList.toggle("on",mode==="male");$("female").classList.toggle("on",mode==="female");
 $("karma-boost").hidden=!s.boost;
 $("cost").textContent=s.cost;$("cost").style.color=s.over?"#ff91a5":"#f1f4f6";$("count").textContent=s.active.length;
 $("fill").style.width=Math.min(100,s.cost/BUDGET*100)+"%";$("fill").style.background=s.over?"#ff6884":s.cost>=45?"#edbf76":"#70d5a5";
 const basic=s.active.filter(d=>d.req.length===1&&!d.anyOf).length;
 $("status").textContent=karmaMessage(s.cost)+(s.over?" · "+s.over+" KARMA 초과 · 기본 "+basic+"개 + 특수 조합 "+(s.active.length-basic)+"개":" · 안전 구간 "+(BUDGET-s.cost)+" KARMA 남음");
 $("filters").innerHTML=["전체",...cats].map(c=>'<button class="'+(c===r.filter?"on":"")+'" data-cat="'+c+'">'+c+'</button>').join("");
 $("filters").querySelectorAll("button").forEach(b=>b.onclick=()=>{r.filter=b.dataset.cat;render()});
 $("traits").innerHTML=cats.filter(c=>r.filter==="전체"||c===r.filter).map(c=>'<div class="cat">'+c+'</div>'+list.filter(x=>x.cat===c).map(x=>'<button class="trait '+(r.picked.has(x.id)?"on":"")+'" data-id="'+x.id+'" aria-pressed="'+r.picked.has(x.id)+'" '+(blocked(x,r,list)?"disabled":"")+'><span>'+(r.picked.has(x.id)?"✓ ":blocked(x,r,list)?"⊘ ":"＋ ")+x.name+'</span><span class="price">+'+x.cost+' KARMA</span></button>').join("")).join("");
 $("traits").querySelectorAll("button").forEach(b=>b.onclick=()=>{const x=s.map.get(b.dataset.id);if(blocked(x,r,list))return;const adding=!r.picked.has(x.id);adding?r.picked.add(x.id):r.picked.delete(x.id);r.newDefects=newDefectTitles(s.active,calculate(mode,r).active);r.result="";render(adding?x.id:null)});
 renderPerks(s,addedPerk);
 const defectHtml=s.active.length?s.active.map(d=>'<article class="db rarity-'+d.grade.toLowerCase()+' '+(d.req.length>=3?"combo-secret":(d.req.length===2||d.anyOf)?"combo-synergy":"combo-basic")+(r.newDefects.has(d.title)?" is-new":"")+'"><div class="row meta"><span class="combo-label">'+(d.req.length>=3?"✦ SECRET COMBO":(d.req.length===2||d.anyOf)?"◇ SYNERGY":"BASIC")+'</span><span class="rarity-label">'+rarity[d.grade][0]+'</span></div><h3>'+d.title+(r.newDefects.has(d.title)?' <span class="new-label">NEW</span>':'')+'</h3><p>'+d.detail+'</p><div class="meta">'+[...d.req,...(d.anyOf?d.anyOf.filter(id=>r.picked.has(id)).slice(0,1):[])].map(id=>s.map.get(id).name).join(" + ")+'</div></article>').join(""):'<div class="empty">'+(s.over?"현재 조합에서 공개할 디버프는 없습니다. 순수 장점도 KARMA는 소비합니다.":"✓ 공개된 디버프 없음 · 55 KARMA까지 안전합니다.")+'</div>';
 const defects=$("defects"); if(defects.dataset.rendered!==defectHtml){defects.innerHTML=defectHtml;defects.dataset.rendered=defectHtml}
 const finish=$("finish"),label=s.over?"그래도 만나겠습니다":"만나겠습니다"; const labelNode=$("finish-label"); if(labelNode.textContent!==label)labelNode.textContent=label; labelNode.dataset.text=label; finish.dataset.glitch=String(karmaLevel(s.cost));$("finish").disabled=!s.ids.length;$("result").innerHTML=r.result;
 $("stats").textContent="희망 조건 "+list.length+"종 · 기본 디버프 "+s.pool.filter(d=>d.req.length===1&&!d.anyOf).length+"종 · 조합 디버프 "+s.pool.filter(d=>(d.req.length>1||d.anyOf)).length+"종";
}
if(typeof document!=="undefined"){
 $("male").onclick=()=>{mode="male";render()};
 $("female").onclick=()=>{mode="female";render()};
 $("reset").onclick=()=>{rounds[mode]=fresh();render()};
 $("finish").onclick=()=>{const r=rounds[mode],s=calculate(mode,r),score=s.active.reduce((n,d)=>n+rarity[d.grade][1],0),rank=s.ids.length<3?"아직 탐색 중":!s.over?"소박한 이상형":score<=3?"이 정도는 애교죠":score<=10?"사랑으로 극복 가능?":score<=20?"조건은 분명 완벽했다":score<=40?"결혼 전 종합감사 필요":"평범남녀 레이드 최종 보스";r.result='<small>FINAL MATCH RESULT</small><h2>'+rank+'</h2>충족 조건 '+s.ids.length+'개<br>최종 KARMA '+s.cost+' / 55<br>공개 디버프 '+s.active.length+'개<br>관계 리스크 '+score+'점<br><br>조건은 모두 충족했습니다. 이상입니다.';render()};
 render();
}
