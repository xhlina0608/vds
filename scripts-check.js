
// Safe permission fallback for the first render, before the SSO layer loads.
window.canUndian = window.canUndian || function(){ return false; };
// Pengumuman penonton: data dibaca dari data admin yang sama di localStorage.
const AUDIENCE_STATE_KEY='undian_vihara_2026_audience_state_v1';
const audienceMode=new URLSearchParams(location.search).get('mode')==='audience';
if(audienceMode)document.body.classList.add('audience-mode');

const DEFAULT_PRIZES=[{"no":1,"group":1,"prize":"1 UNIT MOBIL HONDA BRIO"},{"no":2,"group":2,"prize":"1 UNIT MOBIL DAIHATSU AYLA"},{"no":3,"group":2,"prize":"1 UNIT HONDA SCOOPY"},{"no":4,"group":3,"prize":"1 UNIT HONDA GENEO"},{"no":5,"group":3,"prize":"1 UNIT HONDA BEAT"},{"no":6,"group":3,"prize":"1 UNIT HONDA BEAT"},{"no":7,"group":4,"prize":"1 UNIT TV 55\" LED"},{"no":8,"group":4,"prize":"1 UNIT ASUS VIVOBOOK"},{"no":9,"group":4,"prize":"1 UNIT ASUS VIVOBOOK"},{"no":10,"group":5,"prize":"1 UNIT ASUS VIVOBOOK"},{"no":11,"group":5,"prize":"1 UNIT VIVO SERI Y"},{"no":12,"group":5,"prize":"1 UNIT VIVO SERI Y"},{"no":13,"group":5,"prize":"1 UNIT VIVO SERI Y"},{"no":14,"group":6,"prize":"1 UNIT OPPO SERI A"},{"no":15,"group":6,"prize":"1 UNIT OPPO SERI A"},{"no":16,"group":6,"prize":"1 UNIT OPPO SERI A"},{"no":17,"group":6,"prize":"1 UNIT VIVO SERI Y"},{"no":18,"group":6,"prize":"1 UNIT VIVO SERI Y"},{"no":19,"group":7,"prize":"1 UNIT OPPO SERI A"},{"no":20,"group":7,"prize":"1 UNIT OPPO SERI A"},{"no":21,"group":7,"prize":"1 UNIT SMART WATCH"},{"no":22,"group":7,"prize":"1 UNIT SMART WATCH"},{"no":23,"group":7,"prize":"1 UNIT SMART WATCH"},{"no":24,"group":7,"prize":"1 UNIT SMART WATCH"},{"no":25,"group":7,"prize":"1 UNIT SMART WATCH"},{"no":26,"group":7,"prize":"1 UNIT SMART WATCH"},{"no":27,"group":7,"prize":"1 UNIT SMART WATCH"},{"no":28,"group":7,"prize":"1 UNIT SMART WATCH"},{"no":29,"group":8,"prize":"1 UNIT SMART WATCH"},{"no":30,"group":8,"prize":"1 UNIT SMART WATCH"},{"no":31,"group":8,"prize":"1 UNIT IONA TERMOS 5 LITER"},{"no":32,"group":8,"prize":"1 UNIT IONA TERMOS 5 LITER"},{"no":33,"group":8,"prize":"1 UNIT IONA TERMOS 5 LITER"},{"no":34,"group":8,"prize":"1 UNIT IONA TERMOS 5 LITER"},{"no":35,"group":9,"prize":"1 UNIT IONA TERMOS 5 LITER"},{"no":36,"group":9,"prize":"1 UNIT IONA TERMOS 5 LITER"},{"no":37,"group":9,"prize":"1 UNIT IONA TERMOS 5 LITER"},{"no":38,"group":9,"prize":"1 UNIT IONA TERMOS 5 LITER"},{"no":39,"group":9,"prize":"1 UNIT IONA TERMOS 5 LITER"},{"no":40,"group":9,"prize":"1 UNIT IONA TERMOS 5 LITER"},{"no":41,"group":10,"prize":"1 UNIT IONA TERMOS 5 LITER"},{"no":42,"group":10,"prize":"1 UNIT IONA TERMOS 5 LITER"},{"no":43,"group":10,"prize":"1 UNIT IONA TERMOS 5 LITER"},{"no":44,"group":10,"prize":"1 UNIT IONA TERMOS 5 LITER"},{"no":45,"group":10,"prize":"1 UNIT IONA TERMOS 5 LITER"},{"no":46,"group":10,"prize":"1 UNIT BLENDER"},{"no":47,"group":11,"prize":"1 UNIT BLENDER"},{"no":48,"group":11,"prize":"1 UNIT BLENDER"},{"no":49,"group":11,"prize":"1 UNIT BLENDER"},{"no":50,"group":11,"prize":"1 UNIT BLENDER"},{"no":51,"group":12,"prize":"1 UNIT BLENDER"},{"no":52,"group":12,"prize":"1 UNIT BLENDER"},{"no":53,"group":12,"prize":"1 UNIT BLENDER"},{"no":54,"group":12,"prize":"1 UNIT BLENDER"},{"no":55,"group":12,"prize":"1 UNIT BLENDER"},{"no":56,"group":12,"prize":"1 UNIT BLENDER"},{"no":57,"group":12,"prize":"1 UNIT BLENDER"},{"no":58,"group":12,"prize":"1 UNIT BLENDER"},{"no":59,"group":12,"prize":"1 UNIT BLENDER"},{"no":60,"group":12,"prize":"1 UNIT BLENDER"},{"no":61,"group":12,"prize":"1 UNIT BLENDER"},{"no":62,"group":12,"prize":"1 UNIT BLENDER"},{"no":63,"group":12,"prize":"1 UNIT BLENDER"},{"no":64,"group":12,"prize":"1 UNIT BLENDER"},{"no":65,"group":12,"prize":"1 UNIT BLENDER"},{"no":66,"group":13,"prize":"1 UNIT BLENDER"},{"no":67,"group":13,"prize":"1 UNIT BLENDER"},{"no":68,"group":13,"prize":"1 UNIT BLENDER"},{"no":69,"group":13,"prize":"1 UNIT BLENDER"},{"no":70,"group":13,"prize":"1 UNIT BLENDER"},{"no":71,"group":13,"prize":"1 UNIT MAGIC COM"},{"no":72,"group":13,"prize":"1 UNIT MAGIC COM"},{"no":73,"group":13,"prize":"1 UNIT MAGIC COM"},{"no":74,"group":13,"prize":"1 UNIT MAGIC COM"},{"no":75,"group":13,"prize":"1 UNIT MAGIC COM"},{"no":76,"group":13,"prize":"1 UNIT MAGIC COM"},{"no":77,"group":13,"prize":"1 UNIT MAGIC COM"},{"no":78,"group":13,"prize":"1 UNIT MAGIC COM"},{"no":79,"group":13,"prize":"1 UNIT MAGIC COM"},{"no":80,"group":13,"prize":"1 UNIT MAGIC COM"},{"no":81,"group":14,"prize":"1 UNIT MAGIC COM"},{"no":82,"group":14,"prize":"1 UNIT MAGIC COM"},{"no":83,"group":14,"prize":"1 UNIT MAGIC COM"},{"no":84,"group":14,"prize":"1 UNIT MAGIC COM"},{"no":85,"group":14,"prize":"1 UNIT MAGIC COM"},{"no":86,"group":14,"prize":"1 UNIT MAGIC COM"},{"no":87,"group":14,"prize":"1 UNIT MAGIC COM"},{"no":88,"group":14,"prize":"1 UNIT MAGIC COM"},{"no":89,"group":14,"prize":"1 UNIT MAGIC COM"},{"no":90,"group":14,"prize":"1 UNIT MAGIC COM"},{"no":91,"group":14,"prize":"1 UNIT MAGIC COM"},{"no":92,"group":14,"prize":"1 UNIT MAGIC COM"},{"no":93,"group":14,"prize":"1 UNIT MAGIC COM"},{"no":94,"group":14,"prize":"1 UNIT MAGIC COM"},{"no":95,"group":14,"prize":"1 UNIT MAGIC COM"},{"no":96,"group":14,"prize":"1 UNIT KIPAS ANGIN"},{"no":97,"group":14,"prize":"1 UNIT KIPAS ANGIN"},{"no":98,"group":14,"prize":"1 UNIT KIPAS ANGIN"},{"no":99,"group":14,"prize":"1 UNIT KIPAS ANGIN"},{"no":100,"group":14,"prize":"1 UNIT KIPAS ANGIN"},{"no":101,"group":15,"prize":"1 UNIT KIPAS ANGIN"},{"no":102,"group":15,"prize":"1 UNIT KIPAS ANGIN"},{"no":103,"group":15,"prize":"1 UNIT KIPAS ANGIN"},{"no":104,"group":15,"prize":"1 UNIT KIPAS ANGIN"},{"no":105,"group":15,"prize":"1 UNIT KIPAS ANGIN"},{"no":106,"group":15,"prize":"1 UNIT KIPAS ANGIN"},{"no":107,"group":15,"prize":"1 UNIT KIPAS ANGIN"},{"no":108,"group":15,"prize":"1 UNIT KIPAS ANGIN"},{"no":109,"group":15,"prize":"1 UNIT KIPAS ANGIN"},{"no":110,"group":15,"prize":"1 UNIT KIPAS ANGIN"},{"no":111,"group":15,"prize":"1 UNIT KIPAS ANGIN"},{"no":112,"group":15,"prize":"1 UNIT KIPAS ANGIN"},{"no":113,"group":15,"prize":"1 UNIT KIPAS ANGIN"},{"no":114,"group":15,"prize":"1 UNIT KIPAS ANGIN"},{"no":115,"group":15,"prize":"1 UNIT KIPAS ANGIN"},{"no":116,"group":15,"prize":"1 UNIT KIPAS ANGIN"},{"no":117,"group":15,"prize":"1 UNIT KIPAS ANGIN"},{"no":118,"group":15,"prize":"1 UNIT KIPAS ANGIN"},{"no":119,"group":15,"prize":"1 UNIT KIPAS ANGIN"},{"no":120,"group":15,"prize":"1 UNIT KIPAS ANGIN"}];
const PRIZE_KEY='undian_vihara_2026_prizes_v1';
const GROUP_KEY='undian_vihara_2026_groups_v1';
function defaultGroups(){return Array.from({length:15},(_,i)=>({id:i+1,name:'Kelompok '+(i+1)}));}
function loadGroups(){try{const saved=JSON.parse(localStorage.getItem(GROUP_KEY)||'null');if(!Array.isArray(saved)||!saved.length)return defaultGroups();const clean=saved.filter(x=>Number.isInteger(Number(x.id))&&Number(x.id)>0&&String(x.name||'').trim()).map(x=>({id:Number(x.id),name:String(x.name).trim()}));return clean.length?clean:defaultGroups();}catch(e){return defaultGroups();}}
let GROUPS=loadGroups();
function persistGroups(){localStorage.setItem(GROUP_KEY,JSON.stringify(GROUPS));}
function groupLabel(id){return GROUPS.find(g=>g.id===Number(id))?.name||('Kelompok '+id);}
function refreshGroupSelects(){const currentFilter=$('group').value,currentEdit=$('prizeGroupInput').value;$('group').innerHTML='<option value="">Semua kelompok</option>'+GROUPS.map(g=>`<option value="${g.id}">${esc(g.name)}</option>`).join('');$('prizeGroupInput').innerHTML=GROUPS.map(g=>`<option value="${g.id}">${esc(g.name)}</option>`).join('');if(GROUPS.some(g=>String(g.id)===currentFilter))$('group').value=currentFilter;if(GROUPS.some(g=>String(g.id)===currentEdit))$('prizeGroupInput').value=currentEdit;}
function loadPrizes(){try{const saved=JSON.parse(localStorage.getItem(PRIZE_KEY)||'null');if(!Array.isArray(saved))return DEFAULT_PRIZES.map(x=>({...x}));const byNo=new Map(saved.map(x=>[Number(x.no),x]));return DEFAULT_PRIZES.map(x=>({...x,...(byNo.get(x.no)||{})}));}catch(e){return DEFAULT_PRIZES.map(x=>({...x}));}}
let PRIZES=loadPrizes();
function persistPrizes(){localStorage.setItem(PRIZE_KEY,JSON.stringify(PRIZES));}
// PIN ini hanya pengunci tampilan di browser, bukan keamanan server. Ganti sebelum dipublikasikan.
const ADMIN_PIN='2026';
const STORE_KEY='undian_vihara_2026_winners_v1';
let winners=loadWinners(),isAdmin=false,editingNo=null;
function loadWinners(){try{return JSON.parse(localStorage.getItem(STORE_KEY)||'{}')}catch(e){return {}}}
function persist(){localStorage.setItem(STORE_KEY,JSON.stringify(winners));render()}
const $=id=>document.getElementById(id);
refreshGroupSelects();
function render(){
 let q=$('search').value.trim().toLowerCase(),g=$('group').value;
 let filtered=PRIZES.filter(x=>{
   const w=winners[x.no]||{};
   return (!g||String(x.group)===g)&&
     (!q||String(x.no).padStart(3,'0').includes(q)||(w.coupon||'').toLowerCase().includes(q)||
     x.prize.toLowerCase().includes(q)||(w.name||'').toLowerCase().includes(q)||(w.phone||'').toLowerCase().includes(q));
 });
 if(isAdmin)filtered.sort((a,b)=>b.no-a.no);
 $('tablebox').classList.toggle('admin-mode',isAdmin);
 $('tableHead').innerHTML=isAdmin
  ?'<tr><th>NO.</th><th>NAMA BARANG</th><th>KATEGORI</th><th>NO. KUPON</th><th>NAMA PEMENANG</th><th>NO. HP</th><th>STATUS / AKSI</th></tr>'
  :'<tr><th>NO.</th><th>NAMA BARANG</th><th>NOMOR KUPON</th><th>NAMA PEMENANG</th><th>NO. HP</th><th class="adminCol hidden">STATUS / AKSI</th></tr>';
 let rows='';
 filtered.forEach(x=>{
   const w=winners[x.no]||{};
   if(isAdmin){
     const categoryOptions=GROUPS.map(g=>`<option value="${g.id}" ${Number(x.group)===g.id?'selected':''}>${esc(g.name)}</option>`).join('');
     const canPrize=canUndian('undianEditPrize'),canGroup=canUndian('undianManageGroups'),canWinner=canUndian('undianEditWinner');
     const canSave=canPrize||canGroup||canWinner,canPublish=canUndian('undianPublish');
     const actions=`<td data-label="AKSI"><div class="admin-row-actions">${canSave?`<button class="btn admin-save-row" onclick="saveAdminRow(${x.no})">Simpan</button>`:''}${canPublish?`<button class="btn gold" onclick="saveAndShowAudience(${x.no})">Tampilkan kelompok ke layar</button>`:''}${canUndian('undianDeleteWinner')&&(w.name||w.coupon||w.phone)?`<button class="btn danger" onclick="deleteUndianWinner(${x.no})">Hapus pemenang</button>`:''}</div></td>`;
     rows+=`<tr data-admin-row="${x.no}"><td data-label="NO."><span class="num">${String(x.no).padStart(3,'0')}</span></td><td data-label="NAMA BARANG"><input class="admin-cell prize-input" data-field="prize" value="${esc(x.prize)}" ${canPrize?'':'disabled'} aria-label="Nama barang nomor ${x.no}"></td><td data-label="KATEGORI"><select class="admin-cell category-input" data-field="group" ${canGroup?'':'disabled'} aria-label="Kategori nomor ${x.no}">${categoryOptions}</select></td><td data-label="NO. KUPON"><input class="admin-cell number-input" data-field="coupon" value="${esc(w.coupon||'')}" ${canWinner?'':'disabled'} inputmode="numeric" placeholder="Kupon"></td><td data-label="NAMA PEMENANG"><input class="admin-cell winner-input" data-field="name" value="${esc(w.name||'')}" ${canWinner?'':'disabled'} placeholder="Nama pemenang"></td><td data-label="NO. HP"><input class="admin-cell number-input" data-field="phone" value="${esc(w.phone||'')}" ${canWinner?'':'disabled'} inputmode="numeric" placeholder="Nomor HP"></td>${actions}</tr>`;
   }else{
     rows+=`<tr><td data-label="NO."><span class="num">${String(x.no).padStart(3,'0')}</span></td><td data-label="NAMA BARANG">${esc(x.prize)}</td><td data-label="NO. KUPON">${w.coupon?`<span class="num">${esc(w.coupon)}</span>`:'<span class="empty">Belum diisi</span>'}</td><td data-label="NAMA PEMENANG">${w.name?`<span class="winner">${esc(w.name.toLocaleUpperCase('id-ID'))}</span>`:'<span class="empty">Belum diumumkan</span>'}</td><td data-label="NO. HP">${w.phone?`<span>${esc(maskPhone(w.phone))}</span>`:'<span class="empty">—</span>'}</td></tr>`;
   }
 });
 $('tbody').innerHTML=rows;
 $('status').textContent=`Menampilkan ${filtered.length} dari ${PRIZES.length} data`;
 $('winnerCount').textContent=Object.values(winners).filter(w=>w&&w.name&&w.name.trim()).length;
 $('groupCount').textContent=GROUPS.length;
 $('viewLabel').textContent=isAdmin?'Panel Admin Undian 2026 · Edit langsung dalam tabel':'Informasi hasil undian';
 document.querySelectorAll('.adminCol').forEach(e=>e.classList.toggle('hidden',!isAdmin));
 $('adminNotice').classList.toggle('hidden',!isAdmin);$('backupTools').classList.toggle('hidden',!isAdmin);
 $('categoryManageBar').classList.toggle('active',canUndian('undianManageGroups'));
 $('exportBtn').classList.toggle('hidden',!canUndian('undianBackupExport'));
 document.querySelector('label[for="importFile"]')?.classList.toggle('hidden',!canUndian('undianBackupRestore'));
 $('printBtn').classList.toggle('hidden',!canUndian('undianPrint'));
 $('standbyAudienceBtn').classList.toggle('hidden',!canUndian('undianStandby'));
 $('openAudienceBtn').classList.toggle('hidden',!canUndian('undianView'));
 $('publishGroupBtn')?.classList.toggle('hidden',!(isAdmin&&canUndian('undianPublish')&&Boolean($('group').value)));
 $('adminBtn').classList.add('hidden');$('logoutBtn').classList.toggle('hidden',true);
}

