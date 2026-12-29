import {
  N,OPEN,controller,compute,CONSTRUCTIVE,CANCEL
}
from "./model.mjs";
const $=id=>document.getElementById(id),c=controller(),keys=Object.keys(OPEN),
ns="http://www.w3.org/2000/svg";
let result;
const X=i=>20+i*680/N,Y=v=>200-v*15,fmt=v=>Math.abs(v)<0.0005?"0.000":v.toFixed(3);
function line(x1,y1,x2,y2){
  const el=document.createElementNS(ns,"line");
  for(const [k,v] of Object.entries({
    x1,y1,x2,y2
  }))el.setAttribute(k,String(v));
  $("grid").append(el);
}
for(let i=0;
i<=120;
i+=10)line(X(i),20,X(i),380);
for(let v=-12;
v<=12;
v+=3)line(20,Y(v),700,Y(v));
function probe(){
  let i=Number($("probe").value),p=result.points[i];
  $("i").textContent=i;
  $("va").textContent=fmt(p.a);
  $("vb").textContent=fmt(p.b);
  $("vs").textContent=fmt(p.sum);
  $("probeLine").setAttribute("x1",X(i));
  $("probeLine").setAttribute("x2",X(i));
  $("probeDot").setAttribute("cx",X(i));
  $("probeDot").setAttribute("cy",Y(p.sum));
}
function drafts(){
  for(const k of keys){
    $(k).value=c.state.draft[k];
    $("o"+k).textContent=c.state.draft[k];
  }
}
function update(msg){
  result=compute(c.state.applied);
  for(const [id,k] of [["traceA","a"],["traceB","b"],["traceSum","sum"]])$(id).setAttribute("d",
  result.points.map((p,i)=>(i?"L":"M")+X(i).toFixed(3)+" "+Y(p[k]).toFixed(3)).join(" "));
  const s=c.state.applied;
  $("applied").textContent="A "+s.a+" / "+s.fa+" / "+s.pa+" · B "+s.b+" / "+s.fb+" / "+s.pb;
  $("max").textContent=fmt(result.max);
  $("rms").textContent=fmt(result.rms);
  $("history").textContent=c.state.history;
  $("undo").disabled=c.state.history===0;
  $("status").textContent=msg;
  drafts();
  probe();
}
for(const k of keys)$(k).addEventListener("input",()=>{
  c.set(k,Number($(k).value));
  drafts();
  $("status").textContent="Draft changed; press Apply.";
});
$("construct").addEventListener("click",()=>{
  c.preset(CONSTRUCTIVE);
  drafts();
  $("status").textContent="Constructive draft selected.";
});
$("cancel").addEventListener("click",()=>{
  c.preset(CANCEL);
  drafts();
  $("status").textContent="Cancellation draft selected.";
});
$("apply").addEventListener("click",()=>{
  const change=c.apply();
  update(change?"Draft applied.":"No change.");
});
$("undo").addEventListener("click",()=>{
  c.undo();
  update("Previous applied study restored.");
});
$("reset").addEventListener("click",()=>{
  c.reset();
  $("probe").value=0;
  update("Opening study restored.");
});
$("probe").addEventListener("input",probe);
update("Opening study.");
