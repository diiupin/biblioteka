// Вход в библиотеку: проезд по залу. Показывается при первом заходе, повторить можно ссылкой внизу шкафа.
(()=>{
const KEY='dsu-intro';
function intro(){
 const d=document.createElement('dialog');d.id='intro';d.setAttribute('aria-labelledby','it');
 d.innerHTML=`<canvas aria-hidden="true"></canvas><div class="in"><h2 id="it">Библиотека<br>Di Sign University</h2>
<p>${document.querySelector('#cnt').textContent}: основы и типографика, цвет и бренд, клиенты и мышление, история искусства и романы.</p>
<p>Возьми книгу с полки: внутри описание, чем она пригодится, и ссылка на Литрес или Яндекс Книги. Подписка сервиса оплачивается отдельно.</p>
<p class="tease">А в самом низу есть запретная секция…</p><button type="button" autofocus>Войти в библиотеку</button></div>`;
 document.body.append(d);d.showModal();document.documentElement.style.overflow='hidden';
 const cv=d.querySelector('canvas'),calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
 let gl,u={},raf,t0=0,done=false;
 const finish=()=>{if(done)return;done=true;try{localStorage.setItem(KEY,'1')}catch(e){}scrollTo(0,0);d.classList.add('out');
  setTimeout(()=>{cancelAnimationFrame(raf);gl&&gl.getExtension('WEBGL_lose_context')?.loseContext();d.close();d.remove();document.documentElement.style.overflow=''},600)};
 d.addEventListener('cancel',e=>{e.preventDefault();finish()});
 d.querySelector('button').onclick=()=>{if(calm||!gl)return finish();if(!t0){t0=performance.now();d.classList.add('go')}};
 // фото зала раскладывается на пол, стены, свод и дальнюю стену, и камера идёт вперёд
 const img=new Image();img.src='assets/hall.webp';
 img.onload=()=>{if(done)return;gl=cv.getContext('webgl',{antialias:false});if(!gl)return;
  const pr=gl.createProgram();
  [[gl.VERTEX_SHADER,'attribute vec2 p;void main(){gl_Position=vec4(p,0,1);}'],
   [gl.FRAGMENT_SHADER,`precision highp float;uniform sampler2D t;uniform vec2 r;uniform float s,z,w;
void main(){vec2 px=vec2(gl_FragCoord.x,r.y-gl_FragCoord.y);
 float top=(r.y-s)*w;
 vec2 q=vec2((px.x-r.x*.5)/s,(px.y-top)/s-.65);
 float k=(1.-z)/1.;
 k=min(k,.19/max(abs(q.x),1e-4));
 k=min(k,(q.y>0.?.085:.34)/max(abs(q.y),1e-4));
 vec2 v=q*k/(z+k)+vec2(0.,.65);
 vec3 c=texture2D(t,vec2(v.x/1.792+.5,v.y)).rgb;
 float edge=smoothstep(0.,.12,(px.y-top)/s)*(1.-smoothstep(.86,1.,(px.y-top)/s));
 gl_FragColor=vec4(mix(vec3(.114,.039,.012),c,mix(edge,1.,step(r.y-1.,s))),1.);}`]].forEach(([type,src])=>{const sh=gl.createShader(type);gl.shaderSource(sh,src);gl.compileShader(sh);gl.attachShader(pr,sh)});
  gl.linkProgram(pr);if(!gl.getProgramParameter(pr,gl.LINK_STATUS)){gl=null;return}gl.useProgram(pr);
  gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);
  const a=gl.getAttribLocation(pr,'p');gl.enableVertexAttribArray(a);gl.vertexAttribPointer(a,2,gl.FLOAT,false,0,0);
  gl.bindTexture(gl.TEXTURE_2D,gl.createTexture());gl.texImage2D(gl.TEXTURE_2D,0,gl.RGB,gl.RGB,gl.UNSIGNED_BYTE,img);
  [gl.TEXTURE_WRAP_S,gl.TEXTURE_WRAP_T].forEach(n=>gl.texParameteri(gl.TEXTURE_2D,n,gl.CLAMP_TO_EDGE));gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);
  ['r','s','z','w'].forEach(n=>u[n]=gl.getUniformLocation(pr,n));
  const born=performance.now();
  const frame=now=>{raf=requestAnimationFrame(frame);
   const k=Math.min(devicePixelRatio||1,2),W=Math.round(cv.clientWidth*k),H=Math.round(cv.clientHeight*k);
   if(cv.width!=W||cv.height!=H){cv.width=W;cv.height=H;gl.viewport(0,0,W,H)}
   const p=t0?Math.min(1,(now-t0)/3600):0,e=p*p*(3-2*p),tall=H>W;
   const s0=Math.max(W/1.792,H*(tall?.66:1)),s=s0+(Math.max(W/1.792,H)-s0)*Math.min(1,e*2.2);
   const idle=calm?0:.035*(1-Math.cos((now-born)/3200));
   gl.uniform2f(u.r,W,H);gl.uniform1f(u.s,s);gl.uniform1f(u.z,idle*(1-e)+.76*e);gl.uniform1f(u.w,s<H-1?.06:.5);
   gl.drawArrays(gl.TRIANGLES,0,3);
   if(p>.86)finish()};
  raf=requestAnimationFrame(frame);cv.classList.add('on')};
}
let seen;try{seen=localStorage.getItem(KEY)}catch(e){}
document.querySelector('#again').onclick=intro;
if(!seen)intro();
})();
