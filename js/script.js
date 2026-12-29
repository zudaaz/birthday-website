'use strict';

// PERSONALISE HERE — keep the quotes and commas when changing the text.
const birthday = {
  name: 'Siham Hassan Mohamud',
  nickname: 'Bintu Mathaal',
  date: '30 December 2026',
  sender: 'Always yours',
  intro: 'Of all the days on the calendar, this is the one that gave me you. I made you a little place to come back to whenever you want to feel how much I love you.',
  introSo: 'Dhalasho wacan, my soulemate. i love so much.',
  hero: { src: 'assets/images/memory-07.jfif', alt: 'A crescent moon above the sea at sunset' },
  music: 'assets/music/romantic.mp3',
  wish: 'Whatever you wished for just now, I hope I get to be beside you the day it comes true.',
  // Replace the six still lifes with your own photos. Update the alt text too.
  photos: [
    { src:'assets/images/memory-01.jfif', alt:'Sunlight through rose petals', title:'Roses', caption:'I would pick the prettiest rose and still watch your face instead.' },
    { src:'assets/images/memory-02.jfif', alt:'A crescent moon above the pink horizon', title:'The moon', caption:'Dayaxa markaan arko, adigaan ku xusuustaa.', lang:'so' },
    { src:'assets/images/memory-03.jfif', alt:'Two coffees on a sunlit café table', title:'Two cups', caption:'My favourite kind of plan is a table for two and nowhere else to be.' },
    { src:'assets/images/memory-04.jfif', alt:'A ribbon and flowers on a handwritten letter', title:'A letter', caption:'I keep trying to fit everything I feel for you onto one page. I always need another.' },
    { src:'assets/images/memory-05.jfif', alt:'Strings of lights in a rose garden at dusk', title:'Golden lights', caption:'There are places so lovely that my first thought is, “I wish you were here.”' },
    { src:'assets/images/memory-06.jfif', alt:'A heart drawn in the sand beside the sea', title:'By the sea', caption:'Haddii hirarku qalbigan tirtiraan, mar kale ayaan kuu sawiri lahaa.', lang:'so' }
  ],
  letter: [
{ text:'Dhalasho wacan, Siham, quruxleyda qalbigayga. Maanta waa maalin aad iigu qiimo badan, waayo waa maalintii ay dunida timid gabadh aan maanta ku faano inaan noloshayda qayb ka tahay. Waxaan kuu rajaynayaa dhalasho ay farxad, jacayl iyo barwaaqo ku dheehan yihiin.', lang:'so' },

{ text:'Bintu Mathaal, waxaad tahay gabadh ay quruxda muuqaalkeeda ka sii qurux badan tahay tan qalbigeedu. Akhlaaqdaada wanaagsan, hadalkaaga macaan, naxariistaada iyo dhoolla-caddayntaadu waa waxyaabo mar kasta sii kordhiya qaddarinta iyo jacaylka aan kuu qabo.', lang:'so' },

{ text:'Gacaliso, haddii aan awoodi lahaa inaan ku amaahiyo indhahayga hal daqiiqo oo keliya, waxaan jeclaan lahaa inaad isku aragto sida aan kuu arko. Markaas ayaad garan lahayd inta aad qalbigayga kaga weyn tahay iyo sida uu jiritaankaagu noloshayda ugu yahay nimco aan Alle uga mahadceliyo.', lang:'so' },

{ text:'Munaasabadda dhalashadaada awgeed, waxaan Alle kaaga baryayaa cimri dheer oo barako leh, caafimaad taam ah, farxad aan dhammaan iyo guulo is daba joog ah. Alle ha kuu rumeeyo riyo kasta oo qalbigaaga ku jirta, hana kaa dhigo mid sannad kasta ka farxad iyo guul badan sannadkii ka horreeyay.', lang:'so' },

{ text:'Dhalasho wacan, boqoradda qalbigayga. Waxaan rajaynayaa inaan sannado badan kula dabaaldego maalintan quruxda badan, anigoo mar kasta kuu haya jacayl ka sii weyn kii shalay. Waxaad tahay qof aan jeclahay, aan qaddariyo, kuna faano. Waan ku jeclahay, Siham, maanta, berri iyo inta uu qalbigaygu garaacayo. ❤️', lang:'so' }
  ],
  reasons: [
    'You are the first person I want to tell when something goes right.',
    'I can be quiet with you and still feel close.',
    'Your smile gives me a reason to be a little silly.',
    'Markaan codkaaga maqlo, qalbigaygu wuu degaa.',
    'You make ordinary days worth remembering.',
    'I love who I get to be when I am with you.',
    'Waxaan jeclahay inaan kula wadaago riyooyinkayga.',
    'When I picture tomorrow, I hope you are in it.'
  ],
surprise: 'Waxaan leeyahay hal rajo oo qalbigayga ku weyn. Marka ay sannaduhu ina dhaafaan, timuhuna inoo caddaadaan, annagoo weli is kaftamayna oo is jecel, waxaan jeclaan lahaa inaan noqdo qofka kuu shidaya shumacyada dhalashadaada.',

final: 'Haddii aad warqaddan yar hal arrin oo keliya ka xasuusato, waxaan jeclaan lahaa inay noqoto sida aan ugu faraxsanahay inaad dunidan timid. Dhalashadaadu waxay dunida siisay qof qalbigayga qaali ku ah.',

finalSo: 'Qalbigayga meel gaar ah ayaad kaga jirtaa.'
};
// END OF PERSONALISATION

