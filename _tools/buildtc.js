// Downloads-এর একক Test Case ফাইল → Erp/Testcase/<Group>/<Page>.html (Design-এর মতো) + All.html + index.html
// node _tools/buildtc.js "<path>/v5_Franchise_Test_Cases.html" Erp/Testcase
const fs=require('fs'),path=require('path');
const [SRC,OUT]=process.argv.slice(2);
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
  ForFranchisor:{label:'For Franchisor',pages:[
    ['ReceiptPaymentAdjustment','Receipt, Payment & Adjustment',['FRE'],'ReceiptPaymentAdjustment'],
    ['ManageReceiptPaymentAdjustment','Manage Receipt, Payment & Adjustment',['FRM'],'ManageReceiptPaymentAdjustment'],
    ['MoneyReceiptPrint','Money Receipt Print',['MRP'],'ReceiptPaymentAdjustment'],
    ['SummaryReport','Summary Report',['SUM','RPT'],'SummaryReport'],
    ['CourseWiseCalculation','Course Wise Calculation',['RPT'],'CourseWiseCalculation'],
    ['StudentWiseCalculation','Student Wise Calculation',['RPT'],'StudentWiseCalculation']]},
  ForFranchisee:{label:'For Franchisee',pages:[
    ['ReceiptPaymentAdjustment','Receipt, Payment & Adjustment',['FEE'],'ReceiptPaymentAdjustment'],
    ['ManageReceiptPaymentAdjustment','Manage Receipt, Payment & Adjustment',['FEM'],'ManageReceiptPaymentAdjustment'],
    ['MoneyReceiptPrint','Money Receipt Print',['MRP'],'ReceiptPaymentAdjustment'],
    ['SummaryReport','Summary Report',['SUM','RPT'],'SummaryReport'],
    ['CourseWiseCalculation','Course Wise Calculation',['RPT'],'CourseWiseCalculation'],
    ['StudentWiseCalculation','Student Wise Calculation',['RPT'],'StudentWiseCalculation']]}
};
const esc=t=>t.replace(/&/g,'&amp;');
const count=codes=>{ const raw=s.slice(s.indexOf('const RAW_ALL=['),s.indexOf('\n];',s.indexOf('const RAW_ALL=['))); return codes.reduce((n,c)=>n+(raw.match(new RegExp("^\\['"+c+"',",'gm'))||[]).length,0); };
function page(rel,label,codes,designRel){
  let h=s;
  if(codes) h=h.replace('<script>\nconst F=','<script>window.TC_PAGE='+JSON.stringify({codes})+';</script>\n<script>\nconst F=');
  h=h.replace(/<title>[^<]*<\/title>/,'<title>'+esc(label)+' · Erp Testcase</title>');
  h=h.replace(/(<h1>Test Case Document — Franchise Calculation \(V4\))<\/h1>/,'$1'+(codes?' · '+esc(label):'')+'</h1>');
  const nav='<div class="sub" style="margin-top:4px"><a href="'+(rel.includes('/')?'../':'./')+'">Erp › Testcase</a>'+
    (designRel?' · Design: <a href="'+(rel.includes('/')?'../':'')+'../Design/'+designRel+'">'+designRel.replace(/\.html$/,'')+'</a>':'')+'</div>';
  h=h.replace(/(<div class="sub">Student › [^<]*<\/div>)/,'$1\n    '+nav);
  if(codes && !h.includes('window.TC_PAGE=')) throw 'TC_PAGE not injected';
  fs.mkdirSync(path.dirname(path.join(OUT,rel)),{recursive:true}); fs.writeFileSync(path.join(OUT,rel),h);
}
const MAP={};
for(const g in GROUPS) for(const [file,label,codes,design] of GROUPS[g].pages){
  const rel=g+'/'+file+'.html'; MAP[rel]=codes; page(rel,GROUPS[g].label+' › '+label,codes,g+'/'+design+'.html'); }
page('All.html','সব Test Case',null,null);
let idx='<!DOCTYPE html>\n<html lang="en"><head><meta charset="utf-8"><title>Erp › Testcase</title></head>\n<body style="font-family:sans-serif;padding:30px 40px;line-height:1.9">\n<h2>Erp › Testcase</h2>\n<p><a href="All.html">সব Test Case একসাথে</a> ('+count(['FRE','FEE','FRM','FEM','SUM','RPT','MRP'])+')</p>\n';
for(const g in GROUPS){ idx+='<h3>'+GROUPS[g].label+'</h3>\n<ul>\n'; for(const [file,label,codes] of GROUPS[g].pages) idx+='<li><a href="'+g+'/'+file+'.html">'+esc(label)+'</a> ('+count(codes)+')</li>\n'; idx+='</ul>\n'; }
fs.writeFileSync(path.join(OUT,'index.html'),idx+'</body></html>\n');
console.log(Object.keys(MAP).length+' pages + All.html');
