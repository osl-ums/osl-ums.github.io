// Downloads-এর একক design ফাইল → Erp/Design/<Group>/<Page>.html + assets
const fs=require('fs'),path=require('path');
const [SRC,OUT]=process.argv.slice(2);
let s=fs.readFileSync(SRC,'utf8');
// ১. path-router script বাদ (ফাইল-ভিত্তিক navigation এর জায়গা নেবে)
s=s.replace(/<script>\s*\/\* V5 · মেন্যু অনুযায়ী UMS-এর মতো পূর্ণ path[\s\S]*?<\/script>\s*/,'');
if(s.includes('const ROUTES={')) throw 'router not removed';
// ২. বড় style আর মূল script assets-এ
const st=s.indexOf('<style>'), se=s.indexOf('</style>',st);
const css=s.slice(st+7,se); s=s.slice(0,st)+'<link rel="stylesheet" href="../assets/design.css?v=__V__">'+s.slice(se+8);
const sc=s.indexOf('<script>'), sce=s.indexOf('</script>',sc);
const js=s.slice(sc+8,sce);
if(!js.includes('const MENU_META')) throw 'main script not found';
const GROUPS={   // ums-3 sidebar-এর ক্রম
  'ForFranchisee':{fe_course:'CourseWiseCalculation',fe_rpa:'ReceiptPaymentAdjustment',fe_rpa_manage:'ManageReceiptPaymentAdjustment',fe_student:'StudentWiseCalculation',fe_summary:'SummaryReport'},
  'HeadSetup':{head_add:'AddHeadInformation',head_manage:'ManageHead'},
  'BankAccountSetup':{bname_add:'AddBank',bname_manage:'ManageBank',bbr_add:'AddBankBranch',bbr_manage:'ManageBankBranch',bank_add:'AddBankAccountInformation',bank_manage:'ManageBankAccount',setup_all:'BankSetupAllInOne'},
  'ForFranchisor':{fr_rpa:'ReceiptPaymentAdjustment',fr_rpa_manage:'ManageReceiptPaymentAdjustment',fr_summary:'SummaryReport',fr_course:'CourseWiseCalculation',fr_student:'StudentWiseCalculation'}
};
const PAGES={student_home:'Student/index.html'}; for(const g in GROUPS) for(const k in GROUPS[g]) PAGES[k]=g+'/'+GROUPS[g][k]+'.html';   // Student = ums-3-এর /Student (Student Area)
const NAV=fs.readFileSync(path.join(__dirname,'nav.js'),'utf8');
const V=require('crypto').createHash('md5').update(css+js+JSON.stringify(PAGES)+NAV).digest('hex').slice(0,8);   // asset-এর version · cache এড়াতে
fs.mkdirSync(path.join(OUT,'assets'),{recursive:true});
fs.writeFileSync(path.join(OUT,'assets/design.css'),css);
fs.writeFileSync(path.join(OUT,'assets/design.js'),js);
fs.writeFileSync(path.join(OUT,'assets/nav.js'),'window.UMS_PAGES='+JSON.stringify(PAGES)+';\n'+NAV);
const titles=Object.assign({student_home:'Student Home Page'},Object.fromEntries([...js.matchAll(/^\s*(\w+):\{title:'([^']*)'\}/gm)].map(m=>[m[1],m[2]])));
for(const k in PAGES){
  const page=s.slice(0,sc)+'<script>window.UMS_PAGE='+JSON.stringify(k)+';</script>\n<script src="../assets/design.js?v='+V+'"></script>'+s.slice(sce+9)
    .replace(/<\/body>/,'<script src="../assets/nav.js?v='+V+'"></script>\n</body>');
  // Student/ পাতা: শেষে / ছাড়া খুললে (…/Student) / যোগ করো, নইলে ../assets ভুল জায়গায় খোঁজে
  const slash=k==='student_home'?'<script>if(!/\\/(index\\.html)?$/.test(location.pathname))location.replace(location.pathname+"/"+location.search+location.hash);</script>\n':'';
  const out=(slash?page.replace('<head>','<head>\n'+slash):page).split('__V__').join(V).replace(/<title>[^<]*<\/title>/,'<title>'+(titles[k]||k).replace(/&/g,'&amp;')+' · Erp Design</title>');
  fs.mkdirSync(path.join(OUT,path.dirname(PAGES[k])),{recursive:true});
  fs.writeFileSync(path.join(OUT,PAGES[k]),out);
}
// ৩. Erp/Design/index.html — গ্রুপ অনুযায়ী পাতার তালিকা
const names={fr_rpa:'Receipt, Payment & Adjustment',fr_rpa_manage:'Manage Receipt, Payment & Adjustment',fr_summary:'Summary Report',fr_course:'Course Wise Calculation',fr_student:'Student Wise Calculation',
 fe_course:'Course Wise Calculation',fe_rpa:'Receipt, Payment & Adjustment',fe_rpa_manage:'Manage Receipt, Payment & Adjustment',fe_student:'Student Wise Calculation',fe_summary:'Summary Report',
 head_add:'Add Head Information',head_manage:'Manage Head',setup_all:'Bank Setup (All-in-One)',bname_add:'Add Bank',bname_manage:'Manage Bank',bbr_add:'Add Bank Branch',bbr_manage:'Manage Bank Branch',bank_add:'Add Bank Account Information',bank_manage:'Manage Bank Account'};
// index: compact · group card পাশাপাশি (Testcase index-এর মতো)
const DVER=((s.match(/let VC_CURRENT='([^']+)'/)||[])[1])||'';
let idx='<!DOCTYPE html>\n<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Erp › Design</title>\n<style>'+
  'body{font:14px/1.4 "Segoe UI",Arial,sans-serif;margin:0;padding:18px 22px;color:#1f2937;background:#f5f7fa}'+
  'h2{font-size:18px;margin:0 0 4px}.meta{color:#6b7280;font-size:12.5px;margin-bottom:12px}a{color:#1d4ed8;text-decoration:none}a:hover{text-decoration:underline}'+
  '.grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(280px,360px));gap:12px}'+
  '.card{background:#fff;border:1px solid #e3e8ef;border-radius:6px;overflow:hidden}.card h3{font-size:13px;margin:0;padding:7px 12px;background:#2c3e50;color:#fff}'+
  '.card a.row{display:block;padding:5px 12px;border-top:1px solid #f0f2f5;color:#1f2937}.card a.row:first-of-type{border-top:0}.card a.row:hover{background:#eef4ff;text-decoration:none}'+
  '</style></head>\n<body>\n<h2>Erp › Design</h2>\n<div class="meta">'+(DVER?'Version '+DVER+' · ':'')+'<a href="Student/">Student Area</a></div>\n<div class="grid">\n';
for(const g in GROUPS){ idx+='<div class="card"><h3>'+g.replace(/([a-z])([A-Z])/g,'$1 $2')+'</h3>\n'; for(const k in GROUPS[g]) idx+='<a class="row" href="'+PAGES[k]+'">'+names[k].replace(/&/g,'&amp;')+'</a>\n'; idx+='</div>\n'; }
idx+='</div>\n';
fs.writeFileSync(path.join(OUT,'index.html'),idx+'</body></html>\n');
const RM=Object.assign({},PAGES); delete RM.student_home; fs.writeFileSync(path.join(OUT,'..','..','route-map.json'),JSON.stringify(RM));
console.log(Object.keys(PAGES).length+' pages');
