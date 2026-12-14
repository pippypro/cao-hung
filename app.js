/* Thao tác của trang (bố cục thẻ ngày xếp chồng). Dữ liệu (IMGS, PL, DAYS, HANG, EVENTS, maps, gimg) nằm trong index.html. */
const $=s=>document.querySelector(s);
const imgs=id=>IMGS[id]||[];
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const store={get(k){try{return JSON.parse(localStorage.getItem(k)||'{}')||{}}catch(e){return {}}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}};
let done=store.get('khh-done'), fav=store.get('khh-fav');
const HIDE=['sky85','nye','xmas','lrt','ferry'];
const HNOTE=Object.fromEntries(typeof HANG!=='undefined'?HANG:[]);
const mapOf=p=>maps(p.q||p.zh,p.far), imgOf=p=>gimg(p.zh,p.far);

/* địa điểm nào nằm trong ngày nào */
const inDays={};
DAYS.forEach((x,i)=>{const set=new Set(x.g);
  (x.s.map(s=>s[1]).join(' ')+(x.near||[]).join(' ')+(x.n||'')).replace(/data-p="(\w+)"/g,(m,id)=>{set.add(id);return m});
  set.forEach(id=>{if(PL[id])(inDays[id]=inDays[id]||[]).push(i)})});

/* hôm nay là ngày thứ mấy của chuyến đi */
const START=new Date(2026,11,19);
const todayIdx=(()=>{const n=new Date();return Math.round((new Date(n.getFullYear(),n.getMonth(),n.getDate())-START)/864e5)})();
$('#status').textContent=todayIdx<0?`Còn ${-todayIdx} ngày nữa`:todayIdx<DAYS.length?`Hôm nay là ngày ${todayIdx+1}/${DAYS.length}`:'Chuyến đi đã xong';
{const hi=$('#heroimg'),b=imgs('bridge')[0];if(hi){if(b)hi.src='img/'+b.f;else hi.remove()}}

/* dải ảnh dùng chung */
function gallery(items,credit){
  if(!items.length)return '';
  return `<div class="gal"><div class="track" tabindex="0">${items.map(i=>{
    const c=i.cap?esc(i.cap):'',l=credit&&i.page?`<a href="${i.page}" target="_blank" rel="noopener">nguồn ảnh</a>`:'';
    return `<figure${i.p?` data-p="${i.p}"`:''}><img src="img/${i.f}" alt="${esc(i.cap||i.alt)}" loading="lazy">${c||l?`<figcaption>${c}${c&&l?' · ':''}${l}</figcaption>`:''}</figure>`}).join('')}</div>${items.length>1?`<button class="arrow pv" aria-label="Ảnh trước">‹</button><button class="arrow nx" aria-label="Ảnh sau">›</button><span class="cnt">1/${items.length}</span>`:''}</div>`;
}
document.addEventListener('click',e=>{const b=e.target.closest('.gal .arrow');if(!b)return;const t=b.parentNode.querySelector('.track');t.scrollBy({left:(b.classList.contains('nx')?1:-1)*t.clientWidth,behavior:'smooth'})});
document.addEventListener('keydown',e=>{const t=e.target;if(!t.classList||!t.classList.contains('track'))return;if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();t.scrollBy({left:(e.key==='ArrowRight'?1:-1)*t.clientWidth,behavior:'smooth'})}});
document.addEventListener('scroll',e=>{const t=e.target;if(!t.classList||!t.classList.contains('track'))return;const c=t.parentNode.querySelector('.cnt');if(c)c.textContent=(Math.round(t.scrollLeft/t.clientWidth)+1)+'/'+t.children.length},true);
document.addEventListener('error',e=>{const im=e.target;if(im.tagName!=='IMG')return;const f=im.closest('figure');if(f)f.remove();else im.remove()},true);

