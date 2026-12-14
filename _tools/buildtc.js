// Downloads-এর একক Test Case ফাইল → Erp/Testcase/<Group>/<Page>.html (Design-এর মতো) + All.html + index.html
// node _tools/buildtc.js "<path>/v5_Franchise_Test_Cases.html" Erp/Testcase "<path>/v5_Franchise_Calculation_Design.html"
// UMS-এর মতো navbar + menu sidebar (_tools/tcshell.js) · version Design-এর VC_VERSIONS থেকে (দুটো একই)
const fs=require('fs'),path=require('path');
const [SRC,OUT,DESIGN]=process.argv.slice(2);
const SH=require("./tcshell.js");
const ds=fs.readFileSync(DESIGN,"utf8");
const va=ds.indexOf("const VC_VERSIONS = ["), vb=ds.indexOf("\n];",va); if(va<0||vb<0) throw "VC_VERSIONS not found";
const VERSIONS=eval(ds.slice(va+"const VC_VERSIONS = ".length,vb+3)); const VER=(ds.match(/let VC_CURRENT='([^']+)'/)||[])[1]; if(!VER) throw "VC_CURRENT not found";
let s=fs.readFileSync(SRC,'utf8');
// ১. পুরনো path-router script বাদ (এখন পাতা = ফাইল)
s=s.replace(/<script>\s*\/\* V5 · Menu অনুযায়ী UMS-এর মতো path[\s\S]*?<\/script>\s*/,'');
if(s.includes('const BYPATH')) throw 'tc router not removed';
// ২. পাতার Menu code অনুযায়ী RAW ও M ছাঁকা
const a=s.indexOf('const RAW=['); if(a<0) throw 'RAW not found';
const b=s.indexOf('\n];',a); if(b<0) throw 'RAW end not found';
s=s.slice(0,a)+'const RAW_ALL=['+s.slice(a+'const RAW=['.length,b+3)+
  '\n// পাতা অনুযায়ী: শুধু এই পাতার Menu-র Test Case (TC ID আগের মতোই থাকে)\n'+
  'const RAW=window.TC_PAGE?RAW_ALL.filter(r=>TC_PAGE.codes.includes(r[0])):RAW_ALL;\n'+
  'if(window.TC_PAGE) Object.keys(M).forEach(k=>{ if(!TC_PAGE.codes.includes(k)) delete M[k]; });'+s.slice(b+3);
const GROUPS={
  ForFranchisee:{label:'For Franchisee',pages:[
    ['CourseWiseCalculation','Course Wise Calculation',['RPT'],'CourseWiseCalculation'],
    ['ReceiptPaymentAdjustment','Receipt, Payment & Adjustment',['FEE'],'ReceiptPaymentAdjustment'],
    ['ManageReceiptPaymentAdjustment','Manage Receipt, Payment & Adjustment',['FEM'],'ManageReceiptPaymentAdjustment'],
    ['MoneyReceiptPrint','Money Receipt Print',['MRP'],'ReceiptPaymentAdjustment'],
    ['StudentWiseCalculation','Student Wise Calculation',['RPT'],'StudentWiseCalculation'],
    ['SummaryReport','Summary Report',['SUM','RPT'],'SummaryReport']]},
  ForFranchisor:{label:'For Franchisor',pages:[
    ['ReceiptPaymentAdjustment','Receipt, Payment & Adjustment',['FRE'],'ReceiptPaymentAdjustment'],
    ['ManageReceiptPaymentAdjustment','Manage Receipt, Payment & Adjustment',['FRM'],'ManageReceiptPaymentAdjustment'],
    ['MoneyReceiptPrint','Money Receipt Print',['MRP'],'ReceiptPaymentAdjustment'],
    ['SummaryReport','Summary Report',['SUM','RPT'],'SummaryReport'],
    ['CourseWiseCalculation','Course Wise Calculation',['RPT'],'CourseWiseCalculation'],
    ['StudentWiseCalculation','Student Wise Calculation',['RPT'],'StudentWiseCalculation']]},
  Setup:{label:'Setup',pages:[
    ['HeadBankSetup','Head ও Bank Account Setup',['SET'],'BankAccountSetup/AddBank']]},
  Common:{label:'সব পাতা',pages:[
    ['MenuCopy','Menu ও Copy',['GEN'],'ForFranchisor/ReceiptPaymentAdjustment']]}
};
const esc=t=>t.replace(/&/g,'&amp;');
const count=codes=>{ const raw=s.slice(s.indexOf('const RAW_ALL=['),s.indexOf('\n];',s.indexOf('const RAW_ALL=['))); return codes.reduce((n,c)=>n+(raw.match(new RegExp("^\\['"+c+"',",'gm'))||[]).length,0); };
function page(rel,label,codes,designRel){
  let h=s.replace(/<span id="tcVer">[^<]*<\/span>/,'<span id="tcVer">'+VER+'</span>');
  const prefix=rel.includes('/')?'../':'';
  h=h.replace('</style>','</style>\n'+SH.CSS);
  if(!h.includes('<body>\n<div class="page">')) throw 'body/page not found';
  h=h.replace('<body>\n<div class="page">','<body class="ums-shell">\n'+SH.open(prefix,codes?rel.replace(/\.html$/,''):'All',designRel?prefix+'../Design/'+designRel:'',VER)+'<div class="page">');
  h=h.replace('<script>\nconst F=',SH.CLOSE+'<script>\nconst F=');
  h=h.replace('</body>',SH.script(VERSIONS,VER)+'</body>');
  if(codes) h=h.replace('<script>\nconst F=','<script>window.TC_PAGE='+JSON.stringify({codes})+';</script>\n<script>\nconst F=');
  h=h.replace(/<title>[^<]*<\/title>/,'<title>'+esc(label)+' · Erp Testcase</title>');
  h=h.replace(/(<h1>Test Case Document — Franchise Calculation \(V4\))<\/h1>/,'$1'+(codes?' · '+esc(label):'')+'</h1>');
  if(codes && !h.includes('window.TC_PAGE=')) throw 'TC_PAGE not injected';
  fs.mkdirSync(path.dirname(path.join(OUT,rel)),{recursive:true}); fs.writeFileSync(path.join(OUT,rel),h);
}
const MAP={};
for(const g in GROUPS) for(const [file,label,codes,design] of GROUPS[g].pages){
  const rel=g+'/'+file+'.html'; MAP[rel]=codes; page(rel,GROUPS[g].label+' › '+label,codes,(design.includes('/')?design:g+'/'+design)+'.html'); }
