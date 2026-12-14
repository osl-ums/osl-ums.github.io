window.UMS_PAGES={"student_home":"Student/index.html","fe_course":"ForFranchisee/CourseWiseCalculation.html","fe_rpa":"ForFranchisee/ReceiptPaymentAdjustment.html","fe_rpa_manage":"ForFranchisee/ManageReceiptPaymentAdjustment.html","fe_student":"ForFranchisee/StudentWiseCalculation.html","fe_summary":"ForFranchisee/SummaryReport.html","head_add":"HeadSetup/AddHeadInformation.html","head_manage":"HeadSetup/ManageHead.html","bname_add":"BankAccountSetup/AddBank.html","bname_manage":"BankAccountSetup/ManageBank.html","bbr_add":"BankAccountSetup/AddBankBranch.html","bbr_manage":"BankAccountSetup/ManageBankBranch.html","bank_add":"BankAccountSetup/AddBankAccountInformation.html","bank_manage":"BankAccountSetup/ManageBankAccount.html","setup_all":"BankAccountSetup/BankSetupAllInOne.html","fr_rpa":"ForFranchisor/ReceiptPaymentAdjustment.html","fr_rpa_manage":"ForFranchisor/ManageReceiptPaymentAdjustment.html","fr_summary":"ForFranchisor/SummaryReport.html","fr_course":"ForFranchisor/CourseWiseCalculation.html","fr_student":"ForFranchisor/StudentWiseCalculation.html"};
/* ফাইল-ভিত্তিক navigation: প্রতিটি পাতা নিজের মেন্যু খোলে · sidebar-এর মেন্যু অন্য পাতার .html-এ যায়
   · navbar/sidebar-এর "Student" → Student/ (ums-3-এর /Student-এর মতো Student Area পাতা) */
