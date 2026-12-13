/* PixelRush – extra built-in games. Loaded after the main script in index.html.
   Add your own: ENGINES.myGame = () => ({reset(){}, update(dt,api){}, draw(){}, down?(x,y){}, key?(code){}})
   then push an entry into GAMES_CATALOG. Call api.over(score) to end the run. */
const rect=(x,y,w,h,c)=>{ctx.fillStyle=c;ctx.fillRect(x,y,w,h)};
const circ=(x,y,r,c)=>{ctx.fillStyle=c;ctx.beginPath();ctx.arc(x,y,r,0,7);ctx.fill()};
const tx=(s,x,y,sz,c,al="center")=>{ctx.font=`bold ${sz}px system-ui,sans-serif`;ctx.textAlign=al;ctx.fillStyle=c;ctx.fillText(s,x,y)};
const mvx=(dt,s)=>{const m=(keys.ArrowRight||keys.KeyD?1:0)-(keys.ArrowLeft||keys.KeyA?1:0);if(m)ptr.x=clamp(ptr.x+m*s*dt,0,W)};

ENGINES.snake=()=>{const C=20,cols=24,rows=21;let s,d,nd,f,t,sc;
const food=()=>{do f={x:rnd(0,cols)|0,y:rnd(0,rows)|0};while(s.some(q=>q.x==f.x&&q.y==f.y))};
const turn=(x,y)=>{if((x&&d.x==-x)||(y&&d.y==-y))return;nd={x,y}};
return{reset(){s=[{x:12,y:10},{x:11,y:10},{x:10,y:10}];d=nd={x:1,y:0};t=0;sc=0;food()},
key(c){({ArrowLeft:()=>turn(-1,0),KeyA:()=>turn(-1,0),ArrowRight:()=>turn(1,0),KeyD:()=>turn(1,0),ArrowUp:()=>turn(0,-1),KeyW:()=>turn(0,-1),ArrowDown:()=>turn(0,1),KeyS:()=>turn(0,1)})[c]?.()},
down(x,y){const h=s[0],dx=x-h.x*C-10,dy=y-h.y*C-10;Math.abs(dx)>Math.abs(dy)?turn(Math.sign(dx),0):turn(0,Math.sign(dy))},
update(dt,a){t-=dt;if(t>0)return;t=Math.max(.06,.13-sc/1500);d=nd;const h={x:s[0].x+d.x,y:s[0].y+d.y};
if(h.x<0||h.y<0||h.x>=cols||h.y>=rows||s.some(q=>q.x==h.x&&q.y==h.y))return a.over(sc);
s.unshift(h);if(h.x==f.x&&h.y==f.y){sc+=10;food()}else s.pop()},
draw(){bg("#10281f","#0a1a14");s.forEach((q,i)=>rect(q.x*C+1,q.y*C+1,C-2,C-2,i?"#35f0d0":"#fff"));circ(f.x*C+10,f.y*C+10,7,"#ff4d8d");hud(sc)}}};

ENGINES.flap=()=>{let y,v,p,t,sc;const jump=()=>{v=-300};
return{reset(){y=H/2;v=-250;p=[];t=.6;sc=0},down:jump,key(c){if(c=="Space"||c=="ArrowUp")jump()},
update(dt,a){v+=900*dt;y+=v*dt;t-=dt;if(t<=0){p.push({x:W+20,g:rnd(60,H-180),ok:0});t=1.5}
for(const o of p){o.x-=150*dt;if(!o.ok&&o.x<70){o.ok=1;sc++}
if(90>o.x&&70<o.x+50&&(y-12<o.g||y+12>o.g+120))return a.over(sc)}
p=p.filter(o=>o.x>-60);if(y>H||y<-20)a.over(sc)},
draw(){bg("#12304a","#1d5a6e");p.forEach(o=>{rect(o.x,0,50,o.g,"#35f0d0");rect(o.x,o.g+120,50,H,"#35f0d0")});circ(80,y,12,"#ffd23f");hud(sc)}}};

