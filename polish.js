/* PixelRush polish layer: background music, sound effects, mute button, levels.
   Loaded after games.js. Works on every game automatically (no per-game edits). */
const AU={c:null,on:true};
try{AU.on=localStorage.getItem("pr_snd")!=="0"}catch(e){}
function ac(){if(!AU.c){try{AU.c=new(window.AudioContext||window.webkitAudioContext)()}catch(e){}}
  if(AU.c&&AU.c.state=="suspended")AU.c.resume();return AU.c}
function beep(f,d=.1,type="square",v=.05,slide=0,delay=0){
  if(!AU.on)return;const c=ac();if(!c)return;const t=c.currentTime+delay,o=c.createOscillator(),g=c.createGain();
  o.type=type;o.frequency.setValueAtTime(f,t);if(slide)o.frequency.exponentialRampToValueAtTime(Math.max(30,f+slide),t+d);
  g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.001,t+d);o.connect(g);g.connect(c.destination);o.start(t);o.stop(t+d)}

/* ---- Levels: every game gets a score step per level (0 = no levels) ---- */
const LV_STEP={dodge:150,runner:200,orbs:100,snake:50,flap:5,pong:6,brk:100,mole:60,stack:5,echo:3,traffic:150,
  blast:100,catch:80,flip:150,hop:150,ctap:50,math:50,tiles:10,memo:0,nums:0,quick:0,t2048:1000,doll:0};
let lvl=1,prevS=0,lvT=-9999;
const lvStep=()=>current?(LV_STEP[current.engine]||0):0;

/* ---- Procedural background music (changes key per game, speeds up per level) ---- */
let mTimer=0,mStep=0;
const PAT=[0,2,4,2,3,1,4,2],SC=[1,1.2,1.335,1.5,1.8];
function startMusic(){
  stopMusic();if(!AU.on||!ac()||!current)return;
  let h=0;for(const ch of current.id)h+=ch.charCodeAt(0);
  const root=110*Math.pow(2,(h%7)/12);mStep=0;
  (function tick(){
    const s=mStep++,bar=(s>>3)&3,n=SC[PAT[s&7]]*root*(bar==3?1.5:1)*(s%16>=8?2:1);
    beep(n*2,.13,"triangle",.03);
    if(s%8==0)beep(root/2,.35,"sine",.07);
    if(s%4==0)beep(140,.09,"sine",.07,-90);
    if(s%2==1)beep(5000,.03,"square",.006);
    mTimer=setTimeout(tick,60000/((98+Math.min(lvl,12)*6)*2));
  })();
}
function stopMusic(){clearTimeout(mTimer);mTimer=0}

/* ---- Hooks into the existing game loop ---- */
const _hud=hud;
hud=function(s,e){
  _hud(s,e);const T=lvStep(),fs=Math.floor(s);
  if(T){
    const nl=Math.floor(fs/T)+1;
    if(!dead&&nl>lvl){lvl=nl;lvT=performance.now();[523,659,784,1047].forEach((f,i)=>beep(f,.16,"square",.05,0,i*.08))}
    tx("LV "+lvl,W/2,28,18,"#35f0d0");
  }
  if(!dead&&fs-prevS>=(T&&T<=10?1:3))beep(480+lvl*40,.06,"triangle",.06,200);
  prevS=fs;
  const a=1-(performance.now()-lvT)/1400;
  if(a>0&&T){ctx.save();ctx.globalAlpha=a*.15;rect(0,0,W,H,"#fff");ctx.globalAlpha=a;tx("LEVEL "+lvl,W/2,H/2,56,"#ffd23f");ctx.restore()}
};
const _begin=begin;
begin=function(){lvl=1;prevS=0;lvT=-9999;_begin();startMusic()};
const _over=over;
over=function(s){stopMusic();beep(320,.6,"sawtooth",.07,-260);_over(s)};
const _closeGame=closeGame;
closeGame=function(k){stopMusic();_closeGame(k)};
document.addEventListener("visibilitychange",()=>{if(document.hidden)stopMusic();else if(eng&&!dead)startMusic()});

/* ---- UI: tap sound + mute button ---- */
$("#stage").addEventListener("pointerdown",()=>{ac();beep(300,.04,"square",.025)});
const mb=document.createElement("button");mb.className="btn";mb.setAttribute("aria-label","Toggle sound");
const paint=()=>mb.textContent=AU.on?"🔊 Sound":"🔇 Muted";paint();
mb.onclick=()=>{AU.on=!AU.on;try{localStorage.setItem("pr_snd",AU.on?"1":"0")}catch(e){}paint();AU.on?(eng&&!dead&&startMusic()):stopMusic()};
$("#bRestart").before(mb);