function readAdminRow(no){
 const row=document.querySelector(`[data-admin-row="${no}"]`);if(!row)return null;
 const get=f=>row.querySelector(`[data-field="${f}"]`)?.value?.trim()||'';
 return {prize:get('prize').toLocaleUpperCase('id-ID'),group:Number(get('group')),coupon:get('coupon').replace(/\D/g,''),name:get('name').toLocaleUpperCase('id-ID'),phone:get('phone').replace(/\D/g,'')};
}
function validateAdminData(d,no){
 if(!d.prize)return `Nama barang nomor ${no} wajib diisi.`;
 if(!Number.isInteger(d.group)||!GROUPS.some(g=>g.id===d.group))return `Kategori nomor ${no} tidak valid.`;
 if(d.coupon&&!/^\d+$/.test(d.coupon))return `Nomor kupon nomor ${no} hanya boleh angka.`;
 if(d.phone&&!/^\d+$/.test(d.phone))return `Nomor HP nomor ${no} hanya boleh angka.`;
 return '';
}
window.saveAdminRow=no=>{
 const d=readAdminRow(no);if(!d)return;
 const err=validateAdminData(d,no);if(err){alert(err);return;}
 const prize=PRIZES.find(x=>x.no===no);prize.prize=d.prize;prize.group=d.group;persistPrizes();
 if(d.coupon||d.name||d.phone)winners[no]={coupon:d.coupon,name:d.name,phone:d.phone};else delete winners[no];
 localStorage.setItem(STORE_KEY,JSON.stringify(winners));render();
};
window.saveAndShowAudience=no=>{
 const d=readAdminRow(no);if(!d)return;
 const err=validateAdminData(d,no);if(err){alert(err);return;}
 const prize=PRIZES.find(x=>x.no===no);if(!prize)return;
 const winnersBefore={...winners};
 prize.prize=d.prize;prize.group=d.group;persistPrizes();
 if(d.coupon||d.name||d.phone)winners[no]={coupon:d.coupon,name:d.name,phone:d.phone};else delete winners[no];
 localStorage.setItem(STORE_KEY,JSON.stringify(winners));render();
 const prizeKey=String(prize.prize||'').trim();
 const matching=PRIZES.filter(p=>String(p.prize||'').trim()===prizeKey).length;
 const current=PRIZES.filter(p=>String(p.prize||'').trim()===prizeKey).sort((a,b)=>a.no-b.no).map(p=>({no:p.no,...(winners[p.no]||{})})).filter(x=>String(x.name||'').trim());
 const priorState=getAudienceState();
 const priorByPrize=priorState.publishedWinnersByPrize||{};
 const previous=priorByPrize[prizeKey]||(String(priorState.prize||'').trim()===prizeKey?Object.fromEntries(PRIZES.filter(p=>String(p.prize||'').trim()===prizeKey).map(p=>[String(p.no),winnersBefore[p.no]]).filter(([,w])=>w&&String(w.name||'').trim()).map(([k,w])=>[k,{name:String(w.name||''),coupon:String(w.coupon||'')}])):{});
 const revealNos=current.filter(x=>!previous[String(x.no)]||previous[String(x.no)].name!==String(x.name||'')||previous[String(x.no)].coupon!==String(x.coupon||'')).map(x=>x.no);
 const published={};current.forEach(x=>{published[String(x.no)]={name:String(x.name||''),coupon:String(x.coupon||'')}});
 const publishedWinnersByPrize={...priorByPrize,[prizeKey]:published};
 const count=current.length;
 const page=count?Math.min(Math.floor((count-1)/10),Math.max(0,Math.ceil(matching/10)-1)):0;
 setAudienceState({prize:prize.prize,page,mode:'results',revealNos,publishedWinnersByPrize});
 const url=new URL(location.href);url.searchParams.set('mode','audience');
 window.open(url.toString(),'undianAudienceScreen');
};
window.openAudienceStandby=()=>{
 setAudienceState({mode:'standby'});
 const url=new URL(location.href);url.searchParams.set('mode','audience');
 const win=window.open(url.toString(),'undianAudienceScreen');
 if(!win)alert('Safari memblokir jendela layar penonton. Izinkan pop-up untuk file ini, lalu coba lagi.');
};
window.openAudienceScreen=()=>{
 // Hanya fokuskan jendela yang sudah ada; jangan reload agar state hasil tidak berubah.
 const url=new URL(location.href);url.searchParams.set('mode','audience');
 let win=window.open('','undianAudienceScreen');
 if(!win){alert('Safari memblokir jendela layar penonton. Izinkan pop-up untuk file ini, lalu coba lagi.');return;}
 try{
   if(!win.location.href || win.location.href==='about:blank'){
     win.location.replace(url.toString());
   }else{
     win.focus();
   }
 }catch(e){
   win.focus();
 }
};
function maskPhone(value){let d=String(value??'').replace(/\D/g,'');if(!d)return '';if(d.length<=8)return 'xxxx';return d.slice(0,4)+'-xxxx-'+d.slice(8)}
function digitsOnly(input){input.value=input.value.replace(/\D/g,'')}
function esc(s){return String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}
document.addEventListener('change',e=>{if(e.target.matches('.admin-cell'))e.target.closest('tr')?.classList.add('admin-dirty')});
document.addEventListener('input',e=>{if(e.target.matches('.admin-cell')){e.target.closest('tr')?.classList.add('admin-dirty');if(e.target.dataset.field==='name'||e.target.dataset.field==='prize'){const a=e.target.selectionStart;e.target.value=e.target.value.toLocaleUpperCase('id-ID');try{e.target.setSelectionRange(a,a)}catch(_){}}if(e.target.dataset.field==='coupon'||e.target.dataset.field==='phone')e.target.value=e.target.value.replace(/\D/g,'');}});
$('search').addEventListener('input',render);$('group').addEventListener('change',render);$('reset').onclick=()=>{$('search').value='';$('group').value='';render()};
// Admin Undian tidak memiliki login/PIN terpisah. Hak admin berasal dari sesi VDS SSO.
$('adminBtn').classList.add('hidden');$('adminBtn').onclick=e=>{e?.preventDefault?.();};
$('logoutBtn').onclick=()=>{alert('Keluar dari Undian dengan tombol Logout di website VDS.');};
window.editWinner=no=>{editingNo=no;let w=winners[no]||{};let p=PRIZES.find(x=>x.no===no);$('editTitle').textContent='Nomor undian '+String(no).padStart(3,'0');$('editPrize').textContent='Edit nama barang, kategori, dan data pemenang';$('prizeNameInput').value=p.prize;$('prizeGroupInput').value=String(p.group);$('couponInput').value=w.coupon||'';$('winnerInput').value=w.name||'';$('phoneInput').value=w.phone||'';$('editModal').classList.remove('hidden')};$('cancelEdit').onclick=()=>$('editModal').classList.add('hidden');$('couponInput').addEventListener('input',()=>digitsOnly($('couponInput')));$('phoneInput').addEventListener('input',()=>digitsOnly($('phoneInput')));$('winnerInput').addEventListener('input',()=>{let el=$('winnerInput'),start=el.selectionStart;el.value=el.value.toLocaleUpperCase('id-ID');try{el.setSelectionRange(start,start)}catch(e){}});$('saveWinner').onclick=()=>{let coupon=$('couponInput').value.trim(),name=$('winnerInput').value.trim().toLocaleUpperCase('id-ID'),phone=$('phoneInput').value.trim();if(!coupon||!/^[0-9]+$/.test(coupon)){alert('Nomor kupon wajib diisi dengan angka saja.');return}if(!name){alert('Nama pemenang harus diisi.');return}if(phone&&!/^[0-9]+$/.test(phone)){alert('Nomor HP hanya boleh berisi angka.');return}const prizeName=$('prizeNameInput').value.trim(),prizeGroup=Number($('prizeGroupInput').value);if(!prizeName){alert('Nama barang wajib diisi.');return}if(!Number.isInteger(prizeGroup)||!GROUPS.some(g=>g.id===prizeGroup)){alert('Pilih kategori hadiah yang valid.');return}const prize=PRIZES.find(x=>x.no===editingNo);prize.prize=prizeName.toLocaleUpperCase('id-ID');prize.group=prizeGroup;persistPrizes();winners[editingNo]={coupon,name,phone};$('editModal').classList.add('hidden');persist()};$('clearWinner').onclick=()=>{if(confirm('Kosongkan data pemenang nomor ini?')){delete winners[editingNo];$('editModal').classList.add('hidden');persist()}};
$('exportBtn').onclick=()=>{if(!canUndian('undianBackupExport')){alert('Akses backup belum diberikan.');return;}let blob=new Blob([JSON.stringify({version:3,year:2026,winners,prizes:PRIZES,groups:GROUPS},null,2)],{type:'application/json'}),a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download='backup-pemenang-undian-2026.json';a.click();URL.revokeObjectURL(a.href)};
$('importFile').onchange=async e=>{if(!canUndian('undianBackupRestore')){alert('Akses pemulihan backup belum diberikan.');e.target.value='';return;}let f=e.target.files[0];if(!f)return;try{let d=JSON.parse(await f.text());if(!d.winners||typeof d.winners!=='object'||!Array.isArray(d.prizes)||!Array.isArray(d.groups))throw Error('Format backup tidak lengkap.');if(confirm('Pulihkan backup ke Supabase? Data hadiah, kelompok, dan pemenang saat ini akan diganti.')){await request(api('rpc/undian_restore_backup'),{method:'POST',body:JSON.stringify({p_groups:d.groups,p_prizes:d.prizes,p_winners:Object.entries(d.winners).map(([no,w])=>({prize_no:Number(no),coupon:String(w?.coupon||''),winner_name:String(w?.name||''),phone:String(w?.phone||'')}))})});noticeVDS('Backup berhasil dipulihkan ke Supabase. Memuat ulang data…',0);await loadCloud();noticeVDS('Backup berhasil dipulihkan ke Supabase.');}}catch(err){alert('Gagal memulihkan backup: '+(err.message||'File backup tidak valid.'));}e.target.value=''};

