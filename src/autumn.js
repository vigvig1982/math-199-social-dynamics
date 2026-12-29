// The background film and animated routes have one motion preference.
// Pausing the landscape never stops an experiment started by the reader.
const river=one('#sd-film'),scene=one('.cover-stage'),sceneCtl=one('#sd-scene'),graphCtl=one('#sd-showgraph'),mapBox=one('#sd-map');
for(const k of all('.chhead>.kicker'))k.prepend(one('.maple-mark',scene).cloneNode(true));
const motionQuery=matchMedia('(prefers-reduced-motion: reduce)');
let wantsFilm=!motionQuery.matches&&!(navigator.connection&&navigator.connection.saveData),inFrame=false;
river.muted=true;
function stateFilm(){
 scene.classList.toggle('quiet',!wantsFilm||!inFrame||document.hidden);
 sceneCtl.querySelector('span').textContent=wantsFilm?'Pause scene':'Play scene';
 sceneCtl.setAttribute('aria-label',wantsFilm?'Pause autumn scene':'Play autumn scene');
 sceneCtl.classList.toggle('playing',wantsFilm)
}
function syncFilm(){
 const run=wantsFilm&&inFrame&&!home.hidden&&!document.hidden;
 stateFilm();
 if(!run){river.pause();return}
 const pending=river.play();
 if(pending)pending.catch(err=>{
  if(err.name==='AbortError'||home.hidden||document.hidden||!inFrame)return;
  wantsFilm=false;stateFilm()
 })
}
river.addEventListener('playing',()=>{scene.dataset.playback='playing'});
river.addEventListener('pause',()=>{scene.dataset.playback='paused'});
function fallBack(){wantsFilm=false;stateFilm();sceneCtl.hidden=true;river.hidden=true;scene.dataset.playback='poster'}
river.addEventListener('error',fallBack);
if(river.error||!river.canPlayType('video/mp4'))fallBack();
sceneCtl.onclick=()=>{wantsFilm=!wantsFilm;inFrame=true;syncFilm()};
motionQuery.addEventListener('change',e=>{wantsFilm=!e.matches&&!river.hidden;syncFilm()});
document.addEventListener('visibilitychange',syncFilm);
window.addEventListener('pagehide',()=>river.pause());window.addEventListener('pageshow',syncFilm);
if('IntersectionObserver' in window){
 new IntersectionObserver(([e])=>{inFrame=e.isIntersecting;syncFilm()},{threshold:0}).observe(scene)
}else inFrame=true;
stateFilm();
function showGraph(visible){
 mapBox.hidden=!visible;
 graphCtl.setAttribute('aria-expanded',String(visible));
 graphCtl.querySelector('span').textContent=visible?'Hide network':'Show network';
 one('.map-hint').hidden=!visible
}
graphCtl.onclick=()=>{if(!mapBox.hidden)stop();showGraph(mapBox.hidden)};
function choosePerson(el,keyboard){
 const i=Number(el.dataset.person),bridge=one('#sd-bridge').checked;
 const j=spread(5,bridge).findIndex(row=>row.includes(i));
 stop();one('#sd-clock').value=j<0?5:j;front();
 const result=j<0?'With the bridge off, the news cannot reach person '+i+'.':j===0?'Person 1 starts the message at round 0.':'Person '+i+' first hears the message in round '+j+'.';
 one('#sd-mapnote').textContent=result;
 const next=one('[data-person="'+i+'"]',mapBox);
 if(keyboard)next.focus({preventScroll:true})
}
mapBox.onclick=e=>{let g=e.target.closest('[data-person]');if(g)choosePerson(g,false)};
mapBox.onkeydown=e=>{if(e.key!=='Enter'&&e.key!==' ')return;let g=e.target.closest('[data-person]');if(g){e.preventDefault();choosePerson(g,true)}};