ENGINES.pong=()=>{let py,ay,b,sc;const serve=d=>b={x:W/2,y:H/2,vx:240*d,vy:rnd(-120,120)};
return{reset(){py=ay=H/2;sc=0;serve(-1)},
update(dt,a){const m=(keys.ArrowDown||keys.KeyS?1:0)-(keys.ArrowUp||keys.KeyW?1:0);if(m)ptr.y=clamp(ptr.y+m*420*dt,0,H);
py+=(clamp(ptr.y,40,H-40)-py)*Math.min(1,dt*18);ay+=clamp(b.y-ay,-230*dt,230*dt);
b.x+=b.vx*dt;b.y+=b.vy*dt;if(b.y<8||b.y>H-8){b.vy*=-1;b.y=clamp(b.y,8,H-8)}
if(b.vx<0&&b.x<30&&b.x>12&&Math.abs(b.y-py)<46){b.vx=Math.min(520,Math.abs(b.vx)*1.07);b.vy=clamp(b.vy+(b.y-py)*4,-400,400);sc++}
if(b.vx>0&&b.x>W-30&&b.x<W-12&&Math.abs(b.y-ay)<46){b.vx=-Math.abs(b.vx);b.vy=clamp(b.vy+(b.y-ay)*3,-400,400)}
if(b.x<0)return a.over(sc);if(b.x>W){sc+=5;serve(-1)}},
draw(){bg("#0f1f3d","#0a1428");for(let y=0;y<H;y+=30)rect(W/2-2,y,4,16,"#ffffff22");rect(16,py-40,10,80,"#35f0d0");rect(W-26,ay-40,10,80,"#ff4d8d");circ(b.x,b.y,8,"#fff");hud(sc)}}};

ENGINES.brk=()=>{let px,b,br,lv,sc;const build=()=>{br=[];for(let r=0;r<5;r++)for(let c=0;c<8;c++)br.push({x:c*60+4,y:50+r*22,r})};
return{reset(){px=W/2;lv=3;sc=0;build();b={x:W/2,y:H-60,vx:160,vy:-260}},
update(dt,a){mvx(dt,480);px+=(clamp(ptr.x,40,W-40)-px)*Math.min(1,dt*20);
b.x+=b.vx*dt;b.y+=b.vy*dt;if(b.x<5||b.x>W-5){b.vx*=-1;b.x=clamp(b.x,5,W-5)}if(b.y<5)b.vy=Math.abs(b.vy);
if(b.vy>0&&b.y>H-30&&b.y<H-14&&Math.abs(b.x-px)<46){b.vy=-Math.abs(b.vy);b.vx=(b.x-px)*6}
for(let i=0;i<br.length;i++){const k=br[i];if(b.x>k.x&&b.x<k.x+52&&b.y>k.y&&b.y<k.y+18){br.splice(i,1);b.vy=clamp(-b.vy*1.02,-520,520);sc+=10;break}}
if(!br.length){build();b.y=H-60;b.vy=-Math.abs(b.vy)}
if(b.y>H){if(--lv<=0)return a.over(sc);b={x:px,y:H-60,vx:140,vy:-280}}},
draw(){bg("#1a1040","#0d0824");br.forEach(k=>rect(k.x,k.y,52,18,`hsl(${k.r*50+300} 90% 60%)`));rect(px-40,H-24,80,10,"#35f0d0");circ(b.x,b.y,6,"#fff");hud(sc,"♥".repeat(lv)+" · ")}}};

ENGINES.mole=()=>{let m,sc,tl,t;
return{reset(){m=Array(9).fill(0);sc=0;tl=30;t=0},
down(x,y){if(y<60)return;const i=(((y-60)/120)|0)*3+Math.min(2,(x/160)|0);if(m[i]>0){m[i]=0;sc+=10}else sc=Math.max(0,sc-5)},
update(dt,a){tl-=dt;t-=dt;if(t<=0){m[rnd(0,9)|0]=Math.max(.5,1-sc/500);t=Math.max(.25,.7-sc/600)}
m=m.map(v=>Math.max(0,v-dt));if(tl<=0)a.over(sc)},
draw(){bg("#2b1d12","#1a1008");for(let i=0;i<9;i++){const x=(i%3)*160+80,y=((i/3)|0)*120+120;circ(x,y+10,44,"#0a0603");if(m[i]>0){circ(x,y-4,34,"#c98b4a");circ(x-12,y-10,5,"#000");circ(x+12,y-10,5,"#000")}}hud(sc,"⏱"+Math.ceil(tl)+" · ")}}};

ENGINES.stack=()=>{let L,x,w,dir,sp,sc,A;const h=22;
const drop=()=>{const p=L[L.length-1],lo=Math.max(x,p.x),o=Math.min(x+w,p.x+p.w)-lo;if(o<=3)return A&&A.over(sc);L.push({x:lo,w:o});w=o;sc++;sp+=7;x=0;dir=1};
return{reset(){L=[{x:140,w:200}];w=200;x=0;dir=1;sp=170;sc=0},down:drop,key(c){if(c=="Space")drop()},
update(dt,a){A=a;x+=dir*sp*dt;if(x+w>W){x=W-w;dir=-1}if(x<0){x=0;dir=1}},
draw(){bg("#1d1347","#0d0824");const off=Math.max(0,(L.length-9)*h);L.forEach((b,i)=>rect(b.x,H-30-i*h+off,b.w,h-2,`hsl(${i*18+300} 85% 60%)`));rect(x,H-30-L.length*h+off,w,h-2,"#fff");hud(sc)}}};