/* ---------- Lịch trình ---------- */
const WD={'Thứ Hai':'T2','Thứ Ba':'T3','Thứ Tư':'T4','Thứ Năm':'T5','Thứ Sáu':'T6','Thứ Bảy':'T7','Chủ Nhật':'CN'};
function renderNav(){
  $('#daynav').innerHTML=DAYS.map((x,i)=>`<a class="dn${done[x.d]?' done':''}${i===todayIdx?' today':''}" href="#ngay-${i+1}" aria-label="Ngày ${i+1}, ${x.w} ${x.d}: ${esc(x.t)}${done[x.d]?' (đã đi)':''}"><span class="wd">${WD[x.w]||''}</span><span class="num">${x.d.slice(0,2)}</span><span class="marks">${x.ev?'<i class="m-e"></i>':''}${x.car?'<i class="m-c"></i>':''}${x.free?'<i class="m-f"></i>':''}</span></a>`).join('');
}
/* ảnh của một ngày: ảnh đầu của từng điểm, thiếu thì lấy thêm ảnh thứ hai */
function dayPics(x){
  const pick=k=>x.g.map(id=>{const a=imgs(id)[k],p=PL[id];return a&&p?{f:a.f,alt:p.n,cap:p.n,p:id}:null}).filter(Boolean);
  let a=pick(0);if(a.length<4)a=a.concat(pick(1));
  return a.slice(0,8);
}
function dayCard(x,i){
  return `<article class="dcard${done[x.d]?' done':''}" id="ngay-${i+1}">
    ${gallery(dayPics(x))}
    <div class="dbody">
      <div class="dhead"><div class="ddate"><b>${x.d.slice(0,2)}</b>${WD[x.w]||''} · Th${+x.d.slice(3,5)}</div>
        <div><h2>Ngày ${i+1}. ${x.t}</h2>
        <div class="badges">${i===todayIdx?'<span class="b ev">Hôm nay</span>':''}${x.free?'<span class="b free">Tự do · lịch gợi ý</span>':x.own?'<span class="b">Lịch chị Hằng</span>':''}${x.car?'<span class="b car">Đi ô tô</span>':''}${(x.ev||[]).map(e=>`<span class="b ev">${e}</span>`).join('')}</div></div></div>
      <ol class="tl">${x.s.map(s=>`<li${s[2]?' class="nap"':''}><time>${s[0]}</time><div>${s[2]?'<span class="lab">Giờ bé ngủ</span>':''}${s[1]}</div></li>`).join('')}</ol>
      ${x.near?`<h3 class="sec">${x.free?'Lưu ý và phương án khác':'Gợi ý gần đó'}</h3><div class="near"><ul>${x.near.map(t=>`<li>${t}</li>`).join('')}</ul></div>`:''}
      ${x.n?`<div class="night"><b>Sau khi bé ngủ</b>${x.n}</div>`:''}
      ${x.note?`<p class="note"><b>Lưu ý:</b> ${x.note}</p>`:''}
      <div class="dfoot"><button class="btn donebtn" data-i="${i}" aria-pressed="${!!done[x.d]}">${done[x.d]?'✓ Đã đi ngày này':'Đánh dấu đã đi'}</button></div>
    </div></article>`;
}
function renderDays(){$('#days').innerHTML=DAYS.map(dayCard).join('');renderNav()}
$('#days').addEventListener('click',e=>{const b=e.target.closest('.donebtn');if(!b)return;const i=+b.dataset.i,d=DAYS[i].d;done[d]=!done[d];store.set('khh-done',done);
  const t=document.createElement('template');t.innerHTML=dayCard(DAYS[i],i);document.getElementById('ngay-'+(i+1)).replaceWith(t.content);renderNav()});

