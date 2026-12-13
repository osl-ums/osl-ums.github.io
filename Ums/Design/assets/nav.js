window.UMS_PAGES={"fr_rpa":"For-Franchisor/Receipt-Payment-Adjustment.html","fr_rpa_manage":"For-Franchisor/Manage-Receipt-Payment-Adjustment.html","fr_summary":"For-Franchisor/Summary-Report.html","fr_course":"For-Franchisor/Course-Wise-Calculation.html","fr_student":"For-Franchisor/Student-Wise-Calculation.html","fe_course":"For-Franchisee/Course-Wise-Calculation.html","fe_rpa":"For-Franchisee/Receipt-Payment-Adjustment.html","fe_rpa_manage":"For-Franchisee/Manage-Receipt-Payment-Adjustment.html","fe_student":"For-Franchisee/Student-Wise-Calculation.html","fe_summary":"For-Franchisee/Summary-Report.html","head_add":"Head-Setup/Add-Head-Information.html","head_manage":"Head-Setup/Manage-Head.html","setup_all":"Bank-Account-Setup/Bank-Setup-All-in-One.html","bname_add":"Bank-Account-Setup/Add-Bank.html","bname_manage":"Bank-Account-Setup/Manage-Bank.html","bbr_add":"Bank-Account-Setup/Add-Bank-Branch.html","bbr_manage":"Bank-Account-Setup/Manage-Bank-Branch.html","bank_add":"Bank-Account-Setup/Add-Bank-Account-Information.html","bank_manage":"Bank-Account-Setup/Manage-Bank-Account.html"};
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
