// цель «клик по телефону» для Яндекс Метрики и Google Analytics
document.addEventListener('click',e=>{const a=e.target.closest('a[href^="tel:"]');if(!a)return;
if(window.ym&&window.YM_ID)ym(window.YM_ID,'reachGoal','phone_click');
if(window.gtag)gtag('event','phone_click',{link_url:a.href});});