function renderCategoryManager(){
 $('categoryCountLabel').textContent=GROUPS.length+' kategori tersedia';
 $('categoryList').innerHTML=GROUPS.slice().sort((a,b)=>a.id-b.id).map(g=>`<div class="category-chip"><input class="field category-name-edit" data-group-id="${g.id}" value="${esc(g.name)}" maxlength="60" aria-label="Nama kelompok ID ${g.id}"><button class="btn category-save-btn" type="button" data-save-group="${g.id}">Simpan</button><span class="small">ID ${g.id}</span></div>`).join('');
 $('categoryList').querySelectorAll('[data-save-group]').forEach(btn=>btn.onclick=()=>{
  if(!canUndian('undianManageGroups'))return;
  const id=Number(btn.dataset.saveGroup),input=$('categoryList').querySelector(`[data-group-id="${id}"]`);
  const name=input?.value.trim();
  if(!name){alert('Nama kelompok tidak boleh kosong.');input?.focus();return;}
  if(GROUPS.some(g=>g.id!==id&&g.name.toLocaleLowerCase('id-ID')===name.toLocaleLowerCase('id-ID'))){alert('Nama kelompok tersebut sudah digunakan.');input.focus();return;}
  const group=GROUPS.find(g=>g.id===id);if(!group)return;
  group.name=name;persistGroups();refreshGroupSelects();renderCategoryManager();render();
  $('categoryCountLabel').textContent='Nama kelompok berhasil diperbarui.';
 });
}
$('manageCategoriesBtn').onclick=()=>{if(!canUndian('undianManageGroups'))return;renderCategoryManager();$('categoryModal').classList.remove('hidden');$('newCategoryName').focus()};
$('closeCategoryModal').onclick=()=>$('categoryModal').classList.add('hidden');
$('addCategoryBtn').onclick=()=>{
 if(!canUndian('undianManageGroups'))return;
 const name=$('newCategoryName').value.trim();
 if(!name){alert('Masukkan nama kategori terlebih dahulu.');$('newCategoryName').focus();return;}
 if(GROUPS.some(g=>g.name.toLocaleLowerCase('id-ID')===name.toLocaleLowerCase('id-ID'))){alert('Nama kategori tersebut sudah ada.');return;}
 const id=GROUPS.reduce((m,g)=>Math.max(m,g.id),0)+1;
 GROUPS.push({id,name});persistGroups();refreshGroupSelects();renderCategoryManager();render();$('newCategoryName').value='';
 $('categoryCountLabel').textContent='Kelompok “'+name+'” berhasil ditambahkan.';
};
$('newCategoryName').addEventListener('keydown',e=>{if(e.key==='Enter')$('addCategoryBtn').click()});
$('printBtn').onclick=()=>{if(!canUndian('undianPrint')){alert('Akses cetak PDF belum diberikan.');return;}buildPrint();window.print()};
function buildPrint(){
 const root=$('printRoot');
 const phoneForPrint=v=>{const d=String(v||'').replace(/\D/g,'');if(!d)return '';if(d.length<=8)return d;return d.slice(0,4)+'-XXXX-'+d.slice(8)};
 const all=PRIZES.slice().sort((a,b)=>a.no-b.no);
 const pages=[];
 for(let i=0;i<all.length;i+=40){
  const chunk=all.slice(i,i+40);
  const rows=chunk.map(x=>{const w=winners[x.no]||{};return `<tr><td>${String(x.no).padStart(3,'0')}</td><td>${esc(x.prize)}</td><td>${esc(w.coupon||'')}</td><td>${esc((w.name||'').toLocaleUpperCase('id-ID'))}</td><td>${esc(phoneForPrint(w.phone))}</td></tr>`}).join('');
  pages.push(`<section class="print-page"><header class="print-heading"><h1>HASIL UNDIAN SUMBANGAN BERHADIAH</h1><div>VIHARA DHARMA SHANTI · TANJUNG BATU KUNDUR · TAHUN 2026</div></header><div class="print-table-wrap"><table class="print-table"><colgroup><col class="no"><col class="prize"><col class="coupon"><col class="winner"><col class="phone"></colgroup><thead><tr><th>NO.</th><th>NAMA BARANG</th><th>NO. KUPON</th><th>NAMA PEMENANG</th><th>NO. HP</th></tr></thead><tbody>${rows}</tbody></table></div></section>`);
 }
 root.innerHTML=pages.join('');
}
window.addEventListener('beforeprint',buildPrint);
render();