const $ = selector => document.querySelector(selector);
const $$ = selector => [...document.querySelectorAll(selector)];
const motion = matchMedia('(prefers-reduced-motion: reduce)');
const pause = ms => new Promise(resolve => setTimeout(resolve, motion.matches ? 0 : ms));
const first = birthday.name.trim().split(/\s+/)[0];
const fields = { ...birthday, first };
document.title = 'Happy Birthday, ' + first;
$$('[data-field]').forEach(el => el.textContent = fields[el.dataset.field]);
Object.assign($('#heroImage'), birthday.hero);

// Global decorations. Only a small fixed set of elements survives each celebration.
function decorate() {
  const layer = $('#petals');
  layer.replaceChildren();
  if (motion.matches) return;
  const count = innerWidth < 650 ? 11 : 24;
  for (let i = 0; i < count; i++) {
    const item = document.createElement('i');
    item.className = ['petal','spark','spark','heart'][i % 4];
    item.textContent = {petal:'',spark:'✦',heart:'♡'}[item.className];
    const left = Math.random() * (innerWidth < 650 ? 8 : 23);
    item.style.left = (i % 2 ? left : 96 - left) + '%';
    item.style.top = item.className === 'petal' ? '0' : (10 + Math.random()*80) + '%';
    item.style.fontSize = (10 + Math.random()*13) + 'px';
    item.style.animationDelay = -Math.random()*18 + 's';
    layer.append(item);
  }
}
const canvas = $('#effects');
const ctx = canvas.getContext('2d');
let frame;
function clearBurst() {
  cancelAnimationFrame(frame);
  ctx.clearRect(0,0,canvas.width,canvas.height);
}
function celebrate(element) {
  clearBurst();
  if (motion.matches || document.hidden) return;
  const rect = element.getBoundingClientRect();
  const scale = Math.min(devicePixelRatio,2);
  canvas.width = innerWidth * scale;
  canvas.height = innerHeight * scale;
  ctx.scale(scale,scale);
  const palette = ['#bc1741','#ffa8b2','#edb864','#ffdb9d','#e25379'];
  const particles = Array.from({length:innerWidth < 640 ? 54 : 96}, (_,i) => ({
    x:rect.left+rect.width/2, y:rect.top+rect.height/2,
    dx:(Math.random()-.5)*Math.min(860,innerWidth*1.55),
    dy:-170-Math.random()*470, angle:Math.random()*6,
    colour:palette[i%5], heart:i%4===0
  }));
  const start = performance.now();
  function draw(now) {
    const t = (now-start)/1000;
    ctx.clearRect(0,0,innerWidth,innerHeight);
    if(t>2.4) return;
    for (const p of particles) {
      ctx.save();
      ctx.translate(p.x+p.dx*t, p.y+p.dy*t+335*t*t);
      ctx.rotate(p.angle+t*(p.heart ? 1 : 5));
      ctx.fillStyle=p.colour;
      ctx.globalAlpha=Math.min(1,2.4-t);
      if(p.heart){ctx.font='21px Georgia';ctx.fillText('♥',0,0);}
      else ctx.fillRect(-3,-6,6,12);
      ctx.restore();
    }
    frame=requestAnimationFrame(draw);
  }
  frame=requestAnimationFrame(draw);
}
decorate();
motion.addEventListener('change',()=>{decorate();clearBurst();if(motion.matches && typing) finishLetter();});
document.addEventListener('visibilitychange',()=>{if(document.hidden) clearBurst();});

