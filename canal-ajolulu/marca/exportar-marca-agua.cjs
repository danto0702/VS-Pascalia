const {chromium}=require('playwright');(async()=>{const b=await chromium.launch(),p=await b.newPage({viewport:{width:600,height:600}});
await p.goto('file://'+__dirname+'/marca-agua.html');await p.waitForTimeout(500);
await p.locator('#m').screenshot({path:__dirname+'/../out/ajolulu-marca-de-agua.png',omitBackground:true});await b.close()})()
