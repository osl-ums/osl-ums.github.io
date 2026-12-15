// Testcase পাতার UMS-এর মতো খোলস: navbar + menu sidebar + version drawer (Design-এর সাথে একই version)
// buildtc.js এটা ব্যবহার করে · page(): prefix = এই পাতা থেকে Erp/Testcase/-এর আপেক্ষিক পথ ('' বা '../')
const SIDEBAR=[
  ['ForFranchisee','For Franchisee',[['CourseWiseCalculation','Course Wise Calculation'],['ReceiptPaymentAdjustment','Receipt, Payment & Adjustment'],['ManageReceiptPaymentAdjustment','Manage Receipt, Payment & Adjustment'],['MoneyReceiptPrint','Money Receipt Print'],['StudentWiseCalculation','Student Wise Calculation'],['SummaryReport','Summary Report']]],
  ['ForFranchisor','For Franchisor',[['ReceiptPaymentAdjustment','Receipt, Payment & Adjustment'],['ManageReceiptPaymentAdjustment','Manage Receipt, Payment & Adjustment'],['MoneyReceiptPrint','Money Receipt Print'],['SummaryReport','Summary Report'],['CourseWiseCalculation','Course Wise Calculation'],['StudentWiseCalculation','Student Wise Calculation']]],
  ['Setup','Setup',[['HeadBankSetup','Head ও Bank Account Setup']]],
  ['Common','সব পাতা',[['MenuCopy','Menu ও Copy']]]
];
const esc=t=>String(t).replace(/&/g,'&amp;').replace(/</g,'&lt;');
const CSS=`<style id="umsShell">
  /* UMS খোলস (Design-এর navbar/sidebar-এর মতো) */
  body.ums-shell{padding-top:50px}
  .navbar,.sidebar{font-family:"Helvetica Neue",Helvetica,Arial,sans-serif;font-size:14px;line-height:1.45}
  .navbar{position:fixed;top:0;left:0;right:0;height:50px;background:#2d3748;border-bottom:1px solid #080808;display:flex;align-items:center;z-index:100;padding:0 12px}
  .navbar .brand{color:#fff;font-size:17px;font-weight:600;padding:0 12px;white-space:nowrap}
  .navbar .modnav{display:flex;gap:2px;flex:1}
  .navbar .modnav a{color:#bbb;text-decoration:none;font-size:14px;padding:6px 12px;border-radius:3px}
  .navbar .modnav a:hover{color:#fff;background:rgba(255,255,255,.08)}
  .navbar .modnav a.active{color:#fff}
  .navbar .user{color:#ddd;font-size:13px;display:flex;align-items:center;gap:12px}
  .navbar .user .pw{width:24px;height:24px;border-radius:50%;border:2px solid #d99;display:inline-flex;align-items:center;justify-content:center;font-size:11px}
  .nav-link{display:flex;align-items:center;gap:6px;background:rgba(255,255,255,.1);border:1px solid rgba(255,255,255,.22);color:#fff;border-radius:8px;padding:5px 10px;margin-right:10px;text-decoration:none;font-size:13px;font-weight:600}
  .nav-link:hover{background:rgba(255,255,255,.18)}
  .wrap{display:flex;align-items:flex-start}
  .sidebar{width:232px;min-width:232px;padding:12px 8px 40px 12px;position:sticky;top:50px;max-height:calc(100vh - 50px);overflow-y:auto}
  .ums-shell main.content{flex:1;min-width:0}
  .ums-shell .page{max-width:none;padding:14px 18px 40px 10px}
  .ums-shell .toolbar{top:50px}
  .ums-shell .tc thead th{top:calc(50px + var(--tbh,52px))}
  .searchbox{width:100%;padding:6px 10px 6px 30px;background:#fff url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='14' height='14' viewBox='0 0 24 24' fill='none' stroke='%23888' stroke-width='2.5' stroke-linecap='round'%3E%3Ccircle cx='10.5' cy='10.5' r='7'/%3E%3Cline x1='16' y1='16' x2='21' y2='21'/%3E%3C/svg%3E") no-repeat 9px center;border:1px solid #ccc;border-radius:4px;font-size:13px;margin-bottom:8px}
  .menu-group{border:1px solid #2d3748;border-radius:4px;margin-bottom:6px;overflow:hidden}
  .menu-group>.mg-head{display:block;background:#2d3748;color:#fff;font-size:14px;font-weight:500;padding:8px 12px;text-decoration:none}
  .panel-def{border:1px solid #ddd;border-radius:4px;margin-bottom:4px;overflow:hidden;background:#fff}
  .panel-def>.pd-head{background:#f5f5f5;color:#333;font-size:13.5px;font-weight:600;padding:8px 12px;cursor:pointer;display:flex;justify-content:space-between}
  .panel-def>.pd-head:hover{background:#ececec}
  .pd-body{padding:4px 0}
  .submenu{display:block;color:#2d3748;font-size:14.5px;padding:6px 12px 6px 18px;text-decoration:none;cursor:pointer;border-left:3px solid transparent}
  .submenu:hover{background:#eef2f8}
  .submenu.active{background:#2d3748;color:#fff;border-left-color:#ffd;font-weight:500}
  .stu-jumbo{background:#eee;padding:48px 30px;margin:14px 18px 30px 10px}.stu-jumbo h1{margin:20px 0 10px;text-align:center;font-size:63px;font-weight:500;color:#333;line-height:1.1;font-family:"Helvetica Neue",Helvetica,Arial,sans-serif}
  .stu-foot{border-top:1px solid #e3e3e3;margin:40px 18px 0 10px;padding-top:20px;text-align:center;color:#333;font-size:14px}
  .vc-chip{display:flex;align-items:center;gap:6px;background:rgba(255,255,255,.1);border:1px solid rgba(255,255,255,.22);color:#fff;border-radius:8px;padding:5px 10px;margin-right:12px;cursor:pointer;font:inherit;font-size:13px;font-weight:600}
  .vc-chip:hover{background:rgba(255,255,255,.18)} .vc-chip .cr{opacity:.8;font-size:10px} .vc-chip svg{color:#7fb0e6}
  .vc-mask{position:fixed;inset:0;background:rgba(15,20,30,.35);z-index:200;opacity:0;pointer-events:none;transition:.2s}
  .vc-mask.show{opacity:1;pointer-events:auto}
  .vc-drawer{position:fixed;top:0;right:0;height:100%;width:380px;max-width:93vw;background:#fff;z-index:201;box-shadow:-8px 0 30px rgba(0,0,0,.18);transform:translateX(100%);transition:transform .25s;display:flex;flex-direction:column;font-family:"Helvetica Neue",Helvetica,Arial,"Noto Sans Bengali",sans-serif}
  .vc-drawer.show{transform:none}
  .vc-drawer .dh{background:#2d3748;color:#fff;padding:14px 16px;display:flex;align-items:center;gap:10px}
  .vc-drawer .dh b{font-size:15px} .vc-drawer .dh .s{font-size:11px;color:#9fb0cc} .vc-drawer .dh .x{margin-left:auto;cursor:pointer;font-size:22px;opacity:.85;line-height:1}
  .vc-body{flex:1;overflow-y:auto;padding:12px}
  .vc-ver{border:1px solid #dbe1ec;border-radius:10px;padding:11px 13px;margin-bottom:9px;cursor:pointer}
  .vc-ver:hover{border-color:#b9c9e0} .vc-ver.sel{border-color:#428BCA;box-shadow:0 0 0 2px rgba(66,139,202,.16)}
  .vc-ver .t{display:flex;align-items:center;gap:8px} .vc-ver .no{font-weight:700;font-size:14px;color:#2d3748}
  .vc-ver .bd{font-size:9.5px;font-weight:800;text-transform:uppercase;padding:2px 7px;border-radius:10px;background:#eef2f7;color:#5b6576}
  .vc-ver .bd.cur{background:#e6f6ec;color:#2e9e5b}
  .vc-ver .nm{font-size:12.5px;color:#334;margin-top:3px;font-weight:600} .vc-ver .mt{font-size:11px;color:#8a93a3;margin-top:2px}
  .vc-ver .cl{margin:10px 0 0;padding:10px 0 0;border-top:1px dashed #dbe1ec;display:none} .vc-ver.sel .cl{display:block}
  .vc-ver .cl ul{margin:0;padding-left:18px} .vc-ver .cl li{font-size:12.5px;color:#5b6576;margin:3px 0}
  @media print{.navbar,.sidebar,.vc-drawer,.vc-mask{display:none!important} body.ums-shell{padding-top:0} .ums-shell .page{padding:0}}
</style>`;
const ICON='<svg viewBox="0 0 24 24" width="14" height="14" fill="currentColor"><path d="M6 3a3 3 0 0 0-1 5.83V15.2A3 3 0 1 0 9 18a3 3 0 0 0-2-2.82V13a3 3 0 0 1 3-3h4a5 5 0 0 0 5-4.9A3 3 0 1 0 15 5a3 3 0 0 0 .17 1H10a5 5 0 0 0-3 1V8.82A3 3 0 0 0 6 3z"/></svg>';
// active = 'ForFranchisor/MoneyReceiptPrint' · 'All' · 'Student' · designHref = এই পাতার Design (আপেক্ষিক) বা ''
function open(prefix,active,designHref,ver){
  let side='<aside class="sidebar">\n  <input class="searchbox" placeholder="Search By Menu.." oninput="tcMenuSearch(this.value)">\n  <div class="menu-group"><a class="mg-head" style="cursor:pointer" onclick="tcGo(event,this)" onmousedown="tcHref(event,this)" onmouseleave="tcLeave(this)" data-href="'+prefix+'Student/">Student</a></div>\n';
  for(const [g,label,pages] of SIDEBAR){
    const isOpen=active.startsWith(g+'/');
    side+='  <div class="panel-def">\n    <div class="pd-head" onclick="tcToggle(this)">'+label+' <span>'+(isOpen?'−':'+')+'</span></div>\n    <div class="pd-body"'+(isOpen?'':' style="display:none"')+'>\n';
    for(const [p,pl] of pages) side+='      <a class="submenu'+(active===g+'/'+p?' active':'')+'" style=\"cursor:pointer\" onclick=\"tcGo(event,this)\" onmousedown=\"tcHref(event,this)\" onmouseleave=\"tcLeave(this)\" data-href="'+prefix+g+'/'+p+'.html">'+esc(pl)+'</a>\n';
    side+='    </div>\n  </div>\n';
  }
  side+='  <div class="panel-def">\n    <div class="pd-head" onclick="tcToggle(this)">All <span>'+(active==='All'?'−':'+')+'</span></div>\n    <div class="pd-body"'+(active==='All'?'':' style="display:none"')+'>\n      <a class="submenu'+(active==='All'?' active':'')+'" style=\"cursor:pointer\" onclick=\"tcGo(event,this)\" onmousedown=\"tcHref(event,this)\" onmouseleave=\"tcLeave(this)\" data-href="'+prefix+'All.html">All Test Case</a>\n    </div>\n  </div>\n</aside>';
  const nav='<div class="navbar">\n  <span class="brand">UMS DEV</span>\n  <nav class="modnav"><a class="active" style="cursor:pointer" onclick="tcGo(event,this)" onmousedown="tcHref(event,this)" onmouseleave="tcLeave(this)" data-href="'+prefix+'Student/">Student</a><a>CRM</a><a>Exam</a><a>Teacher</a><a>Team</a><a>Inventory</a><a>Administration</a></nav>\n'+
    (designHref?'  <a class="nav-link" href="'+designHref+'" title="এই মেন্যুর Design">🎨 Design</a>\n':'')+
    '  <button class="vc-chip" onclick="tcVc(event)" title="Version (Design ও Testcase একই)">'+ICON+'<span>'+esc(ver)+'</span><span class="cr">▾</span></button>\n  <div class="user">Demo Admin ▾ <span class="pw">⏻</span></div>\n</div>';
  return nav+'\n<div class="wrap">\n'+side+'\n<main class="content">\n';
}
const CLOSE='</main>\n</div>\n';
function script(versions,cur){
  return `<div class="vc-mask" id="tcVcMask" onclick="tcVcClose()"></div>
<aside class="vc-drawer" id="tcVcDrawer"><div class="dh">${ICON}<div><b>Version</b><div class="s">Design ও Testcase-এর একই version · v1.0.x</div></div><span class="x" onclick="tcVcClose()">×</span></div><div class="vc-body" id="tcVcBody"></div></aside>
<script>
/* UMS খোলস: group খোলা/বন্ধ · মেন্যু খোঁজা · version তালিকা */
/* মেন্যু নতুন tab-এ খোলা (Design-এর মতো): href থাকলে Chrome-এ লেখা mark করা যায় না, তাই
   সাধারণ বাঁ-click / drag → href নেই (লেখা mark করা যায়, click-এ এই tab-এই পাতা বদলায়)
   right-click / Ctrl·Shift·⌘-click / middle-click → চাপার মুহূর্তে href বসে → browser-এর নিজের "Open link in new tab" / নতুন tab */
function tcNewTab(e){ return e.button!==0||e.ctrlKey||e.metaKey||e.shiftKey; }
function tcHref(e,a){ if(tcNewTab(e)) a.setAttribute('href',a.dataset.href); else a.removeAttribute('href'); }
function tcLeave(a){ a.removeAttribute('href'); }
function tcGo(e,a){ if(tcNewTab(e)) return; e.preventDefault(); const sel=window.getSelection(); if(sel&&!sel.isCollapsed&&sel.containsNode(a,true)) return; location.href=a.dataset.href; }
function tcToggle(h){ const b=h.nextElementSibling, s=h.querySelector('span'); const hide=b.style.display!=='none'; b.style.display=hide?'none':''; s.textContent=hide?'+':'−'; }
function tcMenuSearch(q){ q=q.trim().toLowerCase(); document.querySelectorAll('.sidebar .panel-def').forEach(p=>{ let any=false;
  p.querySelectorAll('.submenu').forEach(a=>{ const ok=!q||a.textContent.toLowerCase().includes(q); a.style.display=ok?'':'none'; any=any||ok; });
  p.style.display=any?'':'none'; if(q&&any){ p.querySelector('.pd-body').style.display=''; p.querySelector('.pd-head span').textContent='−'; } }); }
const TC_VERSIONS=${JSON.stringify(versions)}, TC_VER_CUR=${JSON.stringify(cur)}; let tcVcSel=TC_VER_CUR;
function tcVcRender(){ document.getElementById('tcVcBody').innerHTML=TC_VERSIONS.map(v=>'<div class="vc-ver'+(v.no===tcVcSel?' sel':'')+'" onclick="tcVcSel=\\''+v.no+'\\';tcVcRender()"><div class="t"><span class="no">'+v.no+'</span><span class="bd'+(v.status==='current'?' cur':'')+'">'+(v.status==='current'?'current':'archived')+'</span></div><div class="nm">'+v.name+'</div><div class="mt">'+v.date+' · '+v.author+'</div><div class="cl"><ul>'+v.changes.map(c=>'<li>'+c+'</li>').join('')+'</ul></div></div>').join(''); }
function tcVc(e){ e.stopPropagation(); tcVcRender(); document.getElementById('tcVcDrawer').classList.add('show'); document.getElementById('tcVcMask').classList.add('show'); }
function tcVcClose(){ document.getElementById('tcVcDrawer').classList.remove('show'); document.getElementById('tcVcMask').classList.remove('show'); }
</script>
`;
}
module.exports={CSS,open,CLOSE,script,SIDEBAR};
