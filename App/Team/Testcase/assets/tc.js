(function(){
const P=window.TC_PAGE||{codes:null},ALL=window.TC_ALL,MN=window.TC_MENUS;
const TC=P.codes?ALL.filter(x=>P.codes.includes(x.code)):ALL;const codes=P.codes||Object.keys(MN);
const KEY='teamCrmV3TcState';const S=JSON.parse(localStorage.getItem(KEY)||'{}');
const stOf=id=>(S[id]&&S[id].st)||'Pending',rmOf=id=>(S[id]&&S[id].rm)||'',save=()=>localStorage.setItem(KEY,JSON.stringify(S));
const esc=s=>String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/"/g,'&quot;'),$=id=>document.getElementById(id),uniq=a=>[...new Set(a)];
const fill=(id,a)=>a.forEach(v=>{const o=document.createElement('option');o.textContent=v;$(id).appendChild(o)});
fill('fMenu',codes.map(c=>MN[c]));fill('fFeat',uniq(TC.map(t=>t.feat)));fill('fType',uniq(TC.map(t=>t.type)));fill('fPri',['High','Medium','Low']);
['fMenu','fFeat','fType','fPri','fSt'].forEach(id=>$(id).onchange=render);$('fq').oninput=render;const Q0=new URLSearchParams(location.search).get('q');if(Q0)$('fq').value=Q0;
function filtered(){const m=$('fMenu').value,f=$('fFeat').value,t=$('fType').value,p=$('fPri').value,s=$('fSt').value,q=$('fq').value.trim().toLowerCase();
 return TC.filter(x=>(!m||x.menu===m)&&(!f||x.feat===f)&&(!t||x.type===t)&&(!p||x.pri===p)&&(!s||stOf(x.id)===s)&&(!q||(x.id+' '+x.feat+' '+x.tc+' '+x.exp+' '+x.pre).toLowerCase().includes(q)))}
function summary(){const c=s=>TC.filter(x=>stOf(x.id)===s).length,done=TC.length-c('Pending');
 $('cards').innerHTML=[['মোট Test Case',TC.length,''],['Pending',c('Pending'),''],['Pass',c('Pass'),'pass'],['Fail',c('Fail'),'fail'],['Blocked',c('Blocked'),'blk'],['অগ্রগতি',(TC.length?Math.round(100*done/TC.length):0)+'%','']].map(a=>'<div class="card '+a[2]+'"><div class="n">'+a[1]+'</div><div class="l">'+a[0]+'</div></div>').join('');
 if($('modsum'))$('modsum').innerHTML='<table><thead><tr><th>Menu</th><th>TC ID</th><th>মোট</th><th>High</th><th>Medium</th><th>Low</th><th>Pass</th><th>Fail</th></tr></thead><tbody>'+codes.map(k=>{const R=TC.filter(x=>x.code===k),n=f=>R.filter(f).length;
  return '<tr><td>'+esc(MN[k])+'</td><td class="id">'+(R.length?R.map(x=>x.id).sort()[0]+'…'+R.map(x=>x.id).sort().pop().split('-')[1]:'-')+'</td><td><b>'+R.length+'</b></td><td>'+n(x=>x.pri==='High')+'</td><td>'+n(x=>x.pri==='Medium')+'</td><td>'+n(x=>x.pri==='Low')+'</td><td>'+n(x=>stOf(x.id)==='Pass')+'</td><td>'+n(x=>stOf(x.id)==='Fail')+'</td></tr>'}).join('')+'</tbody></table>'}
function render(){const R=filtered();let h='',last='';
 R.forEach(x=>{if(x.menu!==last){h+='<tr class="grp"><td colspan="8">'+esc(x.menu)+'<span class="cnt">('+R.filter(y=>y.menu===x.menu).length+')</span></td></tr>';last=x.menu}const st=stOf(x.id);
  h+='<tr class="'+st+'"><td class="id">'+x.id+'</td><td><span class="feat">'+esc(x.feat)+'</span></td><td>'+esc(x.tc)+(x.pre?'<span class="pre">'+esc(x.pre)+'</span>':'')+'</td><td>'+esc(x.exp)+'</td><td>'+esc(x.type)+'</td><td><span class="pri '+x.pri+'">'+x.pri+'</span></td>'+
  '<td><select class="st" data-id="'+x.id+'">'+['Pending','Pass','Fail','Blocked'].map(o=>'<option'+(o===st?' selected':'')+'>'+o+'</option>').join('')+'</select></td><td><input class="rm" data-id="'+x.id+'" value="'+esc(rmOf(x.id))+'" placeholder="—"></td></tr>'});
 $('tb').innerHTML=h||'<tr><td colspan="8" class="empty">এই ফিল্টারে কোনো Test Case নেই।</td></tr>';
 document.querySelectorAll('select.st').forEach(e=>e.onchange=()=>{(S[e.dataset.id]=S[e.dataset.id]||{}).st=e.value;save();render()});
 document.querySelectorAll('input.rm').forEach(e=>e.onchange=()=>{(S[e.dataset.id]=S[e.dataset.id]||{}).rm=e.value;save()});summary()}
$('md').onclick=()=>{const c=s=>String(s==null?'':s).replace(/\|/g,'\\|').replace(/\n/g,' ');const R=filtered();let m='# Team UMS CRM — Test Cases'+(document.querySelector('.gh-t')?' — '+document.querySelector('.gh-t').textContent:'')+'\n\nVersion v3.2 · '+R.length+' TC\n';let last='';
 R.forEach(x=>{if(x.menu!==last){last=x.menu;m+='\n## '+x.menu+'\n\n| TC ID | Feature | Test Case | Precondition | Expected Result | Test Type | Priority | Status | Remarks |\n|---|---|---|---|---|---|---|---|---|\n'}m+='| '+[x.id,x.feat,x.tc,x.pre,x.exp,x.type,x.pri,stOf(x.id),rmOf(x.id)].map(c).join(' | ')+' |\n'});
 const b=new Blob([m],{type:'text/markdown'});const a=document.createElement('a');a.href=URL.createObjectURL(b);a.download=(P.file||'Team_CRM_v3_TestCases')+'.md';a.click()};
$('csv').onclick=()=>{const q=s=>'"'+String(s).replace(/"/g,'""')+'"';const rows=[['TC ID','Menu','Feature','Test Case','Precondition','Expected Result','Test Type','Priority','Status','Remarks']].concat(filtered().map(x=>[x.id,x.menu,x.feat,x.tc,x.pre,x.exp,x.type,x.pri,stOf(x.id),rmOf(x.id)]));
 const b=new Blob(['\ufeff'+rows.map(r=>r.map(q).join(',')).join('\n')],{type:'text/csv'});const a=document.createElement('a');a.href=URL.createObjectURL(b);a.download=(P.file||'Team_CRM_v3_TestCases')+'.csv';a.click()};
render()})();
