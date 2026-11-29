// Interactive mock-ups for the DPGI proposal. Everything runs in the browser with fictional data; nothing is sent or stored.
(function(){
const $=(s,r)=>(r||document).querySelector(s);
const $$=(s,r)=>Array.from((r||document).querySelectorAll(s));
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
let tt;
function toast(m){const t=$('#toast');t.textContent=m;t.classList.add('on');clearTimeout(tt);tt=setTimeout(()=>t.classList.remove('on'),2200)}
function badge(txt,cls){return '<span class="badge '+cls+'">'+esc(txt)+'</span>'}

const GEO={w:640,h:387,areas:[{"k":"Almadies","n":"Almadies","d":"M104.9 153.1L100.4 153.0L98.2 156.2L103.5 156.3L104.9 153.1ZM195.9 137.7L162.5 144.5L145.9 137.2L140.3 143.5L136.7 152.3L133.8 151.3L132.3 155.4L125.2 156.6L120.3 151.2L119.1 161.0L114.2 154.3L107.9 153.8L107.2 162.1L98.3 160.9L90.3 167.5L85.2 160.3L81.4 160.1L79.5 162.5L78.2 177.2L91.3 176.9L105.3 186.8L113.4 195.5L115.5 208.1L124.3 211.9L125.5 215.6L134.0 214.8L136.6 217.5L137.2 226.0L155.8 240.8L158.7 232.7L168.5 240.1L179.7 227.2L174.1 219.8L181.8 212.4L170.1 201.1L163.3 205.1L161.0 191.6L161.0 183.7L167.0 171.1L187.3 160.3L195.9 137.7Z","cx":142.7,"cy":183.2},{"k":"Grand Dakar","n":"Grand Dakar","d":"M179.7 227.2L192.2 242.2L194.3 240.3L204.8 240.9L204.7 251.7L207.4 261.8L208.5 263.5L213.0 259.3L214.5 255.8L222.3 254.9L225.8 252.4L229.9 256.9L229.1 263.2L232.9 259.0L234.3 261.7L233.1 267.7L235.9 268.3L237.4 259.7L232.7 254.1L229.7 254.4L226.7 249.4L228.8 243.9L234.4 242.4L234.0 239.2L235.8 237.0L240.1 237.3L241.9 232.9L238.2 226.4L235.4 229.9L230.4 225.3L223.8 226.2L220.6 219.5L220.4 211.9L229.8 197.4L246.8 187.2L244.8 182.9L237.0 188.1L231.1 171.5L231.1 171.5L209.4 175.9L207.6 199.7L175.2 194.1L164.7 190.1L161.0 191.6L163.3 205.1L170.1 201.1L181.8 212.4L174.1 219.8L179.7 227.2Z","cx":208.1,"cy":215.8},{"k":"Guediawaye","n":"Guédiawaye","d":"M231.1 171.5L234.8 170.9L235.3 149.6L250.3 137.9L259.3 135.0L268.8 140.0L275.1 133.8L283.3 134.4L282.9 138.2L296.1 138.0L300.5 131.7L301.7 123.9L306.3 126.1L315.4 117.3L320.4 109.0L314.5 91.5L238.0 123.3L241.6 132.0L223.3 144.3L225.3 160.8L231.1 171.5L231.1 171.5Z","cx":274.6,"cy":124.2},{"k":"Niayes","n":"Niayes","d":"M300.5 131.7L308.1 136.4L310.5 141.4L311.5 144.2L335.7 140.7L345.7 143.6L359.2 142.9L366.6 133.4L383.0 132.9L403.2 152.9L415.0 160.8L418.9 151.7L420.8 104.9L418.1 86.3L408.2 61.1L402.6 53.2L351.5 75.2L344.3 80.4L314.5 91.5L320.4 109.0L315.4 117.3L306.3 126.1L301.7 123.9L300.5 131.7Z","cx":371.1,"cy":107.7},{"k":"Parcelles Assainies","n":"Parcelles Assainies","d":"M161.0 191.6L164.7 190.1L175.2 194.1L207.6 199.7L209.4 175.9L231.1 171.5L225.3 160.8L223.3 144.3L241.6 132.0L238.0 123.3L195.9 137.7L187.3 160.3L167.0 171.1L161.0 183.7L161.0 191.6Z","cx":200.7,"cy":164.8},{"k":"Pikine Dagoudane","n":"Pikine Dagoudane","d":"M246.8 187.2L267.4 181.0L267.3 176.8L270.9 174.5L297.8 170.0L298.5 163.2L292.5 149.1L305.5 142.1L310.5 141.4L308.1 136.4L300.5 131.7L296.1 138.0L282.9 138.2L283.3 134.4L275.1 133.8L268.8 140.0L259.3 135.0L250.3 137.9L235.3 149.6L234.8 170.9L231.1 171.5L237.0 188.1L244.8 182.9L246.8 187.2Z","cx":265.6,"cy":158.4},{"k":"Plateau","n":"Dakar-Plateau","d":"M267.3 280.6L265.0 284.2L269.1 292.8L271.0 287.8L266.9 284.1L267.3 280.6ZM155.8 240.8L158.4 243.1L154.1 248.1L163.1 259.6L163.6 275.1L168.9 273.9L173.2 275.4L177.7 269.7L182.6 277.5L187.6 277.0L196.5 280.2L198.5 286.6L201.8 287.9L201.8 297.7L211.8 304.0L214.9 314.9L218.2 317.4L222.7 312.7L221.9 306.5L218.2 304.2L218.6 302.0L215.6 298.9L221.8 288.0L234.9 281.5L236.3 276.4L234.6 273.6L232.1 279.4L230.6 278.9L230.8 273.8L228.6 278.7L227.0 278.5L225.4 277.5L226.2 271.3L224.3 277.5L221.0 276.4L218.6 273.3L221.6 268.8L220.6 266.5L213.0 259.3L208.5 263.5L207.4 261.8L204.7 251.7L204.8 240.9L194.3 240.3L192.2 242.2L179.7 227.2L168.5 240.1L158.7 232.7L155.8 240.8Z","cx":192.9,"cy":265.4},{"k":"Rufisque Bargny","n":"Rufisque-Bargny","d":"M415.0 160.8L401.6 199.5L394.9 199.8L391.1 204.6L435.1 223.3L437.0 218.3L447.1 219.9L457.6 226.4L477.2 233.8L482.2 218.4L482.7 197.3L481.0 193.8L461.4 197.3L446.0 193.5L442.7 187.6L440.1 170.4L428.2 165.7L430.2 164.2L431.4 156.8L418.9 151.7L415.0 160.8Z","cx":438.4,"cy":198.6},{"k":"Sangalkam","n":"Sangalkam","d":"M587.1 -39.2L519.3 -4.8L498.2 8.3L478.3 15.9L402.6 53.2L408.2 61.1L418.1 86.3L420.8 104.9L418.9 151.7L431.4 156.8L430.2 164.2L428.2 165.7L440.1 170.4L442.7 187.6L446.0 193.5L461.4 197.3L481.0 193.8L482.7 197.3L482.2 218.4L477.2 233.8L487.3 238.8L502.3 252.3L521.1 263.6L558.1 294.3L575.1 316.6L582.8 321.0L589.4 333.5L598.4 339.1L609.9 356.0L623.7 381.9L628.8 400.5L633.4 406.2L647.4 253.0L659.9 129.5L659.3 112.1L639.4 73.1L638.1 64.1L630.4 52.1L613.5 12.9L587.1 -39.2Z","cx":551.8,"cy":147.0},{"k":"Thiaroye","n":"Thiaroye","d":"M310.5 141.4L305.5 142.1L292.5 149.1L298.5 163.2L297.8 170.0L270.9 174.5L267.3 176.8L267.4 181.0L298.6 177.7L341.5 183.9L391.1 204.6L394.9 199.8L401.6 199.5L415.0 160.8L403.2 152.9L383.0 132.9L366.6 133.4L359.2 142.9L345.7 143.6L335.7 140.7L311.5 144.2L310.5 141.4Z","cx":355.6,"cy":166.2}]};
const SEC=['Guediawaye','Pikine Dagoudane','Thiaroye','Parcelles Assainies','Niayes','Rufisque Bargny'];
const AREA={};GEO.areas.forEach(a=>AREA[a.k]=a);
const dn=k=>AREA[k]?AREA[k].n:k;
const LBL={'Guediawaye':'Guédiawaye','Pikine Dagoudane':'Pikine','Thiaroye':'Thiaroye','Parcelles Assainies':'Parcelles Ass.','Niayes':'Niayes','Rufisque Bargny':'Rufisque-Bargny','Grand Dakar':'Grand Dakar','Plateau':'Plateau','Almadies':'Almadies','Sangalkam':'Sangalkam'};
const VIGS=['Guediawaye','Pikine Dagoudane','Thiaroye','Parcelles Assainies','Niayes'];
const DEMO={reps:[],assets:[],equip:[],vig:false,need:{'Thiaroye':2,'Pikine Dagoudane':2,'Guediawaye':1,'Niayes':1}};
const HOOKS={};
function baseMap(o){
  o=o||{};
  let s='<rect width="'+GEO.w+'" height="'+GEO.h+'" fill="#cfe5f4"/>';
  GEO.areas.forEach(a=>{s+='<path data-k="'+a.k+'" d="'+a.d+'" fill="'+(o.fill?o.fill(a):'#f1f3ea')+'" stroke="#8fa38f" stroke-width=".9" fill-rule="evenodd"'+(o.click&&SEC.indexOf(a.k)>=0?' style="cursor:pointer"':'')+'/>'});
  return s;
}
function labelsSVG(){
  let s='';
  GEO.areas.forEach(a=>{const u=SEC.indexOf(a.k)>=0;s+='<text x="'+a.cx+'" y="'+(a.cy-(u?17:12))+'" text-anchor="middle" font-size="'+(u?11:10)+'" font-weight="'+(u?700:600)+'" fill="'+(u?'#2e4a3e':'#7d8d82')+'" stroke="#fff" stroke-width="3" stroke-linejoin="round" paint-order="stroke" font-family="Manrope,sans-serif" pointer-events="none">'+esc(LBL[a.k]||a.n)+'</text>'});
  return s;
}
function openReps(k){return DEMO.reps.filter(r=>r.sec===k&&r.st<2)}

/* ---------- Tabs + hash routing ---------- */
const IDS=['signalement','carte','capteurs','ouvrages','logistique','rapports'];
let active=null;
function show(id,upd){
  if(IDS.indexOf(id)<0)id=IDS[0];
  active=id;
  $$('.tab').forEach(b=>{const on=b.dataset.t===id;b.setAttribute('aria-selected',on?'true':'false');b.tabIndex=on?0:-1});
  $$('.panel').forEach(p=>p.classList.toggle('on',p.id==='p-'+id));
  if(HOOKS[id])HOOKS[id]();
  if(upd){try{history.replaceState(null,'','#'+id)}catch(e){}}
}
$$('.tab').forEach(b=>b.addEventListener('click',()=>show(b.dataset.t,true)));
// Arrow keys move between tabs (WAI-ARIA tabs pattern).
$('.tabs').addEventListener('keydown',e=>{
  if(e.key!=='ArrowRight'&&e.key!=='ArrowLeft')return;
  const i=IDS.indexOf(active),n=IDS[(i+(e.key==='ArrowRight'?1:IDS.length-1))%IDS.length];
  show(n,true);const t=$('#t-'+n);if(t)t.focus();e.preventDefault();
});
window.addEventListener('hashchange',()=>{const h=location.hash.slice(1);if(IDS.indexOf(h)>=0){show(h,false);const s=$('#solutions');if(s)s.scrollIntoView()}});
show(IDS.indexOf(location.hash.slice(1))>=0?location.hash.slice(1):IDS[0],false);

/* ---------- 1. Signalement ---------- */
(function(){
const ST=['Nouveau','En cours','Résolu'], SC=['b-red','b-amb','b-grn'];
let seq=6,filter=-1,type='Route inondée',photo=false;
const reps=[
 {id:'R-001',type:'Route inondée',sec:'Thiaroye',niv:'Genoux',st:0},
 {id:'R-002',type:'Canal bouché',sec:'Pikine Dagoudane',niv:'Chevilles',st:1},
 {id:'R-003',type:'Maison touchée',sec:'Guediawaye',niv:'Taille ou plus',st:0},
 {id:'R-004',type:'Route inondée',sec:'Parcelles Assainies',niv:'Chevilles',st:2},
 {id:'R-005',type:'Canal bouché',sec:'Niayes',niv:'Chevilles',st:1},
 {id:'R-006',type:'Route inondée',sec:'Rufisque Bargny',niv:'Genoux',st:0}];
DEMO.reps=reps;
$('#m1-sec').innerHTML=SEC.map(s=>'<option value="'+s+'">'+esc(dn(s))+'</option>').join('');
$('#m1-map').innerHTML=baseMap()+'<g id="m1-pins"></g>'+labelsSVG();
function render(){
  $('#m1-k').innerHTML=[['Total',reps.length],['Nouveaux',reps.filter(r=>r.st===0).length],['En cours',reps.filter(r=>r.st===1).length],['Résolus',reps.filter(r=>r.st===2).length]].map(k=>'<div class="kpi"><b>'+k[1]+'</b><small>'+k[0]+'</small></div>').join('');
  let pins='';
  SEC.forEach(s=>{const o=openReps(s);if(!o.length)return;const a=AREA[s],red=o.some(r=>r.st===0);
    pins+='<circle cx="'+a.cx+'" cy="'+(a.cy+8)+'" r="'+(9+o.length*1.5)+'" fill="'+(red?'#d4443f':'#d98a0b')+'" stroke="#fff" stroke-width="1.5"/><text x="'+a.cx+'" y="'+(a.cy+12.5)+'" text-anchor="middle" font-size="12" font-weight="800" fill="#fff" font-family="Manrope,sans-serif">'+o.length+'</text>'});
  $('#m1-pins').innerHTML=pins;
  $('#m1-f').innerHTML=[['Tous',-1],['Nouveau',0],['En cours',1],['Résolu',2]].map(f=>'<button class="chip" data-f="'+f[1]+'" aria-pressed="'+(filter===f[1])+'">'+f[0]+'</button>').join('');
  $$('#m1-f .chip').forEach(b=>b.onclick=()=>{filter=+b.dataset.f;render()});
  const rows=reps.filter(r=>filter<0||r.st===filter).slice().reverse();
  $('#m1-list').innerHTML=rows.map(r=>'<tr><td><b>'+r.id+'</b></td><td>'+esc(r.type)+'<br><span style="color:var(--muted);font-size:12px">'+esc(dn(r.sec))+' · eau : '+esc(r.niv)+'</span></td><td>'+badge(ST[r.st],SC[r.st])+'</td><td>'+(r.st<2?'<button class="btn sm" data-id="'+r.id+'">→ '+ST[r.st+1]+'</button>':'')+'</td></tr>').join('')||'<tr><td colspan="4" style="color:var(--muted)">Aucun signalement.</td></tr>';
  $$('#m1-list button').forEach(b=>b.onclick=()=>{const r=reps.find(x=>x.id===b.dataset.id);if(r&&r.st<2){r.st++;render()}});
}
$$('#m1-type .chip').forEach(b=>b.onclick=()=>{type=b.textContent;$$('#m1-type .chip').forEach(c=>c.setAttribute('aria-pressed',c===b))});
$('#m1-photo').onclick=function(){photo=!photo;this.textContent=photo?'✓ Photo ajoutée (retirer)':'+ Ajouter une photo'};
$('#m1-send').onclick=()=>{seq++;const id='R-'+String(seq).padStart(3,'0');
  reps.push({id:id,type:type,sec:$('#m1-sec').value,niv:$('#m1-niv').value,st:0});
  filter=-1;render();toast('Signalement '+id+' reçu côté direction');};
HOOKS.signalement=render;
render();
})();

/* ---------- 2. Carte opérationnelle ---------- */
(function(){
const L={flo:true,rep:true,ouv:true};
const EXPO={'Guediawaye':22,'Pikine Dagoudane':26,'Thiaroye':25,'Parcelles Assainies':14,'Niayes':19,'Rufisque Bargny':17};
const EC=['#2f9e5b','#d98a0b','#d4443f'],EN=['Bon','À surveiller','Dégradé'];
let sel=null;
function draw(){
  const vig=DEMO.vig;
  let s=baseMap({click:true,fill:a=>vig&&VIGS.indexOf(a.k)>=0?'#f6d6d2':'#f1f3ea'});
  SEC.forEach(k=>{const a=AREA[k];
    if(L.flo)s+='<ellipse cx="'+a.cx+'" cy="'+(a.cy+8)+'" rx="'+EXPO[k]+'" ry="'+(EXPO[k]*.7)+'" fill="#2f7fc1" fill-opacity=".32" stroke="#1f5f9e" stroke-width="1.2" stroke-dasharray="4 3" pointer-events="none"/>';
    if(L.ouv)DEMO.assets.filter(x=>x.s===k).slice(0,3).forEach((x,i)=>{s+='<rect x="'+(a.cx-18+i*13)+'" y="'+(a.cy+26)+'" width="10" height="10" rx="2" fill="'+EC[x.e]+'" stroke="#fff" stroke-width="1.2" pointer-events="none"/>'});
    if(L.rep){const o=openReps(k);if(o.length)s+='<circle cx="'+(a.cx+24)+'" cy="'+(a.cy-2)+'" r="9" fill="'+(o.some(r=>r.st===0)?'#d4443f':'#d98a0b')+'" stroke="#fff" stroke-width="1.5" pointer-events="none"/><text x="'+(a.cx+24)+'" y="'+(a.cy+2)+'" text-anchor="middle" font-size="11" font-weight="800" fill="#fff" font-family="Manrope,sans-serif" pointer-events="none">'+o.length+'</text>'}
  });
  s+=labelsSVG();
  if(sel)s+='<path d="'+AREA[sel].d+'" fill="none" stroke="#e0930b" stroke-width="3" fill-rule="evenodd" pointer-events="none"/>';
  $('#m2-map').innerHTML=s;
  $$('#m2-map path[data-k]').forEach(p=>{if(SEC.indexOf(p.dataset.k)>=0)p.onclick=()=>{sel=p.dataset.k;draw();info()}});
}
function info(){
  if(!sel)return;
  const o=openReps(sel),as=DEMO.assets.filter(x=>x.s===sel),dep=DEMO.equip.filter(q=>q.s==='Déployé'&&q.l===sel).length;
  const need=(DEMO.need[sel]||0)+(DEMO.vig&&VIGS.indexOf(sel)>=0?1:0);
  $('#m2-info').innerHTML='<h5>'+esc(dn(sel))+'</h5><p style="font-size:13.5px;line-height:1.7">Signalements ouverts : <b>'+o.length+'</b><br>Ouvrages : <b>'+as.length+'</b>'+(as.length?' ('+as.map(x=>esc(x.id)+' '+EN[x.e].toLowerCase()).join(', ')+')':'')+'<br>Matériel déployé : <b>'+dep+'</b>'+(need?' sur '+need+' demandé(s)':'')+'<br>Vigilance : <b>'+(DEMO.vig&&VIGS.indexOf(sel)>=0?'rouge (simulée)':'aucune')+'</b></p>';
}
$$('#m2-ly .chip').forEach(b=>b.onclick=()=>{const k=b.dataset.l;if(k==='vig')DEMO.vig=!DEMO.vig;else L[k]=!L[k];sync();draw();info()});
function sync(){$$('#m2-ly .chip').forEach(b=>{const k=b.dataset.l;b.setAttribute('aria-pressed',k==='vig'?DEMO.vig:L[k])})}
HOOKS.carte=function(){sync();draw();info()};
draw();
})();

/* ---------- 3. Capteurs ---------- */
(function(){
const S=[
 {n:'Canal Nord',id:'C-01',b:26,k:.66,bat:92},
 {n:'Bassin B1',id:'B-01',b:34,k:.38,bat:81},
 {n:'Station SP-A (puisard)',id:'P-01',b:22,k:.78,bat:67},
 {n:'Collecteur Marché',id:'K-01',b:30,k:.7,bat:88},
 {n:'Canal Est',id:'C-02',b:24,k:.6,bat:74},
 {n:'Bassin B2',id:'B-02',b:38,k:.34,bat:95}];
S.forEach(s=>{s.v=s.b;s.h=Array(36).fill(s.b);s.alert=false});
let rain=0,goal=null;
const grid=$('#m3-grid');
grid.innerHTML=S.map((s,i)=>'<div class="sc"><div class="hd"><span>'+esc(s.n)+'</span><span class="badge" id="m3-b'+i+'"></span></div><div class="sub">'+s.id+' · batterie '+s.bat+' % · signal bon</div><div class="gauge"><b id="m3-g'+i+'"></b></div><div style="display:flex;justify-content:space-between;align-items:baseline"><span class="big" id="m3-v'+i+'" style="font-size:22px"></span><span class="sub">du remplissage</span></div><svg class="spark" viewBox="0 0 100 30" preserveAspectRatio="none" aria-hidden="true"><polyline id="m3-s'+i+'" fill="none" stroke="#0b5fa5" stroke-width="1.6"/></svg></div>').join('');
function st(v){return v>=80?['Alerte','b-red','var(--bad)']:v>=60?['Vigilance','b-amb','var(--warn)']:['Normal','b-grn','var(--ok)']}
function paint(){
  S.forEach((s,i)=>{const t=st(s.v);
    $('#m3-g'+i).style.width=s.v+'%';$('#m3-g'+i).style.background=t[2];
    $('#m3-v'+i).textContent=Math.round(s.v)+' %';
    const b=$('#m3-b'+i);b.textContent=t[0];b.className='badge '+t[1];
    $('#m3-s'+i).setAttribute('points',s.h.map((v,j)=>(j*100/(s.h.length-1)).toFixed(1)+','+(28-v*.26).toFixed(1)).join(' '));
  });
}
function tick(){
  if(active!=='capteurs')return;
  if(goal!==null){const d=goal-rain;if(Math.abs(d)<=12){rain=goal;goal=null}else rain+=Math.sign(d)*12;$('#m3-rain').value=rain}
  $('#m3-rv').textContent=Math.round(rain*.8);
  S.forEach(s=>{
    const target=Math.max(0,Math.min(100,s.b+s.k*rain+(Math.random()-.5)*2));
    s.v+=(target-s.v)*.25;s.h.push(s.v);s.h.shift();
    if(s.v>=80&&!s.alert){s.alert=true;
      const el=document.createElement('div');const now=new Date().toLocaleTimeString('fr-FR',{hour:'2-digit',minute:'2-digit',second:'2-digit'});
      el.innerHTML='SMS → astreinte : alerte, '+esc(s.n)+' à '+Math.round(s.v)+' % (seuil 80 %)<em>'+now+' · message simulé</em>';
      const box=$('#m3-al');if(!box.querySelector('div'))box.innerHTML='';box.prepend(el);toast('Alerte simulée : '+s.n);
    }
    if(s.v<60)s.alert=false;
  });
  paint();
}
$('#m3-rain').oninput=function(){goal=null;rain=+this.value};
$('#m3-storm').onclick=()=>{goal=90};
$('#m3-calm').onclick=()=>{goal=0};
paint();setInterval(tick,600);
})();

/* ---------- 4. Ouvrages ---------- */
(function(){
const A=[
 {id:'B1',n:'Bassin de rétention B1',t:'Bassin',s:'Rufisque Bargny',e:0,m:'il y a 2 mois',w:null},
 {id:'B2',n:'Bassin de rétention B2',t:'Bassin',s:'Pikine Dagoudane',e:1,m:'il y a 8 mois',w:{n:'Curage du bassin',p:35,b:60,r:.95}},
 {id:'C1',n:'Canal principal Nord',t:'Canal',s:'Guediawaye',e:2,m:'il y a 14 mois',w:{n:'Réhabilitation des berges',p:60,b:120,r:1.05}},
 {id:'C2',n:'Canal secondaire Est',t:'Canal',s:'Thiaroye',e:1,m:'il y a 5 mois',w:null},
 {id:'S1',n:'Station de pompage SP-A',t:'Station',s:'Pikine Dagoudane',e:0,m:'il y a 1 mois',w:{n:'Remplacement de la pompe n°2',p:80,b:18,r:.92}},
 {id:'S2',n:'Station de pompage SP-B',t:'Station',s:'Niayes',e:2,m:'il y a 11 mois',w:null},
 {id:'K1',n:'Collecteur K1',t:'Collecteur',s:'Thiaroye',e:2,m:'il y a 18 mois',w:{n:'Désobstruction',p:10,b:30,r:1}},
 {id:'K2',n:'Collecteur K2',t:'Collecteur',s:'Parcelles Assainies',e:0,m:'il y a 3 mois',w:null}];
const E=['Bon','À surveiller','Dégradé'],EC=['b-grn','b-amb','b-red'];
const T=['Tous','Bassin','Canal','Station','Collecteur'];
DEMO.assets=A;
let ft='Tous',sel=null;
function cons(w){return Math.round(w.b*w.p/100*w.r*10)/10}
function render(){
  const ws=A.filter(a=>a.w),pre=ws.reduce((a,x)=>a+x.w.b,0),con=ws.reduce((a,x)=>a+cons(x.w),0);
  $('#m4-k').innerHTML=[['Ouvrages suivis',A.length],['À surveiller ou dégradés',A.filter(a=>a.e>0).length],['Travaux en cours',ws.filter(a=>a.w.p<100).length],['Budget consommé',Math.round(con/pre*100)+' %']].map(k=>'<div class="kpi"><b>'+k[1]+'</b><small>'+k[0]+'</small></div>').join('');
  $('#m4-f').innerHTML=T.map(t=>'<button class="chip" data-t="'+t+'" aria-pressed="'+(ft===t)+'">'+t+'</button>').join('');
  $$('#m4-f .chip').forEach(b=>b.onclick=()=>{ft=b.dataset.t;render()});
  $('#m4-list').innerHTML=A.filter(a=>ft==='Tous'||a.t===ft).map(a=>'<tr class="clk'+(sel===a.id?' sel':'')+'" data-id="'+a.id+'" tabindex="0"><td><b>'+esc(a.n)+'</b><br><span style="color:var(--muted);font-size:12px">'+a.t+'</span></td><td>'+esc(dn(a.s))+'</td><td>'+badge(E[a.e],EC[a.e])+'</td><td style="min-width:90px">'+(a.w?'<div class="prog"><b style="width:'+a.w.p+'%"></b></div><span style="font-size:12px;color:var(--muted)">'+a.w.p+' %</span>':'<span style="color:var(--muted)">—</span>')+'</td></tr>').join('');
  $$('#m4-list tr').forEach(r=>{r.onclick=()=>{sel=r.dataset.id;render()};r.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();sel=r.dataset.id;render()}}});
  const a=A.find(x=>x.id===sel);
  if(!a){$('#m4-det').innerHTML='<h5>Détail</h5><p>Cliquez sur un ouvrage.</p>';return}
  $('#m4-det').innerHTML='<h5>'+esc(a.n)+'</h5><p style="font-size:13.5px">'+esc(dn(a.s))+'<br>Dernier entretien : '+esc(a.m)+'<br>État : '+badge(E[a.e],EC[a.e])+'</p>'+
   (a.w?'<h5 style="margin-top:12px">Travaux</h5><p style="font-size:13.5px"><b>'+esc(a.w.n)+'</b><br>Avancement : '+a.w.p+' %<br>Budget : '+cons(a.w)+' / '+a.w.b+' M FCFA</p><button class="btn sm" id="m4-up" '+(a.w.p>=100?'disabled':'')+'>+10 % d’avancement</button>':'<p style="font-size:13.5px;color:var(--muted);margin-top:10px">Aucun chantier en cours.</p><button class="btn sm" id="m4-pl">Planifier un entretien</button>');
  const up=$('#m4-up');if(up)up.onclick=()=>{a.w.p=Math.min(100,a.w.p+10);render()};
  const pl=$('#m4-pl');if(pl)pl.onclick=()=>toast('Entretien planifié (simulation)');
}
HOOKS.ouvrages=render;
render();
})();

