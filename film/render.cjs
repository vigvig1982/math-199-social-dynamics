const fs=require('fs'),path=require('path'),{chromium}=require('playwright'),{pathToFileURL}=require('url');
(async()=>{
 process.chdir(__dirname);
 const b=await chromium.launch({executablePath:process.env.CHROME_PATH,headless:true,args:['--disable-gpu','--disable-background-networking','--no-first-run']});
 try{
  let page=await b.newPage({viewport:{width:1600,height:760},offline:true});
  page.on('console',m=>console.log(m.text().slice(0,180)));
  await page.goto(pathToFileURL(path.resolve('autumn.js')).href);
  await page.setContent('<!doctype html><html><head><style>body{margin:0}</style></head><body></body></html>');
  await page.addScriptTag({content:['autumn.js','forest.js'].map(f=>fs.readFileSync(f,'utf8')).join('\n')});
  await page.evaluate(()=>{window.draw=autumnScene();document.body.append(draw(0))});
  const save=(file,data)=>{let f=Buffer.from(data.split(',')[1],'base64');fs.writeFileSync(file,f);console.log(file,f.length)};
  save('landscape.png',await page.evaluate(()=>draw(0).toDataURL()));
  save('../assets/evening.webp',await page.evaluate(()=>{let a=document.createElement('canvas');a.width=960;a.height=456;a.getContext('2d').drawImage(draw(0),0,0,a.width,a.height);return a.toDataURL('image/webp',.73)}));
  if(process.argv[2]==='encode'){
   await page.addScriptTag({path:'mux.js'});
   let movie=await page.evaluate(async({duration,fps,rate})=>encodeFilm(window.draw,duration,fps,rate),{duration:Number(process.argv[3]||15),fps:24,rate:Number(process.argv[4]||350000)});
   save('../assets/autumn.mp4',movie);
  }
 }finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