ENGINES.echo=()=>{let seq,st,i,t,lit;const col=["#ff4d8d","#35f0d0","#ffd23f","#6c5bff"];
const add=()=>{seq.push(rnd(0,4)|0);st="show";i=0;t=.7;lit=-1};
return{reset(){seq=[];add()},
down(x,y){if(st!="in")return;const k=(x>W/2?1:0)+(y>H/2?2:0);lit=k;t=.25;if(k!=seq[i]){st="dead";return}i++;if(i>=seq.length){st="wait";t=.6}},
update(dt,a){t-=dt;if(t>0)return;if(st=="dead")return a.over(seq.length-1);
if(lit>=0){lit=-1;t=.2;return}
if(st=="wait")add();else if(st=="show"){if(i<seq.length){lit=seq[i++];t=.5}else{st="in";i=0}}},
draw(){bg("#16112e","#16112e");col.forEach((c,k)=>{ctx.globalAlpha=lit==k?1:.35;rect((k%2)*240+4,((k/2)|0)*210+4,232,202,c)});ctx.globalAlpha=1;
tx(st=="in"?"Your turn":st=="dead"?"Wrong!":"Watch",W/2,H/2+10,30,"#fff");hud(seq.length-1)}}};

ENGINES.traffic=()=>{const LX=i=>80+i*160;let lane,px,cars,t,sc,sp,off;const mv=d=>{lane=clamp(lane+d,0,2)};
return{reset(){lane=1;px=LX(1);cars=[];t=.5;sc=0;sp=300;off=0},down(x){mv(x<W/2?-1:1)},
key(c){if(c=="ArrowLeft"||c=="KeyA")mv(-1);if(c=="ArrowRight"||c=="KeyD")mv(1)},
update(dt,a){sp=Math.min(720,300+sc*.5);sc+=sp*dt/20;off=(off+sp*dt)%60;px+=(LX(lane)-px)*Math.min(1,dt*14);
t-=dt;if(t<=0){cars.push({l:rnd(0,3)|0,y:-90});t=rnd(.45,1)*300/sp+.2}
for(const c of cars){c.y+=sp*.7*dt;if(Math.abs(px-LX(c.l))<42&&c.y+80>H-108&&c.y<H-28)return a.over(sc)}
cars=cars.filter(c=>c.y<H+20)},
draw(){rect(0,0,W,H,"#26233a");for(let y=-60+off;y<H;y+=60){rect(157,y,6,30,"#8b86b8");rect(317,y,6,30,"#8b86b8")}cars.forEach(c=>rect(LX(c.l)-25,c.y,50,80,"#ff4d8d"));rect(px-25,H-108,50,80,"#35f0d0");hud(sc)}}};

ENGINES.blast=()=>{let px,bl,en,t,ft,sc;
return{reset(){px=W/2;bl=[];en=[];t=.5;ft=0;sc=0},
update(dt,a){mvx(dt,420);px+=(clamp(ptr.x,16,W-16)-px)*Math.min(1,dt*20);
ft-=dt;if(ft<=0){bl.push({x:px,y:H-50});ft=.22}
t-=dt;if(t<=0){en.push({x:rnd(20,W-20),y:-20,v:rnd(70,120)+sc/4,hp:1});t=Math.max(.3,.9-sc/500)}
bl.forEach(b=>b.y-=520*dt);en.forEach(e=>e.y+=e.v*dt);
for(const e of en)for(const b of bl)if(!b.d&&Math.abs(b.x-e.x)<18&&Math.abs(b.y-e.y)<18){b.d=1;e.hp=0;sc+=10}
en=en.filter(e=>e.hp>0);bl=bl.filter(b=>!b.d&&b.y>-10);
for(const e of en)if(Math.hypot(e.x-px,e.y-(H-40))<24||e.y>H)return a.over(sc)},
draw(){bg("#080620","#150a30");bl.forEach(b=>rect(b.x-2,b.y,4,12,"#ffd23f"));en.forEach(e=>circ(e.x,e.y,14,"#ff4d8d"));
ctx.fillStyle="#35f0d0";ctx.beginPath();ctx.moveTo(px,H-62);ctx.lineTo(px-16,H-30);ctx.lineTo(px+16,H-30);ctx.fill();hud(sc)}}};

