const {chromium}=require('playwright');(async()=>{const b=await chromium.launch(),p=await b.newPage({viewport:{width:2460,height:1102}}),o=__dirname+'/../out/';
await p.goto('file://'+__dirname+'/facebook.html');await p.waitForFunction(()=>document.title.startsWith('listo'));await p.waitForTimeout(600);console.log(await p.title());
await p.locator('#fb').screenshot({path:o+'ajolulu-portada-facebook.png'});await b.close()})()