function prizeNames(){return [...new Set(PRIZES.map(p=>String(p.prize||'').trim()).filter(Boolean))].sort((a,b)=>a.localeCompare(b,'id-ID'));}
function refreshAudiencePrizeOptions(){}
function getAudienceState(){try{return JSON.parse(localStorage.getItem(AUDIENCE_STATE_KEY)||'null')||{prize:'',page:0}}catch(e){return {prize:'',page:0}}}
function setAudienceState(patch){const old=getAudienceState();const next={...old,...patch,updatedAt:Date.now()};localStorage.setItem(AUDIENCE_STATE_KEY,JSON.stringify(next));renderAudience();}
function winnersForPrize(prize){return PRIZES.filter(p=>String(p.prize||'').trim()===String(prize||'').trim()).sort((a,b)=>a.no-b.no).map(p=>({no:p.no,prize:p.prize,...(winners[p.no]||{})})).filter(x=>String(x.name||'').trim());}
function renderAudience(){
 if(!audienceMode)return;
 const state=getAudienceState();
 const canvas=document.querySelector('.audience-canvas');
 if(!state.mode || state.mode==='blank'){
   canvas.classList.remove('audience-standby','audience-results','single-mode','single-winner','group-mode');
   $('audiencePrizeTitle').innerHTML='';
   $('audienceEntries').innerHTML='';
   $('audienceStatus').textContent='';
   return;
 }
 if(state.mode==='standby'){
   canvas.classList.add('audience-standby');
   canvas.classList.remove('audience-results');
   $('audiencePrizeTitle').innerHTML='';
   $('audienceEntries').innerHTML='';
   $('audienceStatus').textContent='';
   canvas.classList.remove('single-mode','single-winner','group-mode');
   return;
 }
 if(state.mode!=='results'){
   canvas.classList.remove('audience-standby','audience-results','single-mode','single-winner','group-mode');
   $('audiencePrizeTitle').innerHTML='';
   $('audienceEntries').innerHTML='';
   $('audienceStatus').textContent='';
   return;
 }
 canvas.classList.remove('audience-standby');

 canvas.classList.add('audience-results');
 canvas.classList.remove('single-mode','single-winner','group-mode');
 if(Array.isArray(state.items)){
   canvas.classList.add('group-mode');
   const groupTitle=state.groupName||('Kelompok '+(state.groupId||''));
   const cards=state.items;
   const makeGroupCard=item=>{
     const slots=Array.isArray(item.slots)?item.slots:[];
     let rows='';
     slots.forEach(w=>{
       const isNew=(state.revealNos||[]).includes(Number(w.no));
       rows+=`<div class="audience-group-row"><span class="audience-group-name ${isNew?'is-new-reveal':''}">${esc(w.name||'')}</span><span class="audience-group-coupon ${isNew?'is-new-reveal':''}">${esc(w.coupon||'')}</span></div>`;
     });
     if(!slots.length) rows='<div class="audience-group-row"><span class="audience-group-name"></span><span class="audience-group-coupon"></span></div>';
     return `<section class="audience-group-card"><div class="audience-group-prize">${esc(item.label||'NAMA HADIAH')}</div><div class="audience-group-table" style="--slot-count:${Math.max(1,slots.length)}"><div class="audience-group-head"><span>Nama Pemenang</span><span>Nomor Kupon</span></div>${rows}</div></section>`;
   };
   $('audiencePrizeTitle').innerHTML='';
   // Group announcement: ONE table, ONE header, and one data row per prize entry.
   // Show at most 10 rows. As the 11th/21st winner is entered and published,
   // the audience automatically advances to rows 11–20 / 21–30.
   const groupRows=cards.map(item=>{
     const slot=(Array.isArray(item.slots)?item.slots:[])[0]||{};
     return {...slot,label:item.label||''};
   });
   const filledIndexes=groupRows.map((w,i)=>String(w.name||'').trim()?i:-1).filter(i=>i>=0);
   const highestFilledIndex=filledIndexes.length?Math.max(...filledIndexes):-1;
   const page=highestFilledIndex<0?0:Math.floor(highestFilledIndex/10);
   const from=page*10;
   const visibleRows=groupRows.slice(from,from+10);
   const rowMarkup=visibleRows.map(w=>{
     const isNew=(state.revealNos||[]).includes(Number(w.no));
     return `<div class="audience-group-data-row"><span class="audience-group-data-name ${isNew?'is-new-reveal':''}">${esc(w.name||'')}</span><span class="audience-group-data-coupon ${isNew?'is-new-reveal':''}">${esc(w.coupon||'')}</span></div>`;
   }).join('');
   const board=`<div class="audience-group-rows-board" style="--group-row-count:${Math.max(1,visibleRows.length)}"><div class="audience-group-rows-head"><span>Nama Pemenang</span><span>Nomor Kupon</span></div><div class="audience-group-data-rows">${rowMarkup||'<div class="audience-group-data-row"><span></span><span></span></div>'}</div></div>`;
   $('audienceEntries').innerHTML=`<div class="audience-group-heading">${esc(groupTitle)}</div>${board}`;
   const totalSlots=groupRows.length;
   const filled=filledIndexes.length;
   const to=Math.min(from+10,totalSlots);
   $('audienceStatus').textContent=`Pemenang ${from+1}–${to} · Terisi ${filled} dari ${totalSlots}`;
   return;
 }
 canvas.classList.remove('group-mode');
 const prize=state.prize||'',all=winnersForPrize(prize);
 const totalSlots=PRIZES.filter(p=>String(p.prize||'').trim()===String(prize||'').trim()).length;
 const pages=Math.max(1,Math.ceil(totalSlots/10));
 const page=Math.max(0,Math.min(Number(state.page)||0,pages-1));
 if(page!==(Number(state.page)||0))localStorage.setItem(AUDIENCE_STATE_KEY,JSON.stringify({...state,page}));
 $('audiencePrizeTitle').innerHTML='';
 const visibleSlots=Math.min(10,Math.max(1,totalSlots-page*10));
 const singleMode=totalSlots>0&&visibleSlots<=5;
 canvas.classList.toggle('single-mode',singleMode);
 canvas.classList.toggle('single-winner',singleMode&&totalSlots===1);
 const chunk=all.slice(page*10,page*10+10);
 const makeTable=(items,startIndex,showNumbers,slotCount,columnClass='')=>{
   let rows='';
   for(let i=0;i<slotCount;i++){
     const w=items[i]||{};
     const isNew=(state.revealNos||[]).includes(w.no);
     rows+=`<div class="audience-row"><span class="aud-num">${showNumbers?startIndex+i+1:''}</span><span class="aud-name ${isNew?'is-new-reveal':''}" style="--row-delay:${(0.10+i*0.075).toFixed(3)}s">${esc(w.name||'')}</span><span class="aud-coupon ${isNew?'is-new-reveal':''}" style="--row-delay:${(0.10+i*0.075).toFixed(3)}s">${esc(w.coupon||'')}</span></div>`;
   }
   return `<div class="audience-table ${columnClass}" style="--winner-count:${slotCount}"><div class="audience-table-head"><span class="aud-head-num">${showNumbers?'No.':''}</span><span>Nama Pemenang</span><span>Nomor Kupon</span></div>${rows}</div>`;
 };
 let markup='';
 const prizeHeading=`<div class="audience-prize-banner">${esc(prize||'NAMA HADIAH')}</div>`;
 if(singleMode){
   markup=prizeHeading+`<div class="audience-tables single-tables">${makeTable(chunk,0,false,visibleSlots,'audience-single-animated')}</div>`;
 }else{
   const leftSlots=Math.min(5,visibleSlots);
   const rightSlots=Math.max(0,visibleSlots-5);
   markup=prizeHeading+`<div class="audience-tables">${makeTable(chunk.slice(0,5),page*10,true,leftSlots,'audience-column-one')}${rightSlots?makeTable(chunk.slice(5,10),page*10+5,true,rightSlots,'audience-column-two'):''}</div>`;
 }
 $('audienceEntries').innerHTML=markup;
 const from=page*10+1,to=Math.min((page+1)*10,totalSlots);
 $('audienceStatus').textContent=totalSlots?`Pemenang ${from}–${to} · Terisi ${all.length} dari ${totalSlots}`:'Belum ada data hadiah untuk ditampilkan';
}
window.addEventListener('storage',e=>{
 if(audienceMode){
  // Layar penonton hanya mengikuti snapshot publikasi, bukan data admin lokal.
  if(e.key===AUDIENCE_STATE_KEY){
   const state=getAudienceState();
   if(Array.isArray(state.prizes)){
    const byNo=new Map(state.prizes.map(x=>[Number(x.no),x]));
    PRIZES=DEFAULT_PRIZES.map(x=>({...x,...(byNo.get(Number(x.no))||{})}));
   }
   winners=state.winners&&typeof state.winners==='object'?state.winners:{};
   renderAudience();
  }
  return;
 }
 if([STORE_KEY,PRIZE_KEY,GROUP_KEY,AUDIENCE_STATE_KEY].includes(e.key)){
  winners=loadWinners();PRIZES=loadPrizes();GROUPS=loadGroups();
  renderAudience();render();
 }
});
if(audienceMode){renderAudience();document.title='Pengumuman Pemenang | Vihara Dharma Shanti';}