ENGINES.catch=()=>{let px,it,t,sc,lv;
return{reset(){px=W/2;it=[];t=.4;sc=0;lv=3},
update(dt,a){mvx(dt,460);px+=(clamp(ptr.x,40,W-40)-px)*Math.min(1,dt*20);t-=dt;
if(t<=0){it.push({x:rnd(20,W-20),y:-20,b:Math.random()<.2,e:["🍎","🍊","🍋","🍇"][rnd(0,4)|0],v:rnd(130,190)+sc/3});t=Math.max(.35,.8-sc/600)}
let bomb=0;it=it.filter(o=>{o.y+=o.v*dt;if(o.y>H-50&&o.y<H-10&&Math.abs(o.x-px)<46){if(o.b)bomb=1;else sc+=10;return 0}if(o.y>H){if(!o.b)lv--;return 0}return 1});
if(bomb||lv<=0)a.over(sc)},
draw(){bg("#10283a","#0a1622");it.forEach(o=>tx(o.b?"💣":o.e,o.x,o.y,30,"#fff"));rect(px-40,H-34,80,14,"#35f0d0");hud(sc,"♥".repeat(Math.max(0,lv))+" · ")}}};

ENGINES.memo=()=>{const E=["🍕","🚀","🎸","🐙","👾","🍩","⚡","🎲"];let c,o,mv,tm,mt,dn;const score=()=>Math.max(10,1000-mv*25-tm*5);
return{reset(){c=[...E,...E].sort(()=>Math.random()-.5).map(e=>({e,s:0}));o=[];mv=0;tm=0;mt=0;dn=0},
down(x,y){if(mt>0||y<44||y>=412)return;const i=(((y-44)/92)|0)*4+Math.min(3,(x/120)|0),k=c[i];if(!k||k.s)return;k.s=1;o.push(i);
if(o.length==2){mv++;if(c[o[0]].e==c[o[1]].e){c[o[0]].s=c[o[1]].s=2;o=[];dn++}else mt=.7}},
update(dt,a){tm+=dt;if(mt>0){mt-=dt;if(mt<=0){o.forEach(i=>c[i].s=0);o=[]}}if(dn==8)a.over(score())},
draw(){bg("#16112e","#0e0a22");c.forEach((k,i)=>{const x=(i%4)*120,y=44+((i/4)|0)*92;rect(x+6,y+6,108,80,k.s?"#3a2f78":"#ff4d8d");if(k.s)tx(k.e,x+60,y+62,40,"#fff")});hud(score(),"Moves "+mv+" · ")}}};

ENGINES.nums=()=>{let p,nx,tm;const score=()=>Math.max(10,1000-tm*20);
return{reset(){nx=1;tm=0;p=[...Array(16).keys()].map(i=>i+1).sort(()=>Math.random()-.5)},
down(x,y){if(y<44||y>=412)return;if(p[(((y-44)/92)|0)*4+Math.min(3,(x/120)|0)]==nx)nx++},
update(dt,a){tm+=dt;if(nx>16)a.over(score())},
draw(){bg("#16112e","#0e0a22");p.forEach((v,i)=>{const x=(i%4)*120,y=44+((i/4)|0)*92;rect(x+6,y+6,108,80,v<nx?"#201a40":"#2d2359");if(v>=nx)tx(v,x+60,y+60,36,"#35f0d0")});hud(score(),"Next "+Math.min(nx,16)+" · ")}}};

ENGINES.flip=()=>{const T=70,B=H-70;let g,y,vy,ob,t,sc,sp;const f=()=>{g=-g;vy=0};
return{reset(){g=1;y=B-11;vy=0;ob=[];t=1;sc=0;sp=260},down:f,key(c){if(c=="Space"||c=="ArrowUp"||c=="ArrowDown")f()},
update(dt,a){sp=Math.min(620,260+sc*.9);sc+=sp*dt/10;vy+=g*1900*dt;y=clamp(y+vy*dt,T+11,B-11);if(y==T+11||y==B-11)vy=0;
t-=dt;if(t<=0){ob.push({x:W+10,top:Math.random()<.5,h:rnd(34,70)});t=rnd(.8,1.5)*260/sp+.35}
for(const o of ob){o.x-=sp*dt;if(Math.abs(o.x+12-80)<20&&(o.top?y-11<T+o.h-4:y+11>B-o.h+4))return a.over(sc)}
ob=ob.filter(o=>o.x>-30)},
draw(){bg("#1c0f3a","#0d0824");rect(0,T-4,W,4,"#35f0d0");rect(0,B,W,4,"#35f0d0");ob.forEach(o=>rect(o.x,o.top?T:B-o.h,24,o.h,"#ff4d8d"));rect(69,y-11,22,22,"#fff");hud(sc)}}};