/* ---------- Bảng chi tiết ---------- */
const NT={1:'đi bộ từ nhà',2:'một chuyến tàu hoặc taxi ngắn',3:'đi taxi'};
const sheet=document.createElement('dialog');sheet.id='sheet';sheet.setAttribute('aria-labelledby','sh-t');document.body.appendChild(sheet);
let shId=null;
function tags(p){return `${p.trip?`<span class="b car">Chuyến ${p.trip}</span>`:''}${p.k?'<span class="b">Cho bé</span>':''}${p.c?`<span class="b">${p.c}</span>`:''}${p.nt?`<span class="b nt">Buổi tối: ${NT[p.nt]}</span>`:''}${p.car?'<span class="b car">Nên có xe</span>':''}`}
function openSheet(id){const p=PL[id];if(!p)return;shId=id;
  const a=imgs(id).map(i=>({f:i.f,alt:p.n,cap:i.cap,page:i.page}));const ds=inDays[id]||[];
  sheet.innerHTML=`<button class="x" data-close aria-label="Đóng">✕</button>${a.length?gallery(a,true):'<div class="noph"></div>'}
  <div class="sb">
    <div class="badges">${tags(p)}</div>
    <h2 id="sh-t">${p.n}</h2>
    <div class="zhbig"><span lang="zh-Hant">${p.zh}</span><button class="btn" id="copyzh">Chép tên</button><small>Tên tiếng Trung, đưa tài xế hoặc dán vào Google Maps.</small></div>
    ${p.d?`<p>${p.d}</p>`:''}
    ${p.m?`<p class="how">${p.m}</p>`:''}
    ${HNOTE[id]?`<p class="how">Chị Hằng gợi ý · ${HNOTE[id]}</p>`:''}
    ${ds.length?`<div class="links"><span class="meta">Trong lịch:</span>${ds.map(i=>`<a class="dayl" href="#ngay-${i+1}" data-close>${DAYS[i].w} ${DAYS[i].d}</a>`).join('')}</div>`:''}
    <div class="acts">
      <a class="btn pri" href="${mapOf(p)}" target="_blank" rel="noopener">Mở Google Maps</a>
      <a class="btn wide" href="${imgOf(p)}" target="_blank" rel="noopener">Xem ảnh trên Google</a>
      <button class="btn${p.src?'':' wide'}" id="shfav" aria-pressed="${!!fav[id]}">${fav[id]?'♥ Đã lưu':'♡ Lưu địa điểm'}</button>
      ${p.src?`<a class="btn" href="${p.src}" target="_blank" rel="noopener">Bài viết tham khảo</a>`:''}
    </div>
  </div>`;
  if(!sheet.open)sheet.showModal();sheet.scrollTop=0;
}
sheet.addEventListener('click',e=>{
  if(e.target===sheet||e.target.closest('[data-close]')){sheet.close();return}
  if(e.target.closest('#shfav')){toggleFav(shId);openSheet(shId);return}
  const c=e.target.closest('#copyzh');
  if(c){const t=PL[shId].zh;let pr;try{pr=navigator.clipboard.writeText(t)}catch(err){pr=Promise.reject()}
    pr.then(()=>{c.textContent='Đã chép'},()=>{c.textContent='Giữ vào chữ để chép'})}
});
function toggleFav(id){if(fav[id])delete fav[id];else fav[id]=1;store.set('khh-fav',fav);renderPlaces()}
document.addEventListener('click',e=>{
  const s=e.target.closest('.save');if(s){toggleFav(s.dataset.id);return}
  const t=e.target.closest('[data-p]');if(!t||e.target.closest('.gal .arrow'))return;
  if(e.target.closest('a')&&!e.target.closest('a[data-p]'))return;
  e.preventDefault();openSheet(t.dataset.p);
});

/* ---------- Địa điểm ---------- */
const ids=Object.keys(PL).filter(i=>!HIDE.includes(i));
const FILT=[['all','Tất cả',()=>true],['fav','♥ Đã lưu',(p,id)=>fav[id]],['kids','Cho bé',p=>p.k],['night','Buổi tối',p=>p.nt],['trip','Chuyến 25–27/12',p=>p.trip],['hang','Chị Hằng gợi ý',(p,id)=>id in HNOTE],['Check-in','Check-in'],['Cà phê, bánh','Cà phê, bánh'],['Ăn','Ăn'],['Chợ đêm','Chợ đêm'],['Bar','Bar'],['Mua sắm','Mua sắm'],['spare','Chưa xếp lịch',(p,id)=>!inDays[id]]]
  .filter(f=>(f[0]!=='trip'||ids.some(i=>PL[i].trip))&&(f[0]!=='hang'||Object.keys(HNOTE).length));
let ef='all';
const norm=s=>s.normalize('NFD').replace(/[̀-ͯ]/g,'').replace(/đ/g,'d').replace(/Đ/g,'D').toLowerCase();
function card(id){const p=PL[id];const a=imgs(id).map(i=>({f:i.f,alt:p.n,cap:i.cap}));const ds=inDays[id]||[];
  const extra=[p.m,ef==='hang'&&HNOTE[id]?'Chị Hằng: '+HNOTE[id]:ds.length?'Trong lịch: '+ds.map(i=>DAYS[i].d).join(', '):''].filter(Boolean).join(' · ');
  return `<article class="card" data-p="${id}">${gallery(a)}<div class="in">
    <div class="badges">${tags(p)}</div>
    <h3><button data-p="${id}">${p.n}</button></h3>
    <div class="zh" lang="zh-Hant">${p.zh}</div>
    ${p.d?`<p>${p.d}</p>`:''}<div class="meta">${extra}</div>
    <div class="act"><a class="btn" href="${mapOf(p)}" target="_blank" rel="noopener">Bản đồ</a><a class="btn" href="${imgOf(p)}" target="_blank" rel="noopener">Ảnh Google</a><button class="btn save" data-id="${id}" aria-pressed="${!!fav[id]}">${fav[id]?'♥ Đã lưu':'♡ Lưu'}</button></div>
  </div></article>`}