(function(){
  const P=window.UMS_PAGES, ME=window.UMS_PAGE;
  const clean=u=>u.split('#')[0].split('?')[0];
  const here=clean(location.href);
  const root=new URL('../', here);                      // …/Erp/Design/
  const urlOf=k=>k==='student_home'? new URL('Student/', root).href : new URL(P[k], root).href;
  const same=(a,b)=>a.replace(/index\.html$/,'')===b.replace(/index\.html$/,'');
  const links=document.querySelectorAll('.submenu[data-menu]');
  // ১. "Student" (navbar-এর প্রথম মডিউল আর sidebar-এর শিরোনাম) → Student Area
  const stuLinks=[document.querySelector('.modnav a'), document.querySelector('.menu-group > .mg-head')].filter(Boolean);
  stuLinks.forEach(el=>{
    if(el.tagName==='A'){ el.removeAttribute('href'); el.dataset.href=urlOf('student_home'); }   // href থাকলে Chrome-এ লেখা mouse দিয়ে mark করা যায় না · click-এই পাতা বদলায়
    el.style.cursor='pointer';
    el.addEventListener('click',e=>{ e.preventDefault(); if(!same(urlOf('student_home'),here)) location.href=urlOf('student_home'); });
  });
  if(stuLinks[0] && stuLinks[0].tagName==='A') stuLinks[0].classList.add('active');   // সব পাতাই Student module-এর
  if(ME==='student_home'){
    // ২ক. Student Area: কোনো মেন্যু active নয় · মাঝে বড় "Student Area" (ums-3-এর Student Home Page-এর মতো)
    links.forEach(a=>a.classList.remove('active'));
    const main=document.querySelector('main.content');
    [...main.children].forEach(c=>c.style.display='none');
    const st=document.createElement('style');
    st.textContent='.stu-jumbo{background:#eee;padding:48px 30px;margin:0 0 30px}.stu-jumbo h1{margin:20px 0 10px;text-align:center;font-size:63px;font-weight:500;color:#333;line-height:1.1}'+
      '.stu-foot{border-top:1px solid #eee;margin-top:40px;padding-top:20px;text-align:center;color:#333;font-size:14px}';
    document.head.appendChild(st);
    main.insertAdjacentHTML('beforeend','<div class="stu-jumbo"><h1>Student Area</h1></div><div class="stu-foot">&copy; '+new Date().getFullYear()+' - UMS DEV</div>');
  } else {
    // ২খ. নিজের মেন্যু খোলো (design-এর নিজস্ব click handler দিয়ে)
    const mine=document.querySelector('.submenu[data-menu="'+ME+'"]');
    if(mine){ const pd=mine.closest('.pd-body'); if(pd) pd.style.display=''; mine.click(); }
  }
  // ৩. sidebar: href নয় (তাহলে লেখা mark করা যায় না) · data-href রাখো, click → সেই ফাইলে যাও
  links.forEach(a=>{ const k=a.getAttribute('data-menu'); if(!P[k]) return; a.removeAttribute('href'); a.dataset.href=urlOf(k);
    a.addEventListener('click',e=>{ if(k===ME && same(urlOf(k),here)) return; e.preventDefault(); e.stopImmediatePropagation(); location.href=urlOf(k); },true); });
  // ৪. পাতার ভেতরে মেন্যু বদলালে (Edit → Add form, Course → Student) address bar-এ ঐ পাতার ফাইল
  let t; new MutationObserver(()=>{ clearTimeout(t); t=setTimeout(()=>{
    const a=document.querySelector('.submenu.active[data-menu]'); if(!a) return; const k=a.getAttribute('data-menu');
    if(P[k] && !same(urlOf(k),clean(location.href))){ try{ history.replaceState(null,'',urlOf(k)); }catch(e){} }
  },0); }).observe(document.querySelector('.sidebar'),{subtree:true,attributes:true,attributeFilter:['class']});
  // ৫. Design → ঐ মেন্যুর Testcase (navbar-এ '🧪 Test Case') · যে পাতার Test Case নেই সেখানে দেখায় না
  const TCP={fr_course:'ForFranchisor/CourseWiseCalculation',fr_rpa:'ForFranchisor/ReceiptPaymentAdjustment',fr_rpa_manage:'ForFranchisor/ManageReceiptPaymentAdjustment',fr_student:'ForFranchisor/StudentWiseCalculation',fr_summary:'ForFranchisor/SummaryReport',
    fe_course:'ForFranchisee/CourseWiseCalculation',fe_rpa:'ForFranchisee/ReceiptPaymentAdjustment',fe_rpa_manage:'ForFranchisee/ManageReceiptPaymentAdjustment',fe_student:'ForFranchisee/StudentWiseCalculation',fe_summary:'ForFranchisee/SummaryReport',
    head_add:'Setup/HeadBankSetup',head_manage:'Setup/HeadBankSetup',bname_add:'Setup/HeadBankSetup',bname_manage:'Setup/HeadBankSetup',bbr_add:'Setup/HeadBankSetup',bbr_manage:'Setup/HeadBankSetup',bank_add:'Setup/HeadBankSetup',bank_manage:'Setup/HeadBankSetup',setup_all:'Setup/HeadBankSetup'};
  const chip=document.getElementById('vcChip');
  if(chip){ const tl=document.createElement('a'); tl.id='tcLink'; tl.textContent='🧪 Test Case'; tl.title='এই মেন্যুর Test Case';
    tl.style.cssText='display:none;align-items:center;gap:6px;background:rgba(255,255,255,.1);border:1px solid rgba(255,255,255,.22);color:#fff;border-radius:8px;padding:5px 10px;margin-right:10px;text-decoration:none;font-size:13px;font-weight:600';
    chip.parentNode.insertBefore(tl,chip);
    const setTc=()=>{ const a=document.querySelector('.submenu.active[data-menu]'); const k=a?a.getAttribute('data-menu'):ME; const p=TCP[k];
      tl.style.display=p?'flex':'none'; if(p) tl.href=new URL('../Testcase/'+p+'.html',root).href; };
    setTc(); new MutationObserver(setTc).observe(document.querySelector('.sidebar'),{subtree:true,attributes:true,attributeFilter:['class']}); }
})();
