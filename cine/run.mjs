import fs from 'node:fs'
import http from 'node:http'
import {spawn} from 'node:child_process'
import {tmpdir} from 'node:os'
import {join} from 'node:path'
const temp=fs.mkdtempSync(join(tmpdir(),'snow-film-')),mode=process.argv[2]||'test'
let chrome
const server=http.createServer(async(req,res)=>{
 let path=req.url.split('?')[0].slice(1)||'index.html'
 if(req.method==='POST'){
 let bytes=[];for await(const x of req)bytes.push(x)
 if(/^\d+\.jpg$/.test(path))fs.writeFileSync('shots/'+path,Buffer.concat(bytes))
 else console.log(Buffer.concat(bytes).toString().slice(0,1200))
 res.end('ok')
 if(path==='done'||path==='fail'){chrome.kill();server.close();if(path==='fail')process.exitCode=1}
 return}
 if(!/^[\w./-]+$/.test(path)||path.includes('..'))return res.writeHead(400).end()
 let f=['movie.js','art.js'].includes(path)?path:'../app/'+path
 if(!fs.existsSync(f)||!fs.statSync(f).isFile())return res.writeHead(404).end()
 let data=fs.readFileSync(f)
 if(path==='index.html')data=data.toString().replace('<script type="module" src="/jiangge.js"></script>','<script type="module" src="/movie.js"></script>')
 res.setHeader('Content-Type',({js:'text/javascript',html:'text/html',css:'text/css',json:'application/json'})[path.split('.').pop()]||'application/octet-stream')
 res.end(data)
})
server.listen(0,'127.0.0.1',()=>{
 chrome=spawn('/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',['--headless=new','--no-first-run','--no-default-browser-check','--user-data-dir='+temp,'--window-size=1600,987','--force-device-scale-factor=1','--disable-background-timer-throttling','http://127.0.0.1:'+server.address().port+'/?'+mode],{stdio:'ignore'})
 chrome.on('exit',()=>{server.close();fs.rmSync(temp,{recursive:true,force:true,maxRetries:4})})
})
