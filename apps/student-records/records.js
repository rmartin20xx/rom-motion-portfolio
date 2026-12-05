const el = id => document.getElementById(id);
const live = document.body.dataset.backend === 'mysql';
const key = 'registrar-demo-v1';
const fields = ['First_name','Middle_name','Surname','Gender','Birthday','Enrolled_date'];
const samples = [
  ['Alon','M.','Reyes','Male','2008-06-12','2025-06-16'],
  ['Mila','','Cruz','Female','2009-02-17','2025-06-17'],
  ['Tala','R.','Santos','Female','2008-10-22','2024-07-29'],
  ['Nico','','Ramos','Male','2009-01-08','2025-06-18']
].map((values,i)=>Object.assign({id:i+1},Object.fromEntries(fields.map((f,j)=>[f,values[j]]))));
let rows=[], selected=null, role='administrator', token='', busy=false;
async function api(action, data={}) {
  const response=await fetch('api.php',{method:'POST',headers:{'Content-Type':'application/json','X-CSRF-Token':token},body:JSON.stringify({action,...data})});
  const result=await response.json();
  if(!response.ok) throw Error(result.error || 'Unable to complete request.');
  return result;
}
function loadDemo() {
  const stored=localStorage.getItem(key);
  return stored ? JSON.parse(stored) : samples.slice();
}
function render() {
  const q=el('search').value.trim().toLowerCase();
  const items=rows.filter(r=>[r.id,r.First_name,r.Middle_name,r.Surname].join(' ').toLowerCase().includes(q));
  const sort=el('sort').value;
  items.sort((a,b)=>sort==='surname'?a.Surname.localeCompare(b.Surname):sort==='id'?b.id-a.id:b.Enrolled_date.localeCompare(a.Enrolled_date));
  el('count').textContent=items.length+' of '+rows.length+' students';
  el('list').replaceChildren();
  for(const row of items) {
    const li=document.createElement('li'), name=document.createElement('strong'), meta=document.createElement('span'), btn=document.createElement('button');
    name.textContent=row.Surname+', '+row.First_name;
    meta.textContent='ID '+row.id+' · Enrolled '+row.Enrolled_date;
    name.append(meta); btn.textContent='View record'; btn.onclick=()=>openRecord(row);
    li.append(name,btn); el('list').append(li);
  }
  if(!items.length) el('list').textContent='No matching students.';
}
function openRecord(row) {
  selected=row;
  const readOnly=Boolean(row && role!=='administrator');
  el('title').textContent=row?'Student #'+row.id:'New student';
  for(const field of fields) el('form').elements[field].value=row?.[field] || '';
  el('form').querySelector('fieldset').disabled=readOnly;
  el('save').hidden=readOnly; el('remove').hidden=!row || readOnly;
  el('error').textContent=''; el('editor').showModal();
}
async function change(action) {
  if(busy) return;
  busy=true;
  try {
    const data=Object.fromEntries(fields.map(f=>[f,el('form').elements[f].value.trim()]));
    if(action!=='delete' && (!data.First_name || !data.Surname || !data.Gender || data.Enrolled_date<data.Birthday)) throw Error('Check the names, gender and enrollment date.');
    if(live) {
      await api(action,{id:selected?.id,...data});
      rows=(await api('list')).rows;
    } else {
      const latest=loadDemo();
      if(selected && !latest.some(r=>r.id===selected.id)) throw Error('This record was removed. Reload the directory.');
      if(action==='delete') rows=latest.filter(r=>r.id!==selected.id);
      else if(selected) rows=latest.map(r=>r.id===selected.id?{...data,id:r.id}:r);
      else rows=[...latest,{...data,id:Math.max(0,...latest.map(r=>r.id))+1}];
      localStorage.setItem(key,JSON.stringify(rows));
    }
    el('editor').close(); render();
  } catch(e) {el('error').textContent=e.message;} finally {busy=false;}
}
el('search').oninput=render; el('sort').onchange=render;
el('add').onclick=()=>openRecord(null); el('close').onclick=()=>el('editor').close();
el('form').onsubmit=e=>{e.preventDefault();change(selected?'edit':'add');};
el('remove').onclick=()=>{if(confirm('Delete student #'+selected.id+' from this directory?')) change('delete');};
async function init() {
  try {
    if(live) {
      const result=await api('list');
      rows=result.rows;role=result.role;token=result.token;
      el('notice').textContent='Signed in as '+result.user+' · '+role;
      const logout=document.createElement('button'); logout.textContent='Sign out';
      logout.onclick=async()=>{try{await api('logout');location.href='login.php';}catch(e){el('notice').textContent=e.message;}};
      el('account').append(logout);
    } else rows=loadDemo();
    render();
    if(live) {
      const params=new URLSearchParams(location.search);
      const record=rows.find(row=>String(row.id)===params.get('id'));
      if(params.get('action')==='add') openRecord(null);
      else if(record) openRecord(record);
    }
  } catch(e){el('notice').textContent='Directory unavailable. '+e.message;el('add').disabled=true;}
}
init();
