window.UMS_PAGES={"fr_rpa":"ForFranchisor/ReceiptPaymentAdjustment.html","fr_rpa_manage":"ForFranchisor/ManageReceiptPaymentAdjustment.html","fr_summary":"ForFranchisor/SummaryReport.html","fr_course":"ForFranchisor/CourseWiseCalculation.html","fr_student":"ForFranchisor/StudentWiseCalculation.html","fe_course":"ForFranchisee/CourseWiseCalculation.html","fe_rpa":"ForFranchisee/ReceiptPaymentAdjustment.html","fe_rpa_manage":"ForFranchisee/ManageReceiptPaymentAdjustment.html","fe_student":"ForFranchisee/StudentWiseCalculation.html","fe_summary":"ForFranchisee/SummaryReport.html","head_add":"HeadSetup/AddHeadInformation.html","head_manage":"HeadSetup/ManageHead.html","setup_all":"BankAccountSetup/BankSetupAllInOne.html","bname_add":"BankAccountSetup/AddBank.html","bname_manage":"BankAccountSetup/ManageBank.html","bbr_add":"BankAccountSetup/AddBankBranch.html","bbr_manage":"BankAccountSetup/ManageBankBranch.html","bank_add":"BankAccountSetup/AddBankAccountInformation.html","bank_manage":"BankAccountSetup/ManageBankAccount.html"};
/* ফাইল-ভিত্তিক navigation: প্রতিটি পাতা নিজের মেন্যু খোলে · sidebar-এর মেন্যু অন্য পাতার .html-এ যায় */
(function(){
  const P=window.UMS_PAGES, ME=window.UMS_PAGE;
  const here=location.href.split('#')[0].split('?')[0];
  const root=new URL('../', here);                      // …/Ums/Design/
  const urlOf=k=>new URL(P[k], root).href;
  const links=document.querySelectorAll('.submenu[data-menu]');
  // ১. নিজের মেন্যু খোলো (design-এর নিজস্ব click handler দিয়ে)
  const mine=document.querySelector('.submenu[data-menu="'+ME+'"]');
  if(mine){ const pd=mine.closest('.pd-body'); if(pd) pd.style.display=''; mine.click(); }
  // ২. sidebar: href বসাও, অন্য পাতায় click → সেই ফাইলে যাও
  links.forEach(a=>{ const k=a.getAttribute('data-menu'); if(!P[k]) return; a.setAttribute('href',urlOf(k));
    a.addEventListener('click',e=>{ if(k===ME && urlOf(k)===here) return; e.preventDefault(); e.stopImmediatePropagation(); location.href=urlOf(k); },true); });
  // ৩. পাতার ভেতরে মেন্যু বদলালে (Edit → Add form, Course → Student) address bar-এ ঐ পাতার ফাইল
  let t; new MutationObserver(()=>{ clearTimeout(t); t=setTimeout(()=>{
    const a=document.querySelector('.submenu.active[data-menu]'); if(!a) return; const k=a.getAttribute('data-menu');
    if(P[k] && urlOf(k)!==location.href.split('#')[0].split('?')[0]){ try{ history.replaceState(null,'',urlOf(k)); }catch(e){} }
  },0); }).observe(document.querySelector('.sidebar'),{subtree:true,attributes:true,attributeFilter:['class']});
})();