// Local audio is played only after an explicit tap.
const track = $('#track');
const play = $('#music');
const settings = $('#settings');
let localURL;
track.src = birthday.music;
track.volume = Number($('#volume').value);
function showSettings(open) {
  settings.hidden = !open;
  $('#options').setAttribute('aria-expanded',String(open));
}
function syncMusic() {
  $('#music span').textContent=track.paused ? 'Play music' : 'Pause';
  play.classList.toggle('playing',!track.paused);
  $('#mute').textContent=track.muted ? 'Unmute' : 'Mute';
}
function audioError() {
  $('#audioInfo').textContent='Choose an audio file from your device to play music.';
  showSettings(true);
  syncMusic();
}
async function toggleMusic(){
  if(!track.paused){track.pause();return;}
  try{await track.play();}catch(err){if(err.name!=='AbortError') audioError();}
}
play.onclick=toggleMusic;
track.onplay=track.onpause=track.onvolumechange=syncMusic;
track.onerror=audioError;
$('#volume').oninput=e=>{track.volume=Number(e.target.value);track.muted=false;};
$('#mute').onclick=()=>track.muted=!track.muted;
$('#options').onclick=()=>showSettings(settings.hidden);
$('#choose').onclick=()=>$('#song').click();
$('#song').onchange=e=>{
  const file=e.target.files[0];
  if(!file) return;
  track.pause();
  if(localURL) URL.revokeObjectURL(localURL);
  localURL=URL.createObjectURL(file);
  track.src=localURL;
  $('#audioInfo').textContent='Song selected. Press play.';
  e.target.value='';
};
document.addEventListener('click',e=>{if(!e.target.closest('.player')) showSettings(false);});
document.addEventListener('keydown',e=>{
  if(e.key==='Escape'&&!settings.hidden){showSettings(false);$('#options').focus();}
});

// Reveal the letter and then the birthday page. Avoid adding history entries.
const main=$('main'), cover=$('#cover');
let session=0;
const reveals=new IntersectionObserver(entries=>{
  for (const entry of entries) if(entry.isIntersecting) entry.target.classList.add('visible');
},{threshold:0.025});
$$('.reveal').forEach(section=>reveals.observe(section));
function goTo(el){
  el.scrollIntoView({behavior:motion.matches?'instant':'smooth',block:'start'});
}
$('.hero a').onclick=e=>{e.preventDefault();goTo($('#wish'));$('#blow').focus({preventScroll:true});};
async function enter() {
  $('#open').disabled=true;
  $('#cover .mail').classList.add('opening');
  await pause(430);
  celebrate($('#cover .mail'));
  await pause(420);
  cover.classList.add('leaving');
  await pause(510);
  cover.hidden=true;
  main.hidden=false;
  window.scrollTo({top:0,behavior:'instant'});
  $('#hello').focus({preventScroll:true});
}
$('#open').onclick=enter;
$('#cover .mail').onclick=()=>$('#open').click();

// The candles can be relit as often as desired.
const candles=$$('.candles i'), blow=$('#blow');
function relight(){
  candles.forEach(c=>c.classList.remove('out'));
  $('.cake').setAttribute('aria-label','Pink birthday cake with five glowing candles');
  $('#wishText').textContent='';
  blow.textContent='Blow out the candles';
  blow.disabled=false;
}
blow.onclick=async()=>{
  if(candles[0].classList.contains('out')){relight();return;}
  const run=session;
  blow.disabled=true;
  for(const candle of candles){
    if(run!==session) return;
    candle.classList.add('out');
    await pause(130);
  }
  if(run!==session) return;
  $('.cake').setAttribute('aria-label','Birthday cake with five extinguished candles');
  $('#wishText').textContent=birthday.wish;
  blow.textContent='Relight the candles';
  blow.disabled=false;
  celebrate($('.cake'));
};

// Album with native modal focus management and swipe gestures.
const viewer=$('#viewer'), image=$('#viewer img');
let photoIndex=0, touch;
function showPhoto(index){
  photoIndex=(index+birthday.photos.length)%birthday.photos.length;
  const photo=birthday.photos[photoIndex];
  image.src=photo.src; image.alt=photo.alt;
  $('#caption').textContent=photo.caption;
  $('#caption').lang=photo.lang||'en';
  $('#count').textContent=(photoIndex+1)+' / '+birthday.photos.length;
  if(!motion.matches) image.animate([{opacity:.4},{opacity:1}],{duration:320});
}
birthday.photos.forEach((photo,index)=>{
  const button=document.createElement('button');
  button.className='photo';
  const img=new Image();
  img.loading='lazy';img.src=photo.src;img.alt=photo.alt;
  const title=document.createElement('span');
  title.textContent=photo.title;
  button.append(img,title);
  button.onclick=()=>{showPhoto(index);viewer.showModal();};
  $('.gallery').append(button);
});
$('.close').onclick=()=>viewer.close();
$('#previous').onclick=()=>showPhoto(photoIndex-1);
$('#next').onclick=()=>showPhoto(photoIndex+1);
viewer.onkeydown=e=>{
  if(e.key==='ArrowRight') showPhoto(photoIndex+1);
  if(e.key==='ArrowLeft') showPhoto(photoIndex-1);
};
viewer.onclick=e=>{if(e.target===viewer) viewer.close();};
image.ontouchstart=e=>{touch=e.touches[0];};
image.ontouchend=e=>{
  if(!touch) return;
  const dx=e.changedTouches[0].clientX-touch.clientX;
  const dy=e.changedTouches[0].clientY-touch.clientY;
  if(Math.abs(dx)>40 && Math.abs(dx)>Math.abs(dy)) showPhoto(photoIndex+(dx<0?1:-1));
  touch=null;
};