page('All.html','All Test Case',null,null);
{ const head=s.slice(0,s.indexOf('<body>')).replace('</style>','</style>\n'+SH.CSS).replace(/<title>[^<]*<\/title>/,'<title>Student Home Page · Erp Testcase</title>');
  const html=head+'<body class="ums-shell">\n'+SH.open('../','Student','',VER)+'<div class="stu-jumbo"><h1>Student Area</h1></div><div class="stu-foot">&copy; '+new Date().getFullYear()+' - UMS DEV</div>\n'+SH.CLOSE+SH.script(VERSIONS,VER)+((s.match(/<script>\s*\/\* Copy সুবিধা[\s\S]*?<\/script>/)||[''])[0])+'</body>\n</html>\n';
  fs.mkdirSync(path.join(OUT,'Student'),{recursive:true}); fs.writeFileSync(path.join(OUT,'Student','index.html'),html); }
// index: compact · দুই group পাশাপাশি card, সংখ্যা ডানে (user চেয়েছেন)
let idx='<!DOCTYPE html>\n<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Erp › Testcase</title>\n<style>'+
  'body{font:14px/1.4 "Segoe UI",Arial,sans-serif;margin:0;padding:18px 22px;color:#1f2937;background:#f5f7fa}'+
  'h2{font-size:18px;margin:0 0 4px}.meta{color:#6b7280;font-size:12.5px;margin-bottom:12px}a{color:#1d4ed8;text-decoration:none}a:hover{text-decoration:underline}'+
  '.grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(280px,360px));gap:12px}'+
  '.card{background:#fff;border:1px solid #e3e8ef;border-radius:6px;overflow:hidden}.card h3{font-size:13px;margin:0;padding:7px 12px;background:#2c3e50;color:#fff}'+
  '.card a.row{display:flex;justify-content:space-between;gap:10px;padding:5px 12px;border-top:1px solid #f0f2f5;color:#1f2937}.card a.row:first-of-type{border-top:0}.card a.row:hover{background:#eef4ff;text-decoration:none}'+
  '.n{color:#6b7280;font-variant-numeric:tabular-nums}.all{margin-bottom:12px;max-width:360px}.all a.row{font-weight:600}'+
  '</style></head>\n<body>\n<h2>Erp › Testcase</h2>\n<div class="meta">Version '+VER+' · <a href="Student/">Student Area</a></div>\n'+
  '<div class="card all"><a class="row" href="All.html"><span>All Test Case</span><span class="n">'+count(['FRE','FEE','FRM','FEM','SUM','RPT','MRP','SET','GEN'])+'</span></a></div>\n<div class="grid">\n';
for(const g in GROUPS){ idx+='<div class="card"><h3>'+GROUPS[g].label+'</h3>\n'; for(const [file,label,codes] of GROUPS[g].pages) idx+='<a class="row" href="'+g+'/'+file+'.html"><span>'+esc(label)+'</span><span class="n">'+count(codes)+'</span></a>\n'; idx+='</div>\n'; }
idx+='</div>\n';
fs.writeFileSync(path.join(OUT,'index.html'),idx+'</body></html>\n');
console.log(Object.keys(MAP).length+' pages + All.html');