/* ---------- 5. Logistique ---------- */
(function(){
const SITES=['Thiaroye','Pikine Dagoudane','Guediawaye','Niayes'];
const Q=[
 {id:'MP-01',n:'Motopompe',s:'Disponible',l:'Dépôt',f:90},
 {id:'MP-02',n:'Motopompe',s:'Déployé',l:'Thiaroye',f:55},
 {id:'MP-03',n:'Motopompe',s:'Disponible',l:'Dépôt',f:100},
 {id:'MP-04',n:'Motopompe',s:'En panne',l:'Atelier',f:0},
 {id:'CH-01',n:'Camion hydrocureur',s:'Déployé',l:'Pikine Dagoudane',f:24},
 {id:'CH-02',n:'Camion hydrocureur',s:'Disponible',l:'Dépôt',f:75},
 {id:'GE-01',n:'Groupe électrogène',s:'Disponible',l:'Dépôt',f:60},
 {id:'PI-01',n:'Pompe immergée',s:'Déployé',l:'Guediawaye',f:70}];
DEMO.equip=Q;
const SC={'Disponible':'b-grn','Déployé':'b-blu','En panne':'b-red'};
function render(){
  const c=k=>Q.filter(q=>q.s===k).length;
  $('#m5-k').innerHTML=[['Matériel',Q.length],['Disponible',c('Disponible')],['Déployé',c('Déployé')],['En panne',c('En panne')]].map(k=>'<div class="kpi"><b>'+k[1]+'</b><small>'+k[0]+'</small></div>').join('');
  $('#m5-list').innerHTML=Q.map(q=>{
    let act='';
    if(q.s==='Disponible')act='<select data-sel="'+q.id+'" aria-label="Secteur de déploiement pour '+q.id+'" style="width:auto;padding:4px 6px;font-size:12px">'+SITES.map(s=>'<option value="'+s+'">'+esc(dn(s))+'</option>').join('')+'</select> <button class="btn sm" data-a="dep" data-id="'+q.id+'">Déployer</button> <button class="btn sm" data-a="pan" data-id="'+q.id+'">Panne</button>';
    else if(q.s==='Déployé')act='<button class="btn sm" data-a="rap" data-id="'+q.id+'">Rappeler</button> <button class="btn sm" data-a="pan" data-id="'+q.id+'">Panne</button>';
    else act='<button class="btn sm" data-a="rep" data-id="'+q.id+'">Remis en service</button>';
    return '<tr><td><b>'+q.id+'</b><br><span style="color:var(--muted);font-size:12px">'+q.n+'</span></td><td>'+badge(q.s,SC[q.s])+'</td><td>'+esc(dn(q.l))+'</td><td style="color:'+(q.s!=='En panne'&&q.f<30?'var(--bad)':'inherit')+';font-weight:700">'+(q.s==='En panne'?'—':q.f+' %')+'</td><td style="white-space:nowrap">'+act+'</td></tr>'}).join('');
  $$('#m5-list button').forEach(b=>b.onclick=()=>{
    const q=Q.find(x=>x.id===b.dataset.id),a=b.dataset.a;
    if(a==='dep'){const s=$('select[data-sel="'+q.id+'"]').value;q.s='Déployé';q.l=s;toast(q.id+' déployé : '+dn(s))}
    else if(a==='rap'){q.s='Disponible';q.l='Dépôt'}
    else if(a==='pan'){q.s='En panne';q.l='Atelier';q.f=0}
    else{q.s='Disponible';q.l='Dépôt';q.f=80}
    render();});
  $('#m5-cov').innerHTML=SITES.map(s=>{const got=Q.filter(q=>q.s==='Déployé'&&q.l===s).length,need=DEMO.need[s]+(DEMO.vig&&VIGS.indexOf(s)>=0?1:0),ok=got>=need;
    return '<div class="cv"><span>'+esc(dn(s))+'</span><div class="prog"><b style="width:'+Math.min(100,got/need*100)+'%;background:'+(ok?'var(--ok)':'var(--warn)')+'"></b></div><span>'+got+'/'+need+'</span></div>'}).join('')+'<p style="font-size:12px;color:var(--muted);margin:6px 0 0">Matériel déployé / besoin du secteur</p><button class="chip" id="m5-vig" aria-pressed="'+DEMO.vig+'" style="margin-top:10px">Vigilance ANACIM (simulée)</button><p style="font-size:12px;color:var(--muted);margin:6px 0 0">'+(DEMO.vig?'Vigilance rouge : besoin +1 dans les secteurs concernés.':'Activez-la pour voir les besoins monter automatiquement.')+'</p>';
  $('#m5-vig').onclick=()=>{DEMO.vig=!DEMO.vig;render()};
}
HOOKS.logistique=render;
render();
})();

