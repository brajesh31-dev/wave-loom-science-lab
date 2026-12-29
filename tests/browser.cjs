const assert=require("node:assert/strict"),fs=require("node:fs"),path=require("node:path"),
http=require("node:http"),{
  chromium
}
=require("playwright");
const root=path.resolve(__dirname,"../site"),prefix="/wave-loom-science-lab/",
known=new Set(fs.readdirSync(root,{
  recursive:true
}).filter(f=>fs.statSync(path.join(root,f)).isFile())),mime={
  ".html":"text/html",".mjs":"text/javascript",".css":"text/css",".svg":"image/svg+xml",
  ".xml":"application/xml",".txt":"text/plain"
};
const server=http.createServer((req,res)=>{
  let u=new URL(req.url,"http://localhost"),file=u.pathname===prefix?"index.html":
    u.pathname.startsWith(prefix)?u.pathname.slice(prefix.length):"";
  let ok=known.has(file);
  if(!ok)file="404.html";
  res.writeHead(ok?200:404,{
    "Content-Type":mime[path.extname(file)]||"text/plain"
  });
  res.end(fs.readFileSync(path.join(root,file)));
});
async function run(browser,url,width,motion){
  const context=await browser.newContext({
    viewport:{
      width,height:900
    },hasTouch:width<=390,reducedMotion:motion
  }),page=await context.newPage(),errors=[];
  page.on("pageerror",e=>errors.push(e.message));
  assert.equal((await page.goto(url)).status(),200);
  const read=id=>page.locator("#"+id).textContent(),pathd=()=>page.locator("#traceSum").getAttribute("d");
  await page.waitForFunction(()=>document.getElementById("traceSum").hasAttribute("d"));
  const opening=await pathd();
  assert.equal(await read("rms"),"3.536");
  assert.equal((opening.match(/[ML]/g)||[]).length,121);
  assert.equal(await page.locator("#undo").isDisabled(),true);
  await page.locator("#a").focus();
  await page.keyboard.press("End");
  assert.equal(await read("oa"),"6");
  assert.equal(await pathd(),opening);
  const click=async id=>{
    if(width<=390)await page.locator("#"+id).tap();
    else await page.locator("#"+id).click();
  };
  await click("construct");
  assert.equal(await pathd(),opening);
  await click("apply");
  assert.equal(await read("max"),"8.000");
  assert.equal(await read("rms"),"5.657");
  const construct=await pathd();
  assert.notEqual(construct,opening);
  await page.locator("#probe").focus();
  await page.keyboard.press("Home");
  for(let i=0;
  i<15;
  i++)await page.keyboard.press("ArrowRight");
  assert.equal(await read("i"),"15");
  assert.equal(await read("va"),"4.000");
  assert.equal(await read("vs"),"8.000");
  assert.equal(await page.locator("#probeDot").getAttribute("cy"),"80");
  await click("cancel");
  assert.equal(await pathd(),construct);
  await click("apply");
  assert.equal(await read("max"),"0.000");
  assert.equal(await read("rms"),"0.000");
  assert.equal(await read("vs"),"0.000");
  assert.equal(await read("vb"),"-4.000");
  assert.equal(await page.locator("#probeDot").getAttribute("cy"),"200");
  assert.equal(await read("history"),"2");
  await click("apply");
  assert.equal(await read("history"),"2");
  await click("undo");
  assert.equal(await pathd(),construct);
  assert.equal(await read("i"),"15");
  assert.equal(await page.locator("#pb").inputValue(),"0");
  assert.equal(await read("vs"),"8.000");
  await click("reset");
  assert.equal(await pathd(),opening);
  assert.equal(await read("i"),"0");
  assert.equal(await read("history"),"0");
  assert.equal(await page.locator("#b").inputValue(),"3");
  assert.equal(await page.locator("#fb").inputValue(),"3");
  assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
  assert.equal((await page.goto(url+"absent")).status(),404);
  assert.deepEqual(errors,[]);
  await context.close();
}
(async()=>{
  assert.ok(process.env.CHROMIUM_PATH);
  await new Promise(r=>server.listen(0,"127.0.0.1",r));
  let browser=await chromium.launch({
    executablePath:process.env.CHROMIUM_PATH,headless:true,args:["--no-sandbox"]
  });
  try{
    for(let width of [1280,768,390,320])for(let motion of ["reduce","no-preference"])await run(browser,
    "http://127.0.0.1:"+server.address().port+prefix,width,motion);
  }
  finally{
    await browser.close();
    server.close();
  }
})().catch(e=>{
  console.error(e);
  server.close();
  process.exitCode=1;
});