ENGINES.hop=()=>{let x,y,vy,pl,sc;
return{reset(){x=W/2;y=H-70;vy=-560;sc=0;pl=[];for(let i=0;i<9;i++)pl.push({x:rnd(0,W-70),y:H-20-i*60})},
update(dt,a){mvx(dt,420);x+=(clamp(ptr.x,10,W-10)-x)*Math.min(1,dt*12);
const py=y;vy+=1300*dt;y+=vy*dt;
if(vy>0)for(const p of pl)if(py+12<=p.y+3&&y+12>=p.y&&x>p.x-8&&x<p.x+78)vy=-560;
if(y<H*.4){const d=H*.4-y;y+=d;sc+=d/10;pl.forEach(p=>p.y+=d)}
pl=pl.filter(p=>p.y<H+10);let top=Math.min(...pl.map(p=>p.y));while(top>-20){top-=rnd(45,88);pl.push({x:rnd(0,W-70),y:top})}
if(y>H+20)a.over(sc)},
draw(){bg("#173a4a","#0c1d3a");pl.forEach(p=>rect(p.x,p.y,70,10,"#35f0d0"));circ(x,y,12,"#ffd23f");hud(sc)}}};

ENGINES.ctap=()=>{const C=["#ff4d8d","#35f0d0","#ffd23f","#6c5bff"],N=["PINK","TEAL","GOLD","VIOLET"];let tg,wc,tl,mx,sc,A;
const nxt=()=>{tg=rnd(0,4)|0;wc=(tg+1+(rnd(0,3)|0))%4;mx=Math.max(.8,2.2-sc/120);tl=mx};
const pick=k=>{if(!A)return;if(k==tg){sc+=10;nxt()}else A.over(sc)};
return{reset(){sc=0;nxt()},down(x,y){if(y>=200)pick((x>W/2?1:0)+(y>310?2:0))},
update(dt,a){A=a;tl-=dt;if(tl<=0)a.over(sc)},
draw(){bg("#16112e","#16112e");rect(0,0,W*tl/mx,8,"#fff");tx(N[tg],W/2,130,72,C[wc]);tx("Tap the colour the word names",W/2,175,16,"#a79fd0");C.forEach((c,k)=>rect((k%2)*240+6,200+((k/2)|0)*110+6,228,98,c));hud(sc)}}};

ENGINES.math=()=>{let q,ok,tl,mx,sc,A;
const nxt=()=>{const a=rnd(2,13)|0,b=rnd(2,13)|0;ok=Math.random()<.5;q=a+" + "+b+" = "+(a+b+(ok?0:[-2,-1,1,2][rnd(0,4)|0]));mx=Math.max(1,3-sc/100);tl=mx};
const j=v=>{if(!A)return;if(v==ok){sc+=10;nxt()}else A.over(sc)};
return{reset(){sc=0;nxt()},down(x){j(x<W/2)},key(c){if(c=="ArrowLeft")j(true);if(c=="ArrowRight")j(false)},
update(dt,a){A=a;tl-=dt;if(tl<=0)a.over(sc)},
draw(){bg("#102a3a","#0b1a26");rect(0,0,W*tl/mx,8,"#fff");tx(q,W/2,170,56,"#fff");rect(6,250,228,160,"#1f9e7a");rect(246,250,228,160,"#c2366b");tx("✔ TRUE",120,345,34,"#fff");tx("✘ FALSE",360,345,34,"#fff");hud(sc)}}};

ENGINES.tiles=()=>{let r,sc,A;
const tap=c=>{const u=r.filter(o=>!o.h).sort((a,b)=>b.y-a.y)[0];if(!u||!A)return;if(u.c==c){u.h=1;sc++}else A.over(sc)};
return{reset(){r=[];sc=0;for(let i=0;i<6;i++)r.push({c:rnd(0,4)|0,y:H-210-i*105,h:0})},
down(x){tap(Math.min(3,(x/120)|0))},key(c){const i=["KeyD","KeyF","KeyJ","KeyK"].indexOf(c);if(i>=0)tap(i)},
update(dt,a){A=a;const sp=170+sc*3.5;r.forEach(o=>o.y+=sp*dt);if(r.some(o=>!o.h&&o.y>H))return a.over(sc);
r=r.filter(o=>o.y<H+110);const top=Math.min(...r.map(o=>o.y));if(top>-105)r.push({c:rnd(0,4)|0,y:top-105,h:0})},
draw(){bg("#1b1440","#120c2e");r.forEach(o=>rect(o.c*120+3,o.y,114,103,o.h?"#2d2359":"#fff"));hud(sc)}}};