/* ---------- 6. Rapports ---------- */
(function(){
const STG=['Reçu','Affecté','En traitement','Validé'];
const D=[
 {r:'C-2041',o:'Demande d’intervention de la commune (curage d’un canal)',s:0,d:3},
 {r:'R-0187',o:'Rapport de terrain : tournée à Thiaroye',s:1,d:1},
 {r:'C-2043',o:'Demande de données pluviométriques',s:2,d:-1},
 {r:'N-0912',o:'Note de situation hebdomadaire',s:2,d:2},
 {r:'N-0913',o:'Bilan des interventions après la pluie (stations et pompage)',s:1,d:0},
 {r:'C-2044',o:'Réclamation : habitation inondée',s:0,d:-2},
 {r:'R-0189',o:'Rapport de fin de chantier, station SP-A',s:3,d:5}];
function steps(s){let h='';for(let i=0;i<4;i++){h+='<i class="'+(i<s?'d':i===s?'c':'')+'" title="'+STG[i]+'"></i>'+(i<3?'<u></u>':'')}return '<div class="steps" aria-hidden="true">'+h+'</div><span style="font-size:12px;color:var(--muted)">'+STG[s]+'</span>'}
function late(x){return x.d<0&&x.s<3}
function render(){
  $('#m6-k').innerHTML=[['Documents suivis',D.length],['En traitement',D.filter(x=>x.s===2).length],['Validés',D.filter(x=>x.s===3).length],['En retard',D.filter(late).length]].map(k=>'<div class="kpi"><b>'+k[1]+'</b><small>'+k[0]+'</small></div>').join('');
  $('#m6-list').innerHTML=D.map(x=>'<tr><td><b>'+x.r+'</b></td><td>'+esc(x.o)+'</td><td>'+steps(x.s)+'</td><td>'+(x.s===3?badge('Clôturé','b-gry'):late(x)?badge('En retard de '+(-x.d)+' j','b-red'):badge('J+'+x.d,'b-gry'))+'</td><td>'+(x.s<3?'<button class="btn sm" data-r="'+x.r+'">Avancer</button>':'')+'</td></tr>').join('');
  $$('#m6-list button').forEach(b=>b.onclick=()=>{const x=D.find(y=>y.r===b.dataset.r);if(x&&x.s<3){x.s++;render()}});
}
function report(){
  const n=s=>D.filter(x=>x.s===s).length,l=D.filter(late);
  let t='Synthèse hebdomadaire (générée à partir des données ci-dessus)\n\n';
  t+='• '+D.length+' documents suivis : '+n(0)+' reçu(s), '+n(1)+' affecté(s), '+n(2)+' en traitement, '+n(3)+' validé(s).\n';
  t+=l.length?'• '+l.length+' en retard : '+l.map(x=>x.r).join(', ')+'.\n':'• Aucun document en retard.\n';
  t+='• Taux de validation : '+Math.round(n(3)/D.length*100)+' %.\n\nÀ relire avant envoi.';
  return t;
}
$('#m6-gen').onclick=()=>{$('#m6-rep').textContent=report();toast('Synthèse générée')};
$('#m6-copy').onclick=()=>{const t=$('#m6-rep').textContent;try{navigator.clipboard.writeText(t).then(()=>toast('Copié'),()=>toast('Copie impossible ici'))}catch(e){toast('Copie impossible ici')}};
render();
})();
})();
