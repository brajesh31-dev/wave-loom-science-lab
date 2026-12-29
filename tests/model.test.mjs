import test from "node:test";
import assert from "node:assert/strict";
import {
  compute,controller,OPEN,CONSTRUCTIVE,CANCEL,N
}
from "../site/model.mjs";
test("full finite configuration and independent sampled oracle",()=>{
  let checked=0,points=0;
  for(let a=0;
  a<=6;
  a++)for(let b=0;
  b<=6;
  b++)for(let fa=1;
  fa<=6;
  fa++)for(let fb=1;
  fb<=6;
  fb++)for(let pa=0;
  pa<4;
  pa++)for(let pb=0;
  pb<4;
  pb++){
    const s={
      a,b,fa,fb,pa,pb
    },r=compute(s);
    const expected=Math.sqrt(Math.max(0,(a*a+b*b)/2+(fa===fb?a*b*[1,0,
    -1,0][(pa-pb+4)%4]:0)));
    assert.ok(Math.abs(r.rms-expected)<1e-10);
    let peak=0;
    for(let i=0;
    i<N;
    i++){
      const t=2*Math.PI*i/N,q=(x,p)=>[Math.sin(x),Math.cos(x),-Math.sin(x),
      -Math.cos(x)][p],x=a*q(fa*t,pa),y=b*q(fb*t,pb);
      assert.ok(Math.abs(x-r.points[i].a)<1e-10);
      assert.ok(Math.abs(y-r.points[i].b)<1e-10);
      assert.ok(Math.abs(x+y-r.points[i].sum)<1e-10);
      peak=Math.max(peak,Math.abs(x+y));
      points++;
    }
    assert.ok(Math.abs(peak-r.max)<1e-10);
    assert.equal(r.points.length,N+1);
    assert.ok(Math.abs(r.points[0].sum-r.points[N].sum)<1e-10);
    checked++;
  }
  assert.equal(checked,28224);
  assert.equal(points,3386880);
});
test("bounded transactions and presets",()=>{
  let c=controller();
  c.preset(CANCEL);
  assert.deepEqual(c.state.applied,OPEN);
  assert.ok(c.apply());
  assert.ok(compute(c.state.applied).max<1e-10);
  assert.equal(c.apply(),false);
  assert.ok(c.undo());
  assert.deepEqual(c.state.applied,OPEN);
  c.preset(CONSTRUCTIVE);
  assert.ok(c.apply());
  assert.ok(Math.abs(compute(c.state.applied).max-8)<1e-10);
  for(let i=0;
  i<40;
  i++){
    c.set("a",i%2);
    c.apply();
  }
  assert.equal(c.state.history,32);
  c.reset();
  assert.deepEqual(c.state.applied,OPEN);
  assert.equal(c.state.history,0);
  assert.throws(()=>c.set("a",7));
  assert.throws(()=>c.set("other",0));
});
