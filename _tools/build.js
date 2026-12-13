// Downloads-এর একক design ফাইল → Ums/Design/<Group>/<Page>.html + assets
const fs=require('fs'),path=require('path');
const [SRC,OUT]=process.argv.slice(2);
let s=fs.readFileSync(SRC,'utf8');
// ১. path-router script বাদ (ফাইল-ভিত্তিক navigation এর জায়গা নেবে)
s=s.replace(/<script>\s*\/\* V5 · মেন্যু অনুযায়ী UMS-এর মতো পূর্ণ path[\s\S]*?<\/script>\s*/,'');
if(s.includes('const ROUTES={')) throw 'router not removed';
// ২. বড় style আর মূল script assets-এ
const st=s.indexOf('<style>'), se=s.indexOf('</style>',st);
const css=s.slice(st+7,se); s=s.slice(0,st)+'<link rel="stylesheet" href="../assets/design.css">'+s.slice(se+8);
const sc=s.indexOf('<script>'), sce=s.indexOf('</script>',sc);
const js=s.slice(sc+8,sce);
if(!js.includes('const MENU_META')) throw 'main script not found';
const GROUPS={
  'For-Franchisor':{fr_rpa:'Receipt-Payment-Adjustment',fr_rpa_manage:'Manage-Receipt-Payment-Adjustment',fr_summary:'Summary-Report',fr_course:'Course-Wise-Calculation',fr_student:'Student-Wise-Calculation'},
  'For-Franchisee':{fe_course:'Course-Wise-Calculation',fe_rpa:'Receipt-Payment-Adjustment',fe_rpa_manage:'Manage-Receipt-Payment-Adjustment',fe_student:'Student-Wise-Calculation',fe_summary:'Summary-Report'},
  'Head-Setup':{head_add:'Add-Head-Information',head_manage:'Manage-Head'},
  'Bank-Account-Setup':{setup_all:'Bank-Setup-All-in-One',bname_add:'Add-Bank',bname_manage:'Manage-Bank',bbr_add:'Add-Bank-Branch',bbr_manage:'Manage-Bank-Branch',bank_add:'Add-Bank-Account-Information',bank_manage:'Manage-Bank-Account'}
};
const PAGES={}; for(const g in GROUPS) for(const k in GROUPS[g]) PAGES[k]=g+'/'+GROUPS[g][k]+'.html';
const NAV=fs.readFileSync(path.join(__dirname,'nav.js'),'utf8');
fs.mkdirSync(path.join(OUT,'assets'),{recursive:true});
fs.writeFileSync(path.join(OUT,'assets/design.css'),css);
fs.writeFileSync(path.join(OUT,'assets/design.js'),js);
fs.writeFileSync(path.join(OUT,'assets/nav.js'),'window.UMS_PAGES='+JSON.stringify(PAGES)+';\n'+NAV);
const titles=Object.fromEntries([...js.matchAll(/^\s*(\w+):\{title:'([^']*)'\}/gm)].map(m=>[m[1],m[2]]));
for(const k in PAGES){
  const page=s.slice(0,sc)+'<script>window.UMS_PAGE='+JSON.stringify(k)+';</script>\n<script src="../assets/design.js"></script>'+s.slice(sce+9)
    .replace(/<\/body>/,'<script src="../assets/nav.js"></script>\n</body>');
  const out=page.replace(/<title>[^<]*<\/title>/,'<title>'+(titles[k]||k).replace(/&/g,'&amp;')+' · Ums Design</title>');
  fs.mkdirSync(path.join(OUT,path.dirname(PAGES[k])),{recursive:true});
  fs.writeFileSync(path.join(OUT,PAGES[k]),out);
}
// ৩. Ums/Design/index.html — গ্রুপ অনুযায়ী পাতার তালিকা
const names={fr_rpa:'Receipt, Payment & Adjustment',fr_rpa_manage:'Manage Receipt, Payment & Adjustment',fr_summary:'Summary Report',fr_course:'Course Wise Calculation',fr_student:'Student Wise Calculation',
 fe_course:'Course Wise Calculation',fe_rpa:'Receipt, Payment & Adjustment',fe_rpa_manage:'Manage Receipt, Payment & Adjustment',fe_student:'Student Wise Calculation',fe_summary:'Summary Report',
 head_add:'Add Head Information',head_manage:'Manage Head',setup_all:'Bank Setup (All-in-One)',bname_add:'Add Bank',bname_manage:'Manage Bank',bbr_add:'Add Bank Branch',bbr_manage:'Manage Bank Branch',bank_add:'Add Bank Account Information',bank_manage:'Manage Bank Account'};
let idx='<!DOCTYPE html>\n<html lang="en"><head><meta charset="utf-8"><title>Ums › Design</title></head>\n<body style="font-family:sans-serif;padding:30px 40px;line-height:1.9">\n<h2>Ums › Design</h2>\n';
for(const g in GROUPS){ idx+='<h3>'+g.replace(/-/g,' ')+'</h3>\n<ul>\n'; for(const k in GROUPS[g]) idx+='<li><a href="'+PAGES[k]+'">'+names[k].replace(/&/g,'&amp;')+'</a></li>\n'; idx+='</ul>\n'; }
fs.writeFileSync(path.join(OUT,'index.html'),idx+'</body></html>\n');
fs.writeFileSync(path.join(OUT,'..','..','route-map.json'),JSON.stringify(PAGES));
console.log(Object.keys(PAGES).length+' pages');
