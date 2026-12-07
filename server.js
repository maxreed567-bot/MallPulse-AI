const http=require('node:http'), fs=require('node:fs'), path=require('node:path');
const gateway=require('./api/gateway');
const root=path.join(__dirname,'public');
const routes={
  '/':'index.html','/index.html':'index.html','/app.js':'app.js','/style.css':'style.css',
  '/images/places/cafe-one.jpg':'images/places/cafe-one.jpg',
  '/images/places/urban-grill.jpg':'images/places/urban-grill.jpg',
  '/images/places/style-hub.jpg':'images/places/style-hub.jpg',
  '/images/places/tech-zone.jpg':'images/places/tech-zone.jpg',
  '/images/places/fun-zone.jpg':'images/places/fun-zone.jpg',
 };
http.createServer((req,res)=>{
  const u=new URL(req.url,'http://localhost');
  if(u.pathname==='/api/gateway')return gateway(req,res);
  const file=Object.hasOwn(routes,u.pathname)?routes[u.pathname]:null;
  if(!file||!['GET','HEAD'].includes(req.method)){res.writeHead(file?405:404);return res.end('Not found');}
  const full=path.join(root,file);
  fs.stat(full,(err,stat)=>{
    if(err||!stat.isFile()){res.writeHead(404,{'Cache-Control':'no-store'});return res.end('Not found');}
    const contentType=file.endsWith('.jpg')?'image/jpeg':file.endsWith('.js')?'application/javascript; charset=utf-8':file.endsWith('.css')?'text/css; charset=utf-8':'text/html; charset=utf-8';
    res.writeHead(200,{'Content-Type':contentType,'X-Content-Type-Options':'nosniff','Cache-Control':file.endsWith('.jpg')?'public, max-age=3600':'no-cache'});
    if(req.method==='HEAD')return res.end();
    const stream=fs.createReadStream(full);stream.on('error',()=>res.destroy());stream.pipe(res);
  });
}).listen(process.env.PORT||3000,()=>console.log('MallPulse AI: http://localhost:'+(process.env.PORT||3000)));
