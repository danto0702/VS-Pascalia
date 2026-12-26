const {chromium}=require('playwright');(async()=>{const b=await chromium.launch(),p=await b.newPage({viewport:{width:2560,height:2300}});
await p.goto('file://'+__dirname+'/marca.html');await p.evaluate(()=>document.fonts.ready);await p.waitForTimeout(500);
await p.locator('#logo').screenshot({path:__dirname+'/../out/ajolulu-logo.png'});await p.locator('#portada').screenshot({path:__dirname+'/../out/ajolulu-portada.png'});await b.close()})()