(()=>{
'use strict';
const UNDIAN_SYNC_FIX_VERSION='2026-11-30-audience-isolation-v2';
const SB_URL='https://gmpedvbzmgrpwsgsyszj.supabase.co';
const SB_KEY='sb_publishable_KGUwbiUBXU69OPMWn2Irgw_RnEc9Lqp';
const audienceModeNow=new URLSearchParams(location.search).get('mode')==='audience';
let token=localStorage.getItem('vds_access_token')||sessionStorage.getItem('vds_access_token')||'';
let userId='',role='',undianPermissions={},cloudReady=false,cloudBusy=false,cloudClient=null;
function canUndian(key){return role==='admin'||undianPermissions[key]===true;}
// The original page renderer lives outside this IIFE; expose the authenticated checker globally.
window.canUndian = canUndian;
function canEditUndian(){return ['undianEditPrize','undianManageGroups','undianEditWinner'].some(canUndian);}
function canUseUndianPanel(){return ['undianEditPrize','undianManageGroups','undianEditWinner','undianDeleteWinner','undianPublish','undianStandby','undianPrint','undianBackupExport','undianBackupRestore'].some(canUndian);}
// Snapshot data already present in this browser BEFORE reading Supabase.
// This prevents an empty cloud response from erasing older local entries.
const cloneData=value=>JSON.parse(JSON.stringify(value));
const localUndianSnapshot={
 groups:cloneData(GROUPS||[]),
 prizes:cloneData(PRIZES||[]),
 winners:cloneData(winners||{})
};
const api=(table,query='')=>SB_URL+'/rest/v1/'+table+(query?'?'+query:'');

let noticeVDSTimer=null;
function noticeVDS(message, duration=4200){
 let el=document.getElementById('vdsCloudNotice');
 if(!el){el=document.createElement('div');el.id='vdsCloudNotice';el.style.cssText='position:fixed;z-index:100001;left:50%;top:14px;transform:translateX(-50%);width:min(680px,calc(100% - 24px));padding:12px 16px;border-radius:12px;background:#fff7ed;color:#7c2d12;border:1px solid #fed7aa;box-shadow:0 8px 28px #0002;font:600 13px/1.45 system-ui';document.body.appendChild(el)}
 if(noticeVDSTimer)clearTimeout(noticeVDSTimer);
 el.textContent=message;el.hidden=false;
 if(duration>0)noticeVDSTimer=setTimeout(()=>{el.hidden=true;noticeVDSTimer=null;},duration);
}
function clearNoticeVDS(){if(noticeVDSTimer){clearTimeout(noticeVDSTimer);noticeVDSTimer=null;}const el=document.getElementById('vdsCloudNotice');if(el)el.hidden=true;}
function showGate(message){
 document.body.classList.add('vds-sso-locked');
 let gate=document.getElementById('vdsSsoGate');
 if(!gate){gate=document.createElement('section');gate.id='vdsSsoGate';gate.innerHTML='<div class="vds-sso-card"><div class="vds-sso-mark">✦</div><h2>Akses Admin Undian</h2><p id="vdsSsoMessage"></p><a href="../" class="vds-sso-link">Kembali ke VDS</a></div>';document.body.appendChild(gate);}
 gate.querySelector('#vdsSsoMessage').textContent=message;
}
function unlockAdmin(){
 document.body.classList.remove('vds-sso-locked');
 document.getElementById('vdsSsoGate')?.remove();
 $('adminBtn')?.classList.add('hidden');
 $('logoutBtn')?.classList.add('hidden');
}

async function refreshTokenIfNeeded(){
 token=localStorage.getItem('vds_access_token')||sessionStorage.getItem('vds_access_token')||token||'';
 if(!token)throw new Error('Sesi VDS tidak ditemukan. Silakan login di VDS, lalu pilih UNDIAN 2026.');
 const exp=Number(localStorage.getItem('vds_token_expires_at')||0);
 if(!exp||Date.now()<exp-90000)return;
 const refresh=localStorage.getItem('vds_refresh_token')||'';
 if(!refresh)throw new Error('Sesi VDS sudah berakhir. Kembali ke VDS dan login ulang.');
 const r=await fetch(SB_URL+'/auth/v1/token?grant_type=refresh_token',{method:'POST',headers:{'apikey':SB_KEY,'Content-Type':'application/json'},body:JSON.stringify({refresh_token:refresh})});
 const d=await r.json().catch(()=>({}));
 if(!r.ok||!d.access_token)throw new Error('Sesi VDS sudah berakhir. Kembali ke VDS dan login ulang.');
 token=d.access_token;
 localStorage.setItem('vds_access_token',token);sessionStorage.setItem('vds_access_token',token);
 if(d.refresh_token)localStorage.setItem('vds_refresh_token',d.refresh_token);
 const expiresAt=Number(d.expires_at||0)*1000||Date.now()+Number(d.expires_in||3600)*1000;
 localStorage.setItem('vds_token_expires_at',String(expiresAt));
 if(cloudClient){try{await cloudClient.realtime.setAuth(token)}catch(_){}}
}
async function request(url,opts={}){
 if(!audienceModeNow)await refreshTokenIfNeeded();
 const headers={'apikey':SB_KEY,'Content-Type':'application/json',...(opts.headers||{})};
 if(!audienceModeNow&&token)headers.Authorization='Bearer '+token;
 const r=await fetch(url,{...opts,headers});
 const body=await r.text();let data=null;try{data=body?JSON.parse(body):null}catch(_){data=body}
 if(!r.ok)throw new Error(data?.message||data?.hint||data?.details||data?.error_description||('Supabase HTTP '+r.status));
 return data;
}
async function authenticateVDS(){
 await refreshTokenIfNeeded();
 const auth=await request(SB_URL+'/auth/v1/user');
 if(!auth?.id)throw new Error('Sesi VDS tidak valid. Kembali ke VDS dan login ulang.');
 userId=auth.id;
 const active=await request(api('rpc/undian_is_active_user'),{method:'POST',body:'{}'});
 if(active!==true)throw new Error('Akun VDS ini belum aktif atau belum memiliki role admin/user untuk Undian. Hubungi Admin VDS.');
 const admin=await request(api('rpc/undian_is_admin'),{method:'POST',body:'{}'});
 role=admin===true?'admin':'user';
 undianPermissions=await request(api('rpc/undian_get_permissions'),{method:'POST',body:'{}'}).catch(()=>({}));
 if(role!=='admin'&&undianPermissions.undianView!==true)throw new Error('Akses untuk melihat daftar Undian belum diberikan. Hubungi Admin VDS.');
 // Admin has full access. User controls are shown only for granted permissions.
 isAdmin=role==='admin'||canUseUndianPanel();
 unlockAdmin();
}

const localPersistGroups=persistGroups;
persistGroups=function(){
 localPersistGroups();
 if(cloudReady&&!audienceModeNow){request(api('undian_prize_groups','on_conflict=id'),{method:'POST',headers:{Prefer:'resolution=merge-duplicates,return=minimal'},body:JSON.stringify(GROUPS.map(g=>({id:g.id,name:g.name})))}).catch(e=>noticeVDS('Gagal menyimpan kategori: '+e.message));}
};

async function loadCloud(){
 if(cloudBusy)return;cloudBusy=true;
 try{
  if(!audienceModeNow)await authenticateVDS();
  if(audienceModeNow){
   // Penonton hanya membaca snapshot publikasi, tanpa akses data administrasi.
   const pub=await request(api('undian_audience_publication','select=payload&id=eq.1&limit=1'),{headers:{Authorization:'Bearer '+SB_KEY}});
   applyPublication(pub?.[0]?.payload||{mode:'standby'});
  }else{
   const [cloudGroups,cloudPrizes,cloudWinners,pub]=await Promise.all([
    request(api('undian_prize_groups','select=id,name&order=id.asc')),
    request(api('undian_prizes','select=no,group_id,prize&order=no.asc')),
    request(api('undian_winners','select=prize_no,coupon,winner_name,phone&order=prize_no.asc')),
    request(api('undian_audience_publication','select=payload&id=eq.1&limit=1'))
   ]);

   // Supabase is the single source of truth after VDS cloud initialization.
   // Do NOT merge stale local winner/prize snapshots back into the cloud:
   // doing so resurrected rows that an admin had deliberately deleted.
   const cloudGroupRows=Array.isArray(cloudGroups)?cloudGroups:[];
   GROUPS=cloudGroupRows.map(g=>({id:Number(g.id),name:String(g.name||'')})).filter(g=>Number.isFinite(g.id)).sort((a,b)=>a.id-b.id);
   if(!GROUPS.length)GROUPS=defaultGroups();
   localStorage.setItem(GROUP_KEY,JSON.stringify(GROUPS));

   const cloudPrizeMap=new Map((Array.isArray(cloudPrizes)?cloudPrizes:[]).map(p=>[Number(p.no),{no:Number(p.no),group:Number(p.group_id)||1,prize:String(p.prize||'')}]).filter(([no])=>Number.isFinite(no)));
   PRIZES=DEFAULT_PRIZES.map(def=>({...def,...(cloudPrizeMap.get(Number(def.no))||{})}));
   for(const [no,p] of cloudPrizeMap.entries())if(!PRIZES.some(x=>Number(x.no)===no))PRIZES.push({...p,no:Number(no)});
   PRIZES.sort((a,b)=>a.no-b.no);
   localStorage.setItem(PRIZE_KEY,JSON.stringify(PRIZES));

   // Empty cloud winner table means there are no saved winners. Never revive
   // deleted entries from localStorage; local cache is only a display cache.
   winners={};
   for(const w of (Array.isArray(cloudWinners)?cloudWinners:[])){
    const no=Number(w.prize_no);if(!Number.isFinite(no))continue;
    winners[no]={coupon:String(w.coupon||''),name:String(w.winner_name||''),phone:String(w.phone||'')};
   }
   localStorage.setItem(STORE_KEY,JSON.stringify(winners));
   refreshGroupSelects();render();$('logoutBtn')?.classList.add('hidden');
   if(pub?.[0]?.payload)localStorage.setItem(AUDIENCE_STATE_KEY,JSON.stringify(pub[0].payload));
   refreshGroupSelects();render();$('logoutBtn')?.classList.add('hidden');
  }
  cloudReady=true;clearNoticeVDS();
  if(window.supabase?.createClient){
   cloudClient=window.supabase.createClient(SB_URL,SB_KEY,{auth:{persistSession:false,autoRefreshToken:false}});
   if(token&&!audienceModeNow)await cloudClient.realtime.setAuth(token);
   cloudClient.channel('undian-publication-live').on('postgres_changes',{event:'*',schema:'public',table:'undian_audience_publication',filter:'id=eq.1'},payload=>{
    const next=payload.new?.payload;if(next)applyPublication(next);
   }).subscribe();
  }
 }catch(e){
  console.error('[Undian VDS]',e);
  if(audienceModeNow){noticeVDS('Layar penonton gagal memuat hasil: '+(e.message||'Periksa koneksi.'));}
  else showGate(e.message||'Tidak dapat memverifikasi sesi VDS.');
 }finally{cloudBusy=false;}
}
function applyPublication(payload){
 if(!payload||typeof payload!=='object')payload={mode:'standby'};
 // Data publikasi adalah snapshot terbatas untuk layar penonton.
 // Jangan pernah menulis snapshot ini ke STORE_KEY / PRIZE_KEY karena
 // kedua key tersebut adalah database lokal Admin yang dipakai bersama
 // oleh semua tab pada origin yang sama.
 if(audienceModeNow){
  if(Array.isArray(payload.prizes)){
   const byNo=new Map(payload.prizes.map(x=>[Number(x.no),x]));
   PRIZES=DEFAULT_PRIZES.map(x=>({...x,...(byNo.get(Number(x.no))||{})}));
  }
  winners=payload.winners&&typeof payload.winners==='object'?payload.winners:{};
 }
 localStorage.setItem(AUDIENCE_STATE_KEY,JSON.stringify(payload));
 renderAudience();
}
async function saveRowCloud(no,d){
 const prize=PRIZES.find(x=>Number(x.no)===Number(no));if(!prize)throw new Error('Data hadiah tidak ditemukan.');
 const canPrize=canUndian('undianEditPrize'),canGroup=canUndian('undianManageGroups'),canWinner=canUndian('undianEditWinner');
 if(canPrize||canGroup){
  const patch={};if(canPrize){patch.prize=String(d.prize||'').trim();await request(api('rpc/undian_update_prize_name'),{method:'POST',body:JSON.stringify({p_no:Number(no),p_prize:patch.prize})});prize.prize=patch.prize;}if(canGroup){patch.group_id=Number(d.group);await request(api('rpc/undian_update_prize_group'),{method:'POST',body:JSON.stringify({p_no:Number(no),p_group_id:patch.group_id})});prize.group=patch.group_id;}
 }
 if(canWinner){
  const w={coupon:String(d.coupon||'').trim(),name:String(d.name||'').trim(),phone:String(d.phone||'').trim()};
  if(w.coupon||w.name||w.phone){await request(api('undian_winners','on_conflict=prize_no'),{method:'POST',headers:{Prefer:'resolution=merge-duplicates,return=minimal'},body:JSON.stringify({prize_no:Number(no),coupon:w.coupon,winner_name:w.name,phone:w.phone,updated_by:userId,updated_at:new Date().toISOString()})});winners[no]=w;}
  else if(winners[no]){if(!canUndian('undianDeleteWinner'))throw new Error('Akses menghapus data pemenang belum diberikan oleh Admin.');await request(api('undian_winners','prize_no=eq.'+encodeURIComponent(no)),{method:'DELETE',headers:{Prefer:'return=minimal'}});delete winners[no];}
 }
 localStorage.setItem(STORE_KEY,JSON.stringify(winners));localStorage.setItem(PRIZE_KEY,JSON.stringify(PRIZES));render();
}

async function deleteRowCloud(no){
 if(!canUndian('undianDeleteWinner'))throw new Error('Akses hapus pemenang belum diberikan.');
 await request(api('undian_winners','prize_no=eq.'+encodeURIComponent(no)),{method:'DELETE',headers:{Prefer:'return=minimal'}});
 delete winners[no];localStorage.setItem(STORE_KEY,JSON.stringify(winners));render();
}
window.saveAdminRow=async no=>{
 if(!canUndian('undianEditPrize')&&!canUndian('undianManageGroups')&&!canUndian('undianEditWinner')){noticeVDS('Akses menyimpan perubahan belum diberikan.');return;}
 try{
  const d=readAdminRow(no);if(!d)return;
  const err=validateAdminData(d,no);if(err){alert(err);return;}
  await saveRowCloud(no,d);
  noticeVDS('Data berhasil disimpan ke Supabase. Tekan Tampilkan ke layar untuk memublikasikan hasil.');
 }catch(e){noticeVDS('Gagal menyimpan: '+e.message);}
};
async function publishSinglePrizeAudience(no,prize){
 const key=String(prize.prize||'').trim();
 const slots=PRIZES.filter(p=>Number(p.group)===Number(prize.group)).sort((a,b)=>a.no-b.no)
   .map(p=>({no:p.no,...(winners[p.no]||{})}));
 if(!slots.length)throw new Error('Tidak ada nomor undian untuk hadiah ini.');
 const current=slots.filter(x=>String(x.name||'').trim());
 const old=getAudienceState(),oldMap=old.publishedWinnersByPrize||{},prev=oldMap[key]||{};
 const revealNos=current.filter(x=>!prev[String(x.no)]||prev[String(x.no)].name!==x.name||prev[String(x.no)].coupon!==x.coupon).map(x=>x.no);
 const published={};slots.forEach(x=>published[String(x.no)]={name:String(x.name||''),coupon:String(x.coupon||'')});
 const payload={mode:'results',prize:prize.prize,page:0,revealNos,publishedWinnersByPrize:{...oldMap,[key]:published},prizes:PRIZES.map(p=>({no:p.no,prize:p.prize,group:p.group})),winners:Object.fromEntries(slots.map(x=>[x.no,{name:String(x.name||''),coupon:String(x.coupon||''),phone:''}]))};
 await publish(payload);
}

async function publishGroupAudience(groupId){
 const id=Number(groupId||0);
 if(!id)throw new Error('Pilih kelompok hadiah terlebih dahulu.');
 const groupName=(GROUPS.find(g=>Number(g.id)===id)||{}).name||('Kelompok '+id);
 const groupPrizes=PRIZES.filter(p=>Number(p.group)===id).sort((a,b)=>a.no-b.no);
 if(!groupPrizes.length)throw new Error('Kelompok ini belum memiliki barang.');
 // Satu hadiah tetap memakai tampilan lama; lebih dari satu hadiah ditampilkan bersama dalam satu grup.
 if(groupPrizes.length===1){await publishSinglePrizeAudience(groupPrizes[0].no,groupPrizes[0]);return;}
 const old=getAudienceState(),oldMap=old.publishedWinnersByPrize||{},revealNos=[],publishedWinnersByPrize={...oldMap},allWinners={};
 const items=groupPrizes.map(p=>{
   const label=String(p.prize||'').trim()||'NAMA HADIAH';
   const key=`group-${id}::${p.no}::${label}`;
   const slots=[{no:Number(p.no),...(winners[p.no]||{})}];
   const previous=oldMap[key]||{},published={};
   slots.forEach(w=>{
     const current={name:String(w.name||''),coupon:String(w.coupon||'')};
     const prev=previous[String(w.no)];
     if(current.name&&(!prev||prev.name!==current.name||prev.coupon!==current.coupon))revealNos.push(Number(w.no));
     published[String(w.no)]=current;
     allWinners[String(w.no)]={name:current.name,coupon:current.coupon,phone:''};
   });
   publishedWinnersByPrize[key]=published;
   return {key,label,slots:slots.map(w=>({no:Number(w.no),name:String(w.name||''),coupon:String(w.coupon||'')}))};
 });
 const payload={mode:'results',groupId:id,groupName,items,revealNos,publishedWinnersByPrize,prizes:PRIZES.map(p=>({no:p.no,prize:p.prize,group:p.group})),winners:allWinners};
 await publish(payload);
}

window.saveAndShowAudience=async no=>{
 if(!canUndian('undianPublish')){noticeVDS('Akses publikasi hasil belum diberikan.');return;}
 try{
  const d=readAdminRow(no);if(!d)return;
  const err=validateAdminData(d,no);if(err){alert(err);return;}
  const hasWinnerInput=Boolean(String(d.name||'').trim()||String(d.coupon||'').trim()||String(d.phone||'').trim());
  if(hasWinnerInput)await saveRowCloud(no,d);
  const prize=PRIZES.find(x=>Number(x.no)===Number(no));
  if(!prize)throw new Error('Data hadiah tidak ditemukan.');
  // PENTING: tombol pada baris apa pun memublikasikan SEMUA barang di kelompok admin baris tersebut.
  await publishGroupAudience(prize.group);
 }catch(e){noticeVDS('Gagal menampilkan kelompok: '+e.message);}
};

window.publishSelectedGroupAudience=async()=>{
 if(!canUndian('undianPublish')){noticeVDS('Akses publikasi hasil belum diberikan.');return;}
 try{
  const groupId=Number(document.getElementById('group')?.value||0);
  await publishGroupAudience(groupId);
 }catch(e){noticeVDS('Gagal menampilkan kelompok: '+e.message);}
};
document.getElementById('publishGroupBtn')?.addEventListener('click',()=>window.publishSelectedGroupAudience());
window.deleteUndianWinner=async no=>{if(!canUndian('undianDeleteWinner')){noticeVDS('Akses hapus pemenang belum diberikan.');return;}try{await deleteRowCloud(no);noticeVDS('Data pemenang berhasil dihapus.');}catch(e){noticeVDS('Gagal menghapus data: '+e.message);}};
window.publishAudience=async()=>{
 if(!canUndian('undianPublish')){noticeVDS('Akses publikasi hasil belum diberikan.');return;}
 try{
  const current=PRIZES.map(p=>({no:p.no,...(winners[p.no]||{})})).filter(x=>String(x.name||'').trim());
  const old=JSON.parse(localStorage.getItem(AUDIENCE_STATE_KEY)||'{}');
  const payload={mode:'results',prize:old.prize||'',page:0,prizes:PRIZES.map(p=>({no:p.no,prize:p.prize,group:p.group})),winners:Object.fromEntries(current.map(x=>[x.no,{name:x.name,coupon:x.coupon,phone:''}]))};
  await publish(payload);
  const url=new URL(location.href);url.searchParams.set('mode','audience');window.open(url.toString(),'undianAudienceScreen');
 }catch(e){noticeVDS('Gagal menampilkan hasil: '+e.message);}
};
$('clearWinner').onclick=()=>{if(confirm('Kosongkan data pemenang nomor ini?'))window.deleteUndianWinner(editingNo);};
async function publish(payload){
 await request(api('undian_audience_publication','on_conflict=id'),{method:'POST',headers:{Prefer:'resolution=merge-duplicates,return=minimal'},body:JSON.stringify({id:1,payload,updated_by:userId,updated_at:new Date().toISOString()})});
 localStorage.setItem(AUDIENCE_STATE_KEY,JSON.stringify(payload));
 clearNoticeVDS();
 noticeVDS(payload.mode==='standby'?'Layar penonton berhasil diatur ke mode standby.':'Hasil undian berhasil ditampilkan ke layar penonton.',3200);
}
window.openAudienceStandby=async()=>{
 if(!canUndian('undianStandby')){noticeVDS('Akses mode standby belum diberikan.');return;}
 try{await publish({mode:'standby',prizes:PRIZES.map(p=>({no:p.no,prize:p.prize,group:p.group})),winners:{}});const url=new URL(location.href);url.searchParams.set('mode','audience');window.open(url.toString(),'undianAudienceScreen');}
 catch(e){noticeVDS('Gagal mengaktifkan standby: '+e.message);}
};
window.openAudienceScreen=()=>{if(!canUndian('undianView'))return;const url=new URL(location.href);url.searchParams.set('mode','audience');let win=window.open('','undianAudienceScreen');if(!win){alert('Izinkan pop-up untuk membuka layar penonton.');return;}try{if(!win.location.href||win.location.href==='about:blank')win.location.replace(url.toString());else win.focus();}catch(_){win.focus();}};
// Disable the old local PIN modal. Only the VDS portal can authorize admin access.
$('adminBtn')?.classList.add('hidden');
$('adminBtn')?.addEventListener('click',e=>{e.preventDefault();});
$('logoutBtn')?.classList.add('hidden');
window.addEventListener('storage',e=>{if(e.key==='vds_access_token'&&e.newValue&&!audienceModeNow){token=e.newValue;loadCloud();}});
if(audienceModeNow){
 document.body.classList.add('audience-mode');
 document.body.classList.remove('vds-sso-locked');
 loadCloud();
}else if(token){
 loadCloud();
}else{
 showGate('Untuk mengelola undian, login melalui website VDS terlebih dahulu, lalu pilih UNDIAN 2026. Tidak ada login kedua di halaman ini.');
}
})();
