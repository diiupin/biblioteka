// Вход в библиотеку: проезд по залу. Показывается при первом заходе, повторить можно ссылкой внизу шкафа.
(()=>{
const KEY='dsu-intro';
function intro(){
 const d=document.createElement('dialog');d.id='intro';d.setAttribute('aria-labelledby','it');
 d.innerHTML=`<canvas aria-hidden="true"></canvas><div class="in"><h2 id="it">Библиотека<br>Di Sign University</h2>
<p>Более 50 книг для дизайнера: основы и типографика, цвет и бренд, клиенты и мышление, история искусства и романы.</p>
<p>Возьми книгу с полки: внутри описание, чем она пригодится, и ссылка на Литрес или Яндекс Книги. Подписка сервиса оплачивается отдельно.</p>
<p class="tease">А в самом низу есть запретная секция…</p><button type="button" autofocus>Войти в библиотеку</button></div>`;
 document.body.append(d);typo(d);d.showModal();document.documentElement.style.overflow='hidden';
 const cv=d.querySelector('canvas'),calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
 let gl,u={},raf,t0=0,done=false;
 const finish=()=>{if(done)return;done=true;try{localStorage.setItem(KEY,'1')}catch(e){}scrollTo(0,0);d.classList.add('out');
  setTimeout(()=>{cancelAnimationFrame(raf);gl&&gl.getExtension('WEBGL_lose_context')?.loseContext();d.close();d.remove();document.documentElement.style.overflow=''},600)};
 d.addEventListener('cancel',e=>{e.preventDefault();finish()});
 d.querySelector('button').onclick=()=>{if(calm||!gl)return finish();if(!t0){t0=performance.now();d.classList.add('go')}};
 // фото зала: дальний план, пол в перспективе и повторы ближнего пролёта с колоннами на своих глубинах
 const load=src=>new Promise((ok,no)=>{const i=new Image();i.onload=()=>ok(i);i.onerror=no;i.src=src});
 Promise.all([load('assets/hall.webp?v=16'),load('assets/hall-card.webp?v=16')]).then(imgs=>{if(done)return;gl=cv.getContext('webgl',{antialias:false});if(!gl)return;
  const pr=gl.createProgram();
  [[gl.VERTEX_SHADER,'attribute vec2 p;void main(){gl_Position=vec4(p,0,1);}'],
   [gl.FRAGMENT_SHADER,`precision highp float;uniform sampler2D t,f;uniform vec2 r;uniform float s,d,top;
vec2 uv(vec2 v){return vec2(v.x/.5625+.5,v.y+.59);}
void main(){vec2 px=vec2(gl_FragCoord.x,r.y-gl_FragCoord.y);
 vec2 q=vec2((px.x-r.x*.5)/s,(px.y-top)/s-.59);
 float far=5.-d;
 vec3 c=texture2D(t,uv(q*far/5.)).rgb;
 if(q.y*far>.187){float k=.187/q.y,w=d+k;
  vec3 g=texture2D(t,uv(q*k/w)).rgb;
  // плитка повторяется: берём её из ближнего куска пола, чтобы не расплывалась
  float n=w>.876?.576+mod(w-.576,.299):w;
  if(w>.576&&k<2.2)g=mix(texture2D(t,uv(vec2(q.x*k,.187)/n)).rgb,g,smoothstep(1.4,2.2,k));
  c=g;}
 for(int i=7;i>=0;i--){float z=1.+.52*float(i)-d;
  if(z>.1){vec2 w=uv(q*z);
   if(w.x>0.&&w.x<1.&&w.y>0.&&w.y<1.){vec4 m=texture2D(f,w);
    c=mix(c,m.rgb*clamp(1.1-.1*z,.62,1.),m.a*smoothstep(.1,.4,z));}}}
 float y=(px.y-top)/s;
 float edge=smoothstep(0.,.05,y)*(1.-smoothstep(.93,1.,y))*(1.-smoothstep(.22,.281,abs(q.x)));
 gl_FragColor=vec4(mix(vec3(.114,.039,.012),c,edge),1.);}`]].forEach(([type,src])=>{const sh=gl.createShader(type);gl.shaderSource(sh,src);gl.compileShader(sh);gl.attachShader(pr,sh)});
  gl.linkProgram(pr);if(!gl.getProgramParameter(pr,gl.LINK_STATUS)){gl=null;return}gl.useProgram(pr);
  gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);
  const a=gl.getAttribLocation(pr,'p');gl.enableVertexAttribArray(a);gl.vertexAttribPointer(a,2,gl.FLOAT,false,0,0);
  imgs.forEach((img,n)=>{gl.activeTexture(gl.TEXTURE0+n);gl.bindTexture(gl.TEXTURE_2D,gl.createTexture());gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,img);
   [gl.TEXTURE_WRAP_S,gl.TEXTURE_WRAP_T].forEach(k=>gl.texParameteri(gl.TEXTURE_2D,k,gl.CLAMP_TO_EDGE));gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR)});
  ['t','f','r','s','d','top'].forEach(n=>u[n]=gl.getUniformLocation(pr,n));gl.uniform1i(u.t,0);gl.uniform1i(u.f,1);
  const born=performance.now();
  const frame=now=>{raf=requestAnimationFrame(frame);
   const k=Math.min(devicePixelRatio||1,2),W=Math.round(cv.clientWidth*k),H=Math.round(cv.clientHeight*k);
   if(cv.width!=W||cv.height!=H){cv.width=W;cv.height=H;gl.viewport(0,0,W,H)}
   const p=t0?Math.min(1,(now-t0)/4200):0,e=p*p*(3-2*p),tall=H>W;
   const m=Math.min(1,e*2.2),full=Math.min(Math.max(W/.5625,H),H*1.3),s0=tall?Math.max(W/.5625,H*.92):H*1.15,s=s0+(full-s0)*m;
   const top0=Math.min(0,H*(tall?.33:.38)-.59*s0),top=top0+((H-s)*.55-top0)*m;
   const idle=calm?0:.025*(1-Math.cos((now-born)/3200));
   gl.uniform2f(u.r,W,H);gl.uniform1f(u.s,s);gl.uniform1f(u.d,idle*(1-e)+3.3*e);gl.uniform1f(u.top,top);
   gl.drawArrays(gl.TRIANGLES,0,3);
   if(p>.88)finish()};
  raf=requestAnimationFrame(frame);cv.classList.add('on')}).catch(()=>{});
}
let seen;try{seen=localStorage.getItem(KEY)}catch(e){}
document.querySelector('#again').onclick=intro;
if(!seen)intro();
})();