ENGINES.quick=()=>{let st,t,rd,sc,ms,A,msg;const wait=()=>{st="wait";t=rnd(1,3.5)};
return{reset(){rd=0;sc=0;ms=0;msg="Wait for green…";wait()},
down(){if(!A)return;if(st=="wait")return A.over(sc);if(st=="go"){ms=Math.round(ms);sc+=Math.max(10,600-ms);msg=ms+" ms";rd++;if(rd>=5)return A.over(sc);st="rest";t=.8}},
update(dt,a){A=a;if(st=="go"){ms+=dt*1000;return}t-=dt;if(t<=0){if(st=="wait"){st="go";ms=0}else{msg="Wait for green…";wait()}}},
draw(){const c=st=="go"?"#1f9e5a":"#7a1f3d";bg(c,c);tx(st=="go"?"TAP!":msg,W/2,H/2,st=="go"?72:36,"#fff");tx("Round "+Math.min(5,rd+1)+"/5",W/2,H/2+50,18,"#ffffffaa");hud(sc)}}};

ENGINES.t2048=()=>{let g,sc,A,sw;const cell=()=>{const e=[];g.forEach((r,y)=>r.forEach((v,x)=>v||e.push([x,y])));return e};
const add=()=>{const e=cell();if(!e.length)return;const[p,q]=e[rnd(0,e.length)|0];g[q][p]=Math.random()<.9?2:4};
const can=()=>cell().length||g.some((r,y)=>r.some((v,x)=>(x<3&&v==r[x+1])||(y<3&&v==g[y+1][x])));
const row=r=>{const a=r.filter(v=>v);for(let i=0;i<a.length-1;i++)if(a[i]==a[i+1]){a[i]*=2;sc+=a[i];a.splice(i+1,1)}while(a.length<4)a.push(0);return a};
const mv=d=>{const b=JSON.stringify(g);for(let i=0;i<4;i++){let l=[0,1,2,3].map(j=>d<2?g[i][j]:g[j][i]);if(d%2)l.reverse();l=row(l);if(d%2)l.reverse();l.forEach((v,j)=>{if(d<2)g[i][j]=v;else g[j][i]=v})}
if(JSON.stringify(g)!=b){add();if(!can()&&A)A.over(sc)}};
const K={ArrowLeft:0,KeyA:0,ArrowRight:1,KeyD:1,ArrowUp:2,KeyW:2,ArrowDown:3,KeyS:3};
return{reset(){g=[0,1,2,3].map(()=>[0,0,0,0]);sc=0;sw=null;add();add()},
key(c){if(c in K)mv(K[c])},down(x,y){sw={x,y,t:performance.now()}},
update(dt,a){A=a;if(!sw)return;const dx=ptr.x-sw.x,dy=ptr.y-sw.y;if(Math.hypot(dx,dy)>30){mv(Math.abs(dx)>Math.abs(dy)?(dx<0?0:1):(dy<0?2:3));sw=null}else if(performance.now()-sw.t>500)sw=null},
draw(){bg("#0B0E14","#0B0E14");rect(60,50,360,360,"#252E42");g.forEach((r,y)=>r.forEach((v,x)=>{const X=68+x*88,Y=58+y*88;rect(X,Y,80,80,v?`hsl(${200+Math.log2(v)*22} 70% ${Math.max(28,60-Math.log2(v)*3)}%)`:"#131824");if(v)tx(v,X+40,Y+50,v<100?36:v<1000?30:24,v<8?"#0B0E14":"#fff")}));hud(sc)}}};

