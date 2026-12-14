// Copyright (c) 2026 Brajesh Kumar. MIT licensed.
const html="<style>:host{display:block;color:#e7f1eb;font:14px/1.4 system-ui,sans-serif;--sea:#90e1cb;--amber:#ffd5a0;--rose:#ff9a80}*{box-sizing:border-box}figure{margin:0;border:1px solid #7e9ba077;border-radius:16px;overflow:hidden;background:radial-gradient(ellipse at 50% 18%,#2c4a52,#192832 59%,#141e2b);position:relative;isolation:isolate}figcaption{padding:13px 14px 0;color:#c2d8d0;letter-spacing:.15em;font:700 11px/1.4 monospace;text-transform:uppercase}svg{display:block;width:100%;height:auto;max-height:262px}.input{padding:1px 14px 13px;display:grid;gap:8px}.row{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:8px}button,input{font:inherit}button{cursor:pointer;color:#f2f4e8;background:#233b45;border:1px solid #8ba698;border-radius:7px;padding:7px 12px;min-height:44px}button[aria-pressed=true]{background:#4c726c;border-color:#bfe7d2}button:focus-visible,input:focus-visible{outline:2px solid #ffdab3;outline-offset:2px}input[type=range]{width:100%;min-height:32px;accent-color:#93ddce}output{color:#d6f4e3;font:700 13px monospace}.steel{fill:url(#steel);stroke:#9bb8af;stroke-width:1.5}.cut{fill:#14242f;stroke:#67868b;stroke-width:1.3}.edge{fill:none;stroke:#f3e5c3;stroke-opacity:.48;stroke-width:1.3}.fine{fill:none;stroke:#709792;stroke-width:2}.label{fill:#afd0c3;font:700 12px monospace;letter-spacing:2px}.sign{fill:#ddf1d6;font:700 25px monospace;letter-spacing:3px}.shadow{fill:#061019;opacity:.65;filter:url(#soft)}@media(prefers-reduced-motion:reduce){*,*::before,*::after{transition:none!important;animation:none!important}}</style><style>.progress{stroke-dasharray:var(--progress,100) 100;transition:stroke-dasharray .14s linear;filter:drop-shadow(0 0 5px #9befbc)}.running .ready{animation:lamp .9s ease-out alternate infinite}.finished .ready{fill:#f9bd89;filter:drop-shadow(0 0 5px #ffc18e)}@keyframes lamp{from{opacity:.45}to{opacity:1;fill:#bdf7cf}}</style><figure><figcaption>CF / 08 DWELL TIMER</figcaption><svg viewBox=\"0 0 520 240\" aria-hidden=\"true\"><defs><linearGradient id=\"steel\" x2=\"1\" y2=\"1\"><stop stop-color=\"#789199\"/><stop offset=\".32\" stop-color=\"#415e64\"/><stop offset=\".71\" stop-color=\"#2e4957\"/><stop offset=\"1\" stop-color=\"#1b2938\"/></linearGradient><filter id=\"soft\"><feGaussianBlur stdDeviation=\"7\"/></filter><radialGradient id=\"halo\"><stop stop-color=\"#8bdbc7\" stop-opacity=\".34\"/><stop offset=\"1\" stop-color=\"#75b6a1\" stop-opacity=\"0\"/></radialGradient><pattern id=\"grain\" width=\"11\" height=\"9\" patternUnits=\"userSpaceOnUse\"><path d=\"M1 1h1m4 7h1m4-5h1\" stroke=\"#cfddc7\" stroke-opacity=\".26\"/></pattern></defs><ellipse cx=\"260\" cy=\"111\" rx=\"223\" ry=\"136\" fill=\"url(#halo)\" opacity=\".7\"/><path d=\"M18 220h484m-480-9h467M18 35h85m326 0h73M31 87l70-36m355 34 55-27m-95 124 73-51\" fill=\"none\" stroke=\"#a4c6b7\" stroke-opacity=\".21\"/><rect width=\"520\" height=\"240\" fill=\"url(#grain)\" opacity=\".4\"/>\n<ellipse class=\"shadow\" cx=\"260\" cy=\"204\" rx=\"153\" ry=\"16\"/><path class=\"steel\" d=\"M141 44h236l22 23v103l-22 22H141l-22-22V66Z\"/><rect class=\"cut\" x=\"135\" y=\"57\" width=\"250\" height=\"122\" rx=\"7\"/><path class=\"edge\" d=\"M146 66h228\"/>\n<circle cx=\"260\" cy=\"118\" r=\"49\" fill=\"none\" stroke=\"#435f68\" stroke-width=\"8\"/><circle class=\"progress\" cx=\"260\" cy=\"118\" r=\"49\" pathLength=\"100\" fill=\"none\" stroke=\"#9ce7ba\" stroke-width=\"8\" transform=\"rotate(-90 260 118)\"/><text class=\"sign counter\" x=\"260\" y=\"129\" text-anchor=\"middle\" style=\"font-size:34px\">12</text><text class=\"label\" x=\"147\" y=\"92\">HOLD</text><text class=\"label\" x=\"323\" y=\"148\">SEC</text><circle class=\"ready\" cx=\"361\" cy=\"77\" r=\"4\" fill=\"#8ab9a2\"/></svg><div class=\"input\"><div class=\"row\"><button type=\"button\" class=\"toggle\">Start hold</button><button type=\"button\" class=\"reset\">Reset</button><output aria-live=\"off\">12 s · Ready</output><span class=\"announcement\" role=\"status\" style=\"position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%)\"></span></div></div></figure>";
export class ChromaforgeDwellTimer extends HTMLElement {
  #root;#duration=12;#remaining=12000;#end=0;#timer=0;
  constructor(){super();this.#root=this.attachShadow({mode:'open'});this.#root.innerHTML=html;this.#root.querySelector('.toggle').onclick=()=>{this.running?this.pause():this.start();};this.#root.querySelector('.reset').onclick=()=>this.reset();}
  disconnectedCallback(){if(this.running){this.#remaining=Math.max(0,this.#end-performance.now());clearInterval(this.#timer);this.#timer=0;this.#end=0;this.#draw();}}
  get duration(){return this.#duration;}
  set duration(value){
    if(!Number.isFinite(Number(value)))return;
    clearInterval(this.#timer);this.#timer=0;this.#end=0;this.#duration=Math.max(1,Math.min(120,Math.round(Number(value))));this.#remaining=this.duration*1000;this.#draw();
  }
  get running(){return this.#end>0;}
  get seconds(){return Math.ceil(this.#remaining/1000);}
  start(){
    if(this.running||!this.isConnected)return;
    if(!this.#remaining)this.#remaining=this.duration*1000;
    this.#end=performance.now()+this.#remaining;
    this.#timer=setInterval(()=>this.#tick(),100);this.#draw();this.#change('start');
  }
  pause(){
    if(!this.running)return;
    this.#remaining=Math.max(0,this.#end-performance.now());this.#end=0;clearInterval(this.#timer);this.#timer=0;this.#draw();this.#change(this.#remaining?'pause':'complete');
  }
  reset(){clearInterval(this.#timer);this.#timer=0;this.#end=0;this.#remaining=this.duration*1000;this.#draw();this.#change('reset');}
  #tick(){this.#remaining=Math.max(0,this.#end-performance.now());if(this.#remaining===0){this.#end=0;clearInterval(this.#timer);this.#timer=0;this.#draw();this.#change('complete');return;}this.#draw();}
  #change(reason){this.#root.querySelector('.announcement').textContent={start:'Hold started.',pause:'Hold paused.',reset:'Hold reset.',complete:'Hold complete.'}[reason];this.#emit({seconds:this.seconds,running:this.running,reason});}
  #draw(){
    const fig=this.#root.querySelector('figure');fig.classList.toggle('running',this.running);fig.classList.toggle('finished',!this.seconds);
    fig.style.setProperty('--progress',String(this.seconds/this.duration*100));
    this.#root.querySelector('.counter').textContent=String(this.seconds).padStart(2,'0');
    this.#root.querySelector('output').value=this.seconds+' s · '+(this.running?'Holding':!this.seconds?'Complete':this.#remaining===this.duration*1000?'Ready':'Paused');
    this.#root.querySelector('.toggle').textContent=this.running?'Pause hold':'Start hold';
  }
  #emit(detail){this.dispatchEvent(new CustomEvent('transit-change',{detail,bubbles:true,composed:true}));}
}
if(!customElements.get('chromaforge-dwell-timer'))customElements.define('chromaforge-dwell-timer',ChromaforgeDwellTimer);
