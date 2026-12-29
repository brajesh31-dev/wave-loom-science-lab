export const N=120;
export const OPEN=Object.freeze({
  a:4,b:3,fa:2,fb:3,pa:0,pb:0
});
function integer(v,min,max){
  if(!Number.isInteger(v)||v<min||v>max)throw new RangeError("Setting outside bounds");
  return v;
}
export function normalize(s){
  return {
    a:integer(s.a,0,6),b:integer(s.b,0,6),fa:integer(s.fa,1,6),fb:integer(s.fb,
    1,6),pa:integer(s.pa,0,3),pb:integer(s.pb,0,3)
  };
}
export function sample(s,i){
  integer(i,0,N);
  const x=2*Math.PI*i/N;
  const a=s.a*Math.sin(s.fa*x+s.pa*Math.PI/2),b=s.b*Math.sin(s.fb*x+s.pb*Math.PI/2);
  return {
    a,b,sum:a+b
  };
}
export function compute(input){
  const s=normalize(input);
  const points=Array.from({
    length:N+1
  },(_,i)=>sample(s,i)),period=points.slice(0,N);
  const max=Math.max(...period.map(p=>Math.abs(p.sum)));
  const rms=Math.sqrt(period.reduce((n,p)=>n+p.sum*p.sum,0)/N);
  return {
    points,max,rms
  };
}
export function controller(){
  let applied={
    ...OPEN
  },draft={
    ...OPEN
  },undo=[];
  return Object.freeze({
    get state(){
      return {
        applied:{
          ...applied
        },draft:{
          ...draft
        },history:undo.length
      };
    },set(key,value){
      if(!Object.hasOwn(OPEN,key))throw new TypeError("Unknown setting");
      draft=normalize({
        ...draft,[key]:value
      });
    },preset(s){
      draft=normalize(s);
    },apply(){
      if(Object.keys(OPEN).every(k=>draft[k]===applied[k]))return false;
      undo.push(applied);
      if(undo.length>32)undo.shift();
      applied={
        ...draft
      };
      return true;
    },undo(){
      if(!undo.length)return false;
      applied={
        ...undo.pop()
      };
      draft={
        ...applied
      };
      return true;
    },reset(){
      applied={
        ...OPEN
      };
      draft={
        ...OPEN
      };
      undo=[];
    }
  });
}
export const CONSTRUCTIVE=Object.freeze({
  a:4,b:4,fa:2,fb:2,pa:0,pb:0
});
export const CANCEL=Object.freeze({
  ...CONSTRUCTIVE,pb:2
});