ENGINES.doll=()=>{const P=["#ff4d8d","#38BDF8","#ffd23f","#6366F1","#ff7a45"],HC=["#3b2417","#e8c06a","#d6336c","#6c5ce7","#1e272e"],N=[5,4,5,3,5,5],
L=["Hair colour","Hair style","Dress colour","Dress style","Shoes","Accessory"],AC=["None","Crown","Bow","Shades","Flower"],SK="#f2c6a0";let o,th,A;
const score=()=>(o[2]==th?100:0)+(o[4]==th?100:0)+(o[5]?50:0)+(o[3]==1?50:0);
const poly=(p,c)=>{ctx.fillStyle=c;ctx.beginPath();p.forEach((q,i)=>i?ctx.lineTo(q[0],q[1]):ctx.moveTo(q[0],q[1]));ctx.fill()};
return{reset(){o=[0,0,0,0,0,0];th=rnd(0,5)|0},
down(x,y){if(x>=310){const i=((y-44)/60)|0;if(i>=0&&i<6&&y>=44)o[i]=(o[i]+1)%N[i]}else if(y>372&&A)A.over(score())},
update(dt,a){A=a},
draw(){bg("#131824","#0B0E14");const cx=150,hc=HC[o[0]],hs=o[1],dc=P[o[2]],ds=o[3],sh=P[o[4]],a=o[5];
tx("Theme",215,28,14,"#94A3B8");circ(262,22,9,P[th]);
ctx.fillStyle=hc;if(hs==0)ctx.fillRect(cx-44,80,88,160);if(hs==1)ctx.fillRect(cx-44,80,88,70);if(hs==2){circ(cx-52,130,18,hc);circ(cx+52,130,18,hc)}if(hs==3)circ(cx,62,20,hc);
rect(cx-20,260,12,92,SK);rect(cx+8,260,12,92,SK);rect(cx-26,350,24,12,sh);rect(cx+2,350,24,12,sh);rect(cx-56,170,12,72,SK);rect(cx+44,170,12,72,SK);
const hw=[70,100,62][ds],hy=[290,345,252][ds];poly([[cx-24,168],[cx+24,168],[cx+hw,hy],[cx-hw,hy]],dc);if(ds==2)rect(cx-26,200,52,8,"#ffffff99");
rect(cx-8,150,16,22,SK);circ(cx,112,38,SK);ctx.fillStyle=hc;ctx.beginPath();ctx.arc(cx,108,40,Math.PI,0);ctx.fill();
circ(cx-14,116,4,"#222");circ(cx+14,116,4,"#222");circ(cx-24,126,6,"#ff9aa2");circ(cx+24,126,6,"#ff9aa2");
ctx.strokeStyle="#c0392b";ctx.lineWidth=3;ctx.beginPath();ctx.arc(cx,126,10,.15*Math.PI,.85*Math.PI);ctx.stroke();
if(a==1)poly([[cx-24,76],[cx-24,56],[cx-12,68],[cx,50],[cx+12,68],[cx+24,56],[cx+24,76]],"#ffd23f");
if(a==2){poly([[cx+26,70],[cx+50,58],[cx+50,84]],"#ff4d8d");poly([[cx+26,70],[cx+2,58],[cx+2,84]],"#ff4d8d")}
if(a==3){rect(cx-28,110,24,12,"#111");rect(cx+4,110,24,12,"#111");rect(cx-4,114,8,3,"#111")}
if(a==4){for(let i=0;i<5;i++)circ(cx+30+Math.cos(i*1.26)*10,76+Math.sin(i*1.26)*10,6,"#ff4d8d");circ(cx+30,76,5,"#ffd23f")}
for(let i=0;i<6;i++){const y=44+i*60;rect(310,y,164,54,"#1A2133");tx(L[i],392,y+20,14,"#94A3B8");
 const c=i==0?HC[o[0]]:i==2?P[o[2]]:i==4?P[o[4]]:0;if(c)circ(392,y+40,9,c);else tx(i==5?AC[o[5]]:"Style "+(o[i]+1)+"/"+N[i],392,y+45,16,"#E2E8F0")}
rect(20,372,260,40,"#6366F1");tx("✔ DONE – SCORE MY LOOK",150,398,17,"#fff");hud(score())}}};