function renderPlaces(){
  const nf=ids.filter(i=>fav[i]).length;
  markTabs();
  $('#chips').innerHTML=FILT.map(f=>`<button class="chip" data-f="${f[0]}" aria-pressed="${f[0]===ef}">${f[1]}${f[0]==='fav'&&nf?' ('+nf+')':''}</button>`).join('');
  const f=FILT.find(f=>f[0]===ef)||FILT[0];const test=f[2]||(p=>p.c===f[0]);const q=norm($('#q').value.trim());
  let list=ids.filter(id=>test(PL[id],id)).filter(id=>{if(!q)return true;const p=PL[id];return norm([p.n,p.zh,p.d,p.m,p.c||''].join(' ')).includes(q)});
  if(ef==='night')list.sort((a,b)=>PL[a].nt-PL[b].nt);
  else if(ef==='hang')list.sort((a,b)=>Object.keys(HNOTE).indexOf(a)-Object.keys(HNOTE).indexOf(b));
  else if(ef!=='trip')list.sort((a,b)=>(imgs(b).length?1:0)-(imgs(a).length?1:0));
  $('#count').textContent=list.length?`${list.length} địa điểm${ef==='night'?', xếp từ gần nhà đến xa':ef==='trip'?', xếp theo ngày':''}`:'';
  $('#cards').innerHTML=list.length?list.map(card).join(''):`<div class="empty" style="grid-column:1/-1">${ef==='fav'&&!q?'Chưa lưu địa điểm nào. Bấm ♡ Lưu trên một thẻ để thêm vào đây.':'Không có địa điểm nào khớp. Thử chữ tìm kiếm ngắn hơn hoặc chọn nhóm khác.'}</div>`;
}
$('#chips').addEventListener('click',e=>{const f=e.target.dataset.f;if(f){ef=f;renderPlaces()}});
$('#q').addEventListener('input',renderPlaces);

/* ---------- Sự kiện ---------- */
$('#events').innerHTML=EVENTS.map(e=>{const p=PL[e.id],a=imgs(e.id)[0];
  return `<article class="evc"><button class="th" data-p="${e.id}" aria-label="Xem ${esc(p.n)}">${a?`<img src="img/${a.f}" alt="" loading="lazy">`:esc(p.zh.slice(0,4))}</button><div>
  <div class="when">${e.when} · ${e.sub}</div><h3>${e.t}</h3><p>${e.d}</p>
  <div class="links">${(inDays[e.id]||[]).map(i=>`<a class="dayl" href="#ngay-${i+1}">Ghé ngày ${DAYS[i].d}</a>`).join('')}<a href="${mapOf(p)}" data-p="${e.id}">Địa điểm</a><a href="${e.src}" target="_blank" rel="noopener">Nguồn</a></div></div></article>`}).join('');

$('#credits').innerHTML=Object.values(IMGS).flat().map(c=>`<li><a href="${c.page}" target="_blank" rel="noopener">${esc(c.title.replace(/\.(jpe?g|png)$/i,''))}</a> · ${esc(c.lic)}</li>`).join('');

/* ---------- Định tuyến ---------- */
const VIEWS=['lich-trinh','dia-diem','su-kien','luu-y'];
const ALIAS={'yeu-thich':'fav','chuyen-xa':'trip','chi-hang':'hang','cho-be':'kids','gioi-tre':'all','buoi-toi':'night'};
let view='lich-trinh';
function markTabs(){const k=view==='dia-diem'&&ef==='fav'?'yeu-thich':view;
  document.querySelectorAll('nav.tabs a').forEach(a=>{if(a.dataset.v===k)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current')})}
function route(ev){
  if(sheet.open)sheet.close();
  let h=location.hash.slice(1),day=null,re=false;
  if(ALIAS[h]){ef=FILT.some(f=>f[0]===ALIAS[h])?ALIAS[h]:'all';re=true;h='dia-diem'}
  else if(h==='dia-diem'&&ef==='fav'){ef='all';re=true}
  if(/^ngay-\d+$/.test(h)){day=h;h='lich-trinh'}
  view=VIEWS.includes(h)?h:'lich-trinh';
  VIEWS.forEach(k=>document.getElementById('v-'+k).classList.toggle('on',k===view));
  if(re)renderPlaces();else markTabs();
  const el=day&&document.getElementById(day);
  if(el)el.scrollIntoView();
  else if(ev){const hero=$('header.hero'),y=hero.offsetTop+hero.offsetHeight;if(scrollY>y)scrollTo(0,y)}
}
addEventListener('hashchange',route);
renderDays();renderPlaces();route();
