// 404.html: পুরনো লিংক → এখনকার পাতার ফাইল · বাকি …/Student/… → ?p=<path> (Testcase)
// node _tools/make404.js   (build.js চালানোর পরে, repo-র root থেকে)
const fs=require('fs');
const NOW=JSON.parse(fs.readFileSync('route-map.json','utf8'));            // build.js লেখে
const HY=JSON.parse(fs.readFileSync('_tools/old-hyphen-map.json','utf8'));  // আগের hyphen-যুক্ত নাম
const ST={fr_rpa:'/Student/FranchisorTransaction/Create',fr_rpa_manage:'/Student/FranchisorTransaction/Index',fr_summary:'/Student/FranchisorCalculation/Summary',fr_course:'/Student/FranchisorCalculation/CourseWise',fr_student:'/Student/FranchisorCalculation/StudentWise',
 fe_course:'/Student/FranchiseeCalculation/CourseWiseCalculation',fe_rpa:'/Student/FranchiseeReceive/Create',fe_rpa_manage:'/Student/FranchiseeReceive/Index',fe_student:'/Student/FranchiseeCalculation/StudentWiseCalculation',fe_summary:'/Student/FranchiseeCalculation/SummaryReport',
 head_add:'/Student/FranchiseHead/Create',head_manage:'/Student/FranchiseHead/Index',bname_add:'/Student/FranchiseBank/Create',bname_manage:'/Student/FranchiseBank/Index',bbr_add:'/Student/FranchiseBankBranch/Create',bbr_manage:'/Student/FranchiseBankBranch/Index',bank_add:'/Student/FranchiseBankAccount/Create',bank_manage:'/Student/FranchiseBankAccount/Index',setup_all:'/Student/FranchiseBankSetup/Index'};
// আগের Testcase path (/…/Testcase/Student/…) → এখনকার Testcase পাতার ফাইল
const T={"/student/franchisortransaction/create":"ForFranchisor/ReceiptPaymentAdjustment.html","/student/franchisortransaction/index":"ForFranchisor/ManageReceiptPaymentAdjustment.html","/student/franchiseereceive/create":"ForFranchisee/ReceiptPaymentAdjustment.html","/student/franchiseereceive/index":"ForFranchisee/ManageReceiptPaymentAdjustment.html","/student/franchisorcalculation/summary":"ForFranchisor/SummaryReport.html","/student/franchiseecalculation/summaryreport":"ForFranchisee/SummaryReport.html","/student/franchisorcalculation/coursewise":"ForFranchisor/CourseWiseCalculation.html","/student/franchisorcalculation/studentwise":"ForFranchisor/StudentWiseCalculation.html","/student/franchiseecalculation/coursewisecalculation":"ForFranchisee/CourseWiseCalculation.html","/student/franchiseecalculation/studentwisecalculation":"ForFranchisee/StudentWiseCalculation.html","/student/franchisemoneyreceipt/print":"ForFranchisor/MoneyReceiptPrint.html"};
const D={}; for(const k in NOW){ D[ST[k].toLowerCase()]=NOW[k]; D['/'+HY[k].toLowerCase()]=NOW[k]; }
const h=`<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8"><title>Page not found</title>
<script>
(function(){
  var p=location.pathname;
  // আগের Design লিংক (/Ums|Erp/Design/Student/… বা hyphen-যুক্ত ফাইল) → এখনকার পাতার ফাইল
  var D=${JSON.stringify(D)};
  var d=p.search(/\\/(ums|erp)\\/design\\//i);
  if(d>=0){ var f=D[p.slice(d+11).replace(/\\/+$/,"").toLowerCase()]; if(f){ location.replace(p.slice(0,d)+"/Erp/Design/"+f+location.hash); return; } }
  var tc=p.search(/\\/(ums|erp)\\/testcase\\//i);
  var T=${JSON.stringify(T)};
  if(tc>=0){ var tf=T[p.slice(tc+13).replace(/\\/+$/,"").toLowerCase()]; if(tf){ location.replace(p.slice(0,tc)+"/Erp/Testcase/"+tf+location.hash); return; } }
  // আগের Ums-Design / Ums-Testcase folder → Erp/Design, Erp/Testcase
  var o=p.match(/^\\/ums-(design|testcase)(\\/.*)?$/i);
  if(o){ location.replace("/Erp/"+(o[1].toLowerCase()==="design"?"Design":"Testcase")+(o[2]||"/")+location.search+location.hash); return; }
  // Ums folder এখন Erp: /Ums/… → /Erp/…
  var u=p.search(/\\/ums(\\/|$)/i);
  if(u===0){ location.replace("/Erp"+p.slice(4)+location.search+location.hash); return; }
  // Testcase ও অন্যরা: …/Student/… → ?p=<path>
  var i=p.search(/\\/student\\//i);
  if(i>=0) location.replace(p.slice(0,i+1)+"?p="+encodeURIComponent(p.slice(i))+location.hash);
})();
</script></head>
<body style="font-family:sans-serif;padding:40px">Page not found.</body></html>
`;
fs.writeFileSync('404.html',h); fs.unlinkSync('route-map.json'); console.log('404.html: '+Object.keys(D).length+' old links');
