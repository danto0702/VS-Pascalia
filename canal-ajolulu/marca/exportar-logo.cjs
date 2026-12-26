const {chromium}=require('playwright');(async()=>{const b=await chromium.launch(),p=await b.newPage({viewport:{width:2000,height:2800}}),o=__dirname+'/../out/';
await p.goto('file://'+__dirname+'/logo.html');await p.waitForFunction(()=>document.title.startsWith('listo'));await p.waitForTimeout(400);console.log(await p.title());
await p.locator('#logo').screenshot({path:o+'ajolulu-logo-nombre-transparente.png',omitBackground:true});
await p.locator('#perfil').screenshot({path:o+'ajolulu-foto-perfil.png'});
await p.evaluate(()=>document.body.style.background='#12b5c4');await p.locator('#logo').screenshot({path:o+'ajolulu-logo-nombre-turquesa.png'});await b.close()})()