// Present the letter once to assistive technology, independent of typing.
const paper=$('.paper'), letterBody=$('#letterBody'), control=$('#typeControl');
let timer, typing=false;
const lines=birthday.letter.map(({text,lang})=>{
  const p=document.createElement('p');
  p.lang=lang||'en';
  const accessible=document.createElement('span');
  accessible.className='sr';accessible.textContent=text;
  const visible=document.createElement('span');
  visible.setAttribute('aria-hidden','true');
  p.append(accessible,visible);
  letterBody.append(p);
  return {visible,text};
});
function finishLetter(){
  clearTimeout(timer);
  typing=false;
  lines.forEach(({visible,text})=>{visible.classList.remove('typing');visible.textContent=text;});
  $('.paper .signature').hidden=false;
  control.textContent='Replay letter';
  control.hidden=motion.matches;
}
function typeLetter(){
  if(motion.matches){finishLetter();return;}
  clearTimeout(timer);
  typing=true;
  control.hidden=false;
  control.textContent='Show full letter';
  $('.paper .signature').hidden=true;
  lines.forEach(({visible})=>{visible.textContent='';visible.classList.remove('typing');});
  let line=0, count=0;
  function tick(){
    if(line===lines.length){finishLetter();return;}
    const {visible,text}=lines[line];
    visible.classList.add('typing');
    visible.textContent=text.slice(0,++count);
    if(count===text.length){
      visible.classList.remove('typing');
      line++;count=0;
    }
    timer=setTimeout(tick,count?24:300);
  }
  tick();
}
control.onclick=()=>typing ? finishLetter() : typeLetter();
$('#read').onclick=async()=>{
  const run=session;
  $('#read').disabled=true;
  $('#sealed .mail').classList.add('opening');
  await pause(890);
  if(run!==session) return;
  $('#sealed').hidden=true;
  paper.hidden=false;
  typeLetter();
  $('.paper h3').focus({preventScroll:true});
  goTo($('#letter'));
};
$('#sealed .mail').onclick=()=>$('#read').click();

// Little love notes and the last surprise.
function setNote(button,index,open){
  button.setAttribute('aria-pressed',String(open));
  if(open){
    button.lang=[3,6].includes(index)?'so':'en';
    button.textContent=birthday.reasons[index];
  }else{
    button.lang='en';
    button.innerHTML='<svg aria-hidden="true"><use href="#heart"/></svg>Note '+String(index+1).padStart(2,'0');
  }
}
birthday.reasons.forEach((_,index)=>{
  const button=document.createElement('button');
  button.className='note';
  setNote(button,index,false);
  button.onclick=()=>setNote(button,index,button.getAttribute('aria-pressed')!=='true');
  $('#notes').append(button);
});
const gift=$('#gift'), present=$('.present'), giftLabel=gift.innerHTML;
function closeGift(){
  present.classList.remove('unwrapped');
  $('#secret').textContent='';
  gift.innerHTML=giftLabel;
  gift.disabled=false;
}
gift.onclick=async()=>{
  if(present.classList.contains('unwrapped')){closeGift();return;}
  const run=session;
  gift.disabled=true;
  present.classList.add('unwrapped');
  await pause(480);
  if(run!==session) return;
  celebrate(present);
  $('#secret').textContent=birthday.surprise;
  gift.textContent='Wrap it again';
  gift.disabled=false;
};
present.onclick=()=>gift.click();
$('#again').onclick=()=>{
  session++;
  clearBurst();clearTimeout(timer);typing=false;
  track.pause();
  if(track.readyState) track.currentTime=0;
  showSettings(false);
  relight();closeGift();
  $$('.note').forEach((button,index)=>setNote(button,index,false));
  paper.hidden=true;$('#sealed').hidden=false;
  $$('.mail').forEach(el=>el.classList.remove('opening'));
  $$('.reveal').forEach(el=>el.classList.remove('visible'));
  main.hidden=true;
  cover.classList.remove('leaving');cover.hidden=false;
  $('#open').disabled=$('#read').disabled=false;
  window.scrollTo({top:0,behavior:'instant'});
  $('#open').focus({preventScroll:true});
};