/* ---------- CATALOG ---------- */
const G=(id,title,category,icon,a,b,hook,how,desc,tags)=>({id,type:"canvas",engine:id,title,category,tags:tags.split(" "),icon,color:`linear-gradient(135deg,${a},${b})`,hook,how,desc});
GAMES_CATALOG.push(
 G("snake","Snake Velocity","Arcade","🐍","#00b894","#10281f","Eat, grow, don't hit yourself.","Arrow keys / WASD, or tap the direction you want to turn.","Snake Neon is a free online take on the classic snake game. Eat food, grow longer and avoid walls and your own tail.","snake classic retro"),
 G("flap","Sky Flap","Arcade","🐤","#2d9cdb","#12304a","Tap to flap through the gaps.","Click, tap or press Space to flap. Slip through the pipe gaps.","Wing Dash is a one-tap flying game. Time your flaps, thread the gaps and set a new high score.","flappy tap bird"),
 G("pong","Neon Pong","Arcade","🏓","#35f0d0","#0f1f3d","Outlast the AI. Rallies get fast.","Move mouse/finger up and down, or use W/S or arrows. Return the ball.","Neon Pong is a free browser Pong game against a computer opponent. Every return speeds the ball up.","pong paddle classic"),
 G("brk","Brick Breaker","Arcade","🧱","#ff4d8d","#6c5bff","Smash every brick, keep the ball alive.","Move the paddle with mouse, finger or arrow keys. You have 3 lives.","Brick Breaker is a classic breakout game in your browser. Clear colourful bricks and chase a high score.","breakout bricks ball"),
 G("catch","Fruit Catch","Arcade","🍎","#ff9f1c","#10283a","Catch fruit. Dodge the bombs.","Move the basket with mouse, touch or arrow keys. Miss 3 fruits or hit a bomb and it's over.","Fruit Catch is a fast arcade catching game. Grab falling fruit, avoid bombs and keep your lives.","catch fruit bombs"),
 G("stack","Stack Tower","Puzzle","🏗️","#ff4d8d","#1d1347","Drop blocks. Build it high.","Tap, click or press Space to drop the sliding block. Misaligned parts get cut off.","Stack Up is a timing game where you build the tallest tower possible. Perfect drops keep the block wide.","stack tower timing"),
 G("mole","Mole Smash","Reflex","🔨","#c98b4a","#2b1d12","30 seconds. Whack everything.","Tap the moles as they pop up. Tapping an empty hole costs points.","Mole Smash is a 30-second whack-a-mole reflex game. Pop up speed increases as your score rises.","whack mole tap speed"),
 G("ctap","Colour Clash","Reflex","🎨","#6c5bff","#ff4d8d","The word lies. Your eyes will too.","Read the colour name, then tap the matching colour block before time runs out.","Colour Clash is a Stroop-style reflex game that tests focus and speed. Read the word, ignore the ink colour.","stroop colour brain"),
 G("tiles","Rhythm Tiles","Reflex","🎹","#ffffff","#6c5bff","Tap the white tiles. Don't miss one.","Tap the lowest white tile in its column, or press D F J K.","Rhythm Tiles is a piano-tiles style game. Tap tiles in order as the speed keeps climbing.","piano tiles rhythm tap"),
 G("blast","Void Blaster","Action","🚀","#35f0d0","#150a30","Auto-fire. Don't let anything through.","Move with mouse, touch or arrow keys. Your ship fires automatically.","Star Blaster is a space shooter with endless waves. Shoot enemies and don't let them reach you.","space shooter ship"),
 G("flip","Gravity Flip","Action","🔄","#ff4d8d","#1c0f3a","One tap flips the world.","Tap, click or press Space to flip gravity between floor and ceiling.","Gravity Flip is a runner where you swap gravity to dodge spikes on the floor and ceiling.","gravity runner flip"),
 G("hop","Sky Hop","Action","🦘","#ffd23f","#173a4a","Bounce higher. Don't fall.","Move left and right with mouse, touch or arrow keys. You bounce automatically.","Sky Hop is an endless jumper. Land on platforms and climb as high as you can.","jump doodle climb"),
 G("traffic","Lane Racer","Racing","🚗","#ff4d8d","#26233a","Weave through traffic at speed.","Tap left/right side of screen or use arrow keys to change lanes.","Traffic Rush is a free racing game. Switch lanes, avoid cars and see how far you can drive.","racing cars traffic lanes"),
 G("echo","Echo Pads","Puzzle","🔊","#ffd23f","#6c5bff","Watch the pattern. Repeat it.","Watch the pads flash, then tap them in the same order.","Echo Pads is a memory game in the style of Simon. The pattern grows by one every round.","simon memory pattern"),
 G("memo","Memory Match","Puzzle","🃏","#ff4d8d","#16112e","Find all 8 pairs in few moves.","Tap two cards to flip them. Matching pairs stay open.","Memory Match is a classic card matching puzzle. Fewer moves and less time means a higher score.","memory cards pairs"),
 G("nums","Number Rush","Puzzle","🔢","#35f0d0","#2d2359","Tap 1 to 16 as fast as you can.","Tap the numbers in order from 1 to 16.","Number Rush trains focus and speed. Find and tap every number in order against the clock.","numbers speed brain"),
 G("math","Math Sprint","Puzzle","➕","#1f9e7a","#102a3a","True or false? You have 3 seconds.","Tap left half for TRUE, right half for FALSE (or ← / →).","Math Sprint is a quick mental maths game. Decide if each sum is right before the timer bar empties.","math brain quick"),
 G("quick","Quick Draw","Reflex","⚡","#1f9e5a","#7a1f3d","Wait for green. Tap faster than anyone.","Wait until the screen turns green, then tap. Tapping early ends the run. 5 rounds.","Quick Draw is a reaction-time test. Five rounds, one rule: tap the instant the screen turns green.","reaction test speed"),
 G("t2048","2048 Merge","Puzzle","🔢","#6366F1","#38BDF8","Slide, merge, reach 2048.","Arrow keys / WASD, or swipe. Equal tiles merge when they collide.","2048 Merge is the classic sliding number puzzle. Combine matching tiles on a 4x4 grid and chase the highest score.","2048 merge numbers swipe"),
 G("doll","Doll Dress-Up","Dress-Up","👗","#ff4d8d","#6366F1","Style the doll to match the theme colour.","Tap each option box on the right to change hair, dress, shoes and accessories. Match the theme colour for bonus points, then press Done.","Doll Dress-Up is a free styling game. Mix hair, dresses, shoes and accessories, match the theme colour and score your look.","doll dress up fashion girls")
);
renderGrid(); route();
