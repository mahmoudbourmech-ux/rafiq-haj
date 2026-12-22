'use strict';
(() => {
  const available=['ar','fr','en'];
  let requested=new URLSearchParams(location.search).get('lang');
  let saved=null;try{saved=localStorage.getItem('rafiq-language')}catch{}
  const lang=available.includes(requested)?requested:available.includes(saved)?saved:'ar';
  let ui={
    ar:{brand:'رفيق الحاجّ',sub:'الدليل التونسي للحج والعمرة',title:'رفيق الحاجّ التونسي | دليل الحج والعمرة',desc:'دليل تعليمي تفاعلي للحج والعمرة وفق المذهب المالكي والمرجعية الزيتونية التونسية',home:'الرئيسية',font:'تكبير الخط',fontBtn:'أ +',country:'تونس',lang:'اللغة',nav:'التنقل الرئيسي',labels:['الرئيسية','الحج','العمرة','اسأل','المراجع'],question:'؟'},
    fr:{brand:'Compagnon du pèlerin',sub:'Guide tunisien du Hajj et de la Omra',title:'Compagnon du pèlerin tunisien | Hajj et Omra',desc:'Guide interactif du Hajj et de la Omra selon le rite malékite et la tradition zitounienne tunisienne',home:'Accueil',font:'Agrandir le texte',fontBtn:'A +',country:'Tunisie',lang:'Langue',nav:'Navigation principale',labels:['Accueil','Hajj','Omra','Questions','Sources'],question:'?'},
    en:{brand:'Pilgrim Companion',sub:'Tunisian Hajj and Umrah guide',title:'Tunisian Pilgrim Companion | Hajj & Umrah',desc:'Interactive Hajj and Umrah guide based on the Maliki school and Tunisian Zaytuna tradition',home:'Home',font:'Enlarge text',fontBtn:'A +',country:'Tunisia',lang:'Language',nav:'Main navigation',labels:['Home','Hajj','Umrah','Ask','Sources'],question:'?'}
  }[lang];
  document.documentElement.lang=lang;
  document.documentElement.dir=lang==='ar'?'rtl':'ltr';
  document.title=ui.title;
  document.querySelector('meta[name="description"]').content=ui.desc;
  document.querySelector('.brand b').textContent=ui.brand;
  document.querySelector('.brand small').textContent=ui.sub;
  document.querySelector('.brand').setAttribute('aria-label',ui.home);
  document.querySelector('#size').setAttribute('aria-label',ui.font);
  document.querySelector('#size').textContent=ui.fontBtn;
  document.querySelector('.flag').setAttribute('aria-label',ui.country);
  const sel=document.querySelector('#language');sel.value=lang;sel.setAttribute('aria-label',ui.lang);
  document.querySelector('.nav').setAttribute('aria-label',ui.nav);
  document.querySelectorAll('.nav button').forEach((b,i)=>{let icon=b.querySelector('span');if(i===3)icon.textContent=ui.question;b.replaceChildren(icon,document.createTextNode(ui.labels[i]));});
  const script=document.createElement('script');
  script.src=(lang==='ar'?'app.js':'app-'+lang+'.js')+'?v=pedagogy-20261222';
  script.onerror=()=>{document.querySelector('#app').textContent=lang==='ar'?'تعذّر تحميل التطبيق. يرجى تحديث الصفحة.':lang==='fr'?'Impossible de charger le guide. Actualisez la page.':'The guide could not load. Please refresh the page.'};
  document.body.appendChild(script);
})();
