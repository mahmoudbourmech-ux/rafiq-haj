'use strict';
const app=document.querySelector('#app');
const src={
 ministry:{name:'وزارة الشؤون الدينية التونسية',section:'دليل الحاج',url:'https://www.affaires-religieuses.tn/index.php/ar/PubRecherches/519339119'},
 umrah:{name:'وزارة الشؤون الدينية التونسية',section:'دليل المعتمر',url:'https://www.affaires-religieuses.tn/index.php/ar/pages/489085925'},
 guides:{name:'وزارة الشؤون الدينية التونسية',section:'دليل المرشدين في مناسك الحجاج والمعتمرين',url:'https://www.affaires-religieuses.tn/index.php/ar/pages/411363244'}
};
const fiqhLang="ar",fiqhIndex=2,fiqhData=window.RAFIQ_FIQH,fiqhUI=fiqhData.ui[fiqhLang];
Object.entries(fiqhData.sources).forEach(([k,r])=>{src[k]={name:r[fiqhLang][0],section:r[fiqhLang][1],url:r.url}});
const credits={
 kaaba:["Kaaba 2.JPG","Zakaryaamr (Amr Zakarya) / English Wikipedia","3.0"],
 sai:["Mas'aa3.jpg","Tahir mq","4.0"],
 mina:["Haji pilgrimage mina tent city.jpg","Seeley International","4.0"],
 arafat:["Covering the mountain - Flickr - Al Jazeera English.jpg","Omar Chatriwala / Al Jazeera English","2.0"],
 muzdalifa:["Arrived in Muzdalifah from Arafat during Hajj - Flickr - Al Jazeera English.jpg","Omar Chatriwala / Al Jazeera English","2.0"],
 jamarat:["AL Jamarat 1.JPG","Aiman titi","3.0"],
 ihram:["Hajj pilgrims - Flickr - Al Jazeera English.jpg","Omar Chatriwala / Al Jazeera English","2.0"]
};
const s=(id,title,when,category,img,lead,items,tip,refs,extra={})=>({id,title,when,category,img,lead,items,tip,refs,...extra});
const ihram=s('ihram','الإحرام والميقات','قبل دخول مكة','ركن','ihram','الإحرام هو الدخول في النسك بنية الحج أو العمرة، وليس مجرد ارتداء اللباس.', ['اغتسل استعدادًا للإحرام، واستعد بما يلائم نسكك.','تحقّق من الميقات مع مرشدك حسب مسار السفر من تونس.','انوِ النسك، ولبِّ.','اجتنب محظورات الإحرام؛ للرجل أحكام خاصة باللباس وتغطية الرأس، وللمرأة أحكامها.'],'لا تنتظر وصولك إلى الفندق إذا مررت بالميقات قبله. اتبع إعلان الميقات وتوجيه مرشدك.',['mudawana','risala'],{dua:'لَبَّيْكَ اللَّهُمَّ لَبَّيْكَ، لَبَّيْكَ لَا شَرِيكَ لَكَ لَبَّيْكَ، إِنَّ الْحَمْدَ وَالنِّعْمَةَ لَكَ وَالْمُلْكَ، لَا شَرِيكَ لَكَ.'});
const tawaf=s('tawaf','الطواف بالبيت','في المسجد الحرام','ركن في العمرة','kaaba','طُف حول الكعبة 7 أشواط، وأنت متطهّر، واجعل البيت عن يسارك.', ['ابدأ من محاذاة الحجر الأسود.','طف خارج الحِجر (حِجر إسماعيل).','كل دورة كاملة حتى موضع البداية تُحسب شوطًا.','بعد إكمال الأشواط، صلّ ركعتي الطواف، دون مزاحمة.'],'لا تزاحم الناس للوصول إلى الحجر الأسود.',['risala','tawaf']);
const sai=s('sai','السعي بين الصفا والمروة','بعد الطواف','ركن','sai','ابدأ من الصفا، وأتمّ 7 أشواط، كل ذهاب أو إياب شوط واحد. ينتهي الشوط 7 عند المروة.', ['اصعد إلى موضع الصفا واذكر الله وادعُ.','الصفا إلى المروة شوط 1، والعودة شوط 2.','واصل حتى تكمل 7 أشواط.'],'يمكنك ذكر الله بما تيسر.',['risala','tawaf']);
const trim=s('trim','الحلق أو التقصير','بعد السعي في العمرة','واجب','', 'بعد إتمام الطواف والسعي، يحلق الرجل أو يقصّر، والمرأة تقصّر من شعرها.', ['احرص على تقصير الشعر على الوجه الوارد في الفقه المالكي؛ والحلق للرجل أفضل.','لا تُقدِم على التحلل قبل استكمال المناسك المطلوبة.'],'إذا وقعت مخالفة أو كنت غير متأكد من تمام نسكك، اسأل المرشد.',['risala']);
const qudum={...tawaf,id:'qudum',title:'طواف القدوم',when:'عند دخول مكة',category:'واجب في حق من لزمه',lead:'طواف القدوم للحاج المفرد والقارن عند قدوم مكة قبل الوقوف إذا توفرت شروطه.'};
const hsai={...sai,id:'hsai',title:'سعي الحج',when:'بعد طواف القدوم'};
const mina=s('mina','يوم التروية: منى','8 ذو الحجة','من سنن الحج','mina','يتوجه الحاج إلى منى في يوم التروية استعدادًا ليوم عرفة.', ['تثبّت من نوع نسكك؛ المتمتع الذي تحلّل من عمرته يحرم للحج قبل التوجه.','التزم ببرنامج المجموعة والبعثة.','أكثر من التلبية والذكر واستعد للوقوف بعرفة.'],'عدم صعود الحافلة أو التأخر أو اختلاف البرنامج مسائل تُراجع مع المرشد، ولا تجعل التخطيط التنظيمي حكمًا شرعيًا.',['risala','ministry']);
const arafa=s('arafa','الوقوف بعرفة','9 ذو الحجة','ركن','arafat','أعظم محطات الحج. كن داخل حدود عرفة، وأقم فيها حتى تدخل ليلة النحر.', ['تثبّت من وجودك داخل حدود عرفة؛ لا يلزم صعود جبل الرحمة.','الوقوف نهارًا بعد الزوال واجب في المذهب، وإدراك جزء من ليلة النحر هو الركن.','أكثر من الدعاء والذكر والتضرع، وابق مع مجموعتك.','بعد دخول وقت الليل اتبع خطة النفرة مع المرشد.'],'تنبيه مالكي مهم: لا تغادر حدود عرفة قبل غروب الشمس. في الحالات الطارئة أو الالتباس راجع المرشد فورًا.',['arafat','khalil','risala']);
const muz=s('muz','النزول بمزدلفة','ليلة 10 ذو الحجة','واجب النزول','muzdalifa','بعد عرفة توجّه إلى مزدلفة ضمن مسار المجموعة.', ['أدِّ صلاة المغرب والعشاء بحسب توجيه المرشد وأحكام الجمع.','انزل بمزدلفة على الوجه المطلوب، واستعد للرمي.','اتبع تعليمات النفرة المعتمدة، وخصوصًا لكبار السن والمرضى.'],'المذهب يفرق بين النزول الواجب والمبيت المستحب؛ التفاصيل والأعذار يعالجها المرشد.',['risala','ministry']);
const jam=s('jam','رمي جمرة العقبة','10 ذو الحجة','واجب','jamarat','في يوم النحر يرمي الحاج جمرة العقبة وحدها ب7 حصيات متفرقات.', ['توجّه إلى منطقة الجمرات حسب التفويج.','ارمِ حصاة واحدة في كل مرة، وكبّر مع الرمي.','لا تزاحم الحجاج ولا تعرّض نفسك أو غيرك للخطر.'],'وقت الرمي والأعذار والإنابة لها تفصيل؛ التزم بمرشدك.',['risala','ministry']);
const hed=s('hed','الهدي عند لزومه','10 ذو الحجة وما بعده','بحسب النسك','', 'يجب الهدي في التمتع والقران عند تحقق شروطه، ولا يلزم المفرد لمجرد الإفراد.', ['تحقق من نوع النسك مع المرشد.','استخدم الإجراءات المعتمدة للبعثة فيما يتعلق بالهدي.','إن تعذر الهدي أو وجدت مخالفة، فاطلب بيان الحكم الخاص بك.'],'لا تخلط بين الهدي والفدية؛ لكل منهما أسباب وأحكام.',['risala','mudawana','ashur']);
const htrim={...trim,id:'htrim',title:'الحلق والتقصير',when:'يوم النحر بعد الرمي',lead:'بعد الرمي والهدي عند لزومه في الترتيب التعليمي، يحلق الرجل أو يقصّر، والمرأة تقصّر.',items:['الحلق أفضل للرجل، والتقصير يجزئه وفق أحكامه.','لا تفترض حصول التحلل الكامل بالحلق فقط.','اسأل المرشد عما يحلّ وما يبقى ممنوعًا في التحلل الأول.']};
const ifada={...tawaf,id:'ifada',title:'طواف الإفاضة',when:'بعد الوقوف بعرفة',category:'ركن',lead:'طواف الإفاضة ركن من أركان الحج. وهو 7 أشواط بالبيت بعد الوقوف بعرفة.',tip:'لا تستبدله بطواف القدوم أو طواف الوداع. وإن لم تؤدّ سعي الحج سابقًا على وجه صحيح، فأدّه بعد الإفاضة بإرشاد المرشد.'};
const tsai={...sai,id:'tsai',title:'سعي الحج بعد الإفاضة',when:'بعد طواف الإفاضة',lead:'للمتمتع سعي للحج مستقل عن سعي العمرة. ومن لم يسع للحج بعد طواف القدوم على وجه صحيح فليسع بعد طواف الإفاضة.'};
const days=s('days','أيام التشريق بمنى','11–13 ذو الحجة','من واجبات الحج','jamarat','يرمي الحاج الجمرات الثلاث في أيام التشريق، ويبيت بمنى على الوجه المطلوب.', ['في كل يوم: الصغرى، ثم الوسطى، ثم العقبة.','7 حصيات لكل جمرة.','من أراد التعجل فليتحقق من شروطه وتوقيته مع المرشد.'],'راعي التفويج، ولا تجازف في الازدحام. حالات العجز والنيابة تحتاج سؤالًا خاصًا.',['risala','ministry']);
const wada={...tawaf,id:'wada',title:'طواف الوداع',when:'عند مغادرة مكة',category:'مندوب عند المالكية',lead:'عند الاستعداد لمغادرة مكة يُشرع طواف الوداع، وهو عند المالكية مندوب وليس ركنًا من الحج.',tip:'أحكام الأعذار والحيض والتأخر بعد الوداع تُسأل عنها البعثة.'};
let mode=localStorage.getItem('rafiq-mode')||'ifrad'; const modes={ifrad:'الإفراد',tamattu:'التمتع',qiran:'القران'};
const getSteps=k=>k==='umrah'?[ihram,tawaf,sai,trim]:mode==='tamattu'?[{...ihram,id:'tihram',title:'الإحرام بالعمرة أولًا'}, {...tawaf,id:'ttawaf'}, {...sai,id:'tsai0'}, {...trim,id:'ttrim'}, {...ihram,id:'hajj_ihram',title:'الإحرام بالحج من مكة',when:'قبل التوجه إلى منى',lead:'بعد التحلل من العمرة، يحرم المتمتع بالحج من موضع إقامته في مكة وفق أحكام النسك.',items:['انوِ الحج ولبّ.','استعد للتوجه إلى منى.','راجع أحكام الهدي مع مرشدك.']},mina,arafa,muz,jam,hed,htrim,ifada,tsai,days,wada]:[ {...ihram,lead:mode==='qiran'?'يدخل القارن في نسك الحج والعمرة معًا، ويبقى على إحرامه حتى التحلل في الحج.':'يدخل المفرد في نسك الحج وحده، ويبقى على إحرامه حتى التحلل في الحج.'},qudum,hsai,mina,arafa,muz,jam,...(mode==='qiran'?[hed]:[]),htrim,ifada,days,wada];
const faq=[
 ['ما هي أركان الحج عند المالكية؟','أركان الحج 4: الإحرام، والوقوف بعرفة، وطواف الإفاضة، والسعي بين الصفا والمروة. وفي الركن المتعلق بعرفة يلزم إدراك جزء من ليلة النحر.','اركان حج فرض ركن','khalil','arafat'],
 ['ما أركان العمرة؟','أركانها الإحرام والطواف والسعي. والحلق أو التقصير من واجبات النسك بعد ذلك.','اركان عمرة فرض ركن','khalil','risala'],
 ['ما الفرق بين الإفراد والتمتع والقران؟','الإفراد: حج وحده. التمتع: عمرة في أشهر الحج ثم تحلل ثم حج في العام نفسه، وفق شروطه. القران: الجمع بين الحج والعمرة في إحرام واحد. الإفراد أفضل في المشهور المالكي؛ وقد يلزم التمتع والقارن هدي وفق شروطه.','افراد تمتع قران انواع نسك افض','mudawana','risala'],
 ['كم عدد أشواط الطواف؟','7 أشواط كاملة، يبدأ كل شوط من محاذاة الحجر الأسود، والكعبة عن يسارك. الطواف يكون خارج الحِجر.','عدد طواف شوط اشواط حجر كعبه','risala'],
 ['كم عدد أشواط السعي؟','7 أشواط، من الصفا إلى المروة شوط، والرجوع شوط آخر. يبدأ السعي بالصفا وينتهي بالمروة.','عدد سعي شوط اشواط صفا مروه','risala','tawaf'],
 ['هل أصعد جبل الرحمة يوم عرفة؟','لا يشترط صعود جبل الرحمة؛ يصح الوقوف داخل حدود عرفة. احرص على إدراك جزء من ليلة النحر وفق المذهب المالكي.','جبل رحمة عرفه عرفة صعود الوقوف غروب ليل','arafat','khalil'],
 ['هل أغادر عرفة قبل غروب الشمس؟','لا تغادر عرفة قبل دخول الليل؛ إدراك جزء من ليلة النحر ركن في المذهب المالكي. عند الضرورة استشر المرشد فورًا.','غروب شمس مغادرة عرفة عرفه ليل','arafat','khalil'],
 ['ماذا أقول عند الإحرام؟','تنوِ النسك الذي تريد وتلبّي. نص التلبية موجود في صفحة الإحرام؛ ولا يقتصر الإحرام على ارتداء الثياب.','تلبيه احرام نيه نية لبيك ميقات','mudawana','risala'],
 ['هل تقصر المرأة شعرها أم تحلقه؟','المرأة تقصّر من شعرها ولا تحلقه للنسك. أما الرجل فالحلق في حقه أفضل والتقصير يجزئه وفق أحكامه.','امرأة المراه المرأة شعر تقصير حلاق حلق','risala'],
 ['هل يلزم الهدي لكل حاج؟','ليس على المفرد هدي لمجرد الإفراد. المتمتع والقارن من غير أهل مكة يلزمهما الهدي عند تحقق شروطه. الأحوال الخاصة تحتاج سؤال المرشد.','هدي دم ذبح تمتع قران','risala','ashur'],
 ['هل طواف الوداع ركن؟','طواف الوداع مندوب عند المالكية، وليس من أركان الحج. وهو غير طواف الإفاضة.','وداع طواف مندوب سنة','risala','khalil'],
 ['ما حكم السعي قبل الطواف؟','من شروط صحة السعي في المذهب المالكي أن يتقدمه طواف معتبر. إذا حدث ذلك في واقع نسكك راجع المرشد لتحديد الإجراء.','سعي قبل طواف تقديم','tawaf'],
 ['كيف أستعد من تونس؟','اطلع على موعد وإجراءات رحلتك من الوزارة والبعثة، وجهّز الوثائق والاحتياجات الأساسية واحضر الدروس التوعوية.','تونس وثائق سفر جواز ترشح تجهيز استعداد','ministry','guides']
];
const baseFaqCount=faq.length;
faq.push(...[...fiqhData.women,...fiqhData.general].map(r=>[r[fiqhIndex][0],r[fiqhIndex][1],r[fiqhIndex].join(' '),...r[1]]));
const checklist=['جواز السفر والوثائق المطلوبة','التأكد من برنامج السفر والميقات مع المرشد','بطاقة تعريف الحاج وبيانات الإقامة','أرقام المرشد والمرافق والبعثة','ملابس الإحرام والاحتياجات الشخصية','الأدوية الموصوفة بالتنسيق مع طبيبك','حضور درس توعوي في الحج أو العمرة','التعرف على نوع النسك قبل السفر'];
const load=(k,v)=>{try{return JSON.parse(localStorage.getItem('rafiq-'+k))??v}catch{return v}};
const save=(k,v)=>{try{localStorage.setItem('rafiq-'+k,JSON.stringify(v))}catch{}};
let active='home',detail=null,progress=load('progress',{}),checks=load('checks',[]),quizI=0,quizA=-1,quizScore=0;
const ar=n=>String(n);
const safe=str=>String(str).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const image=(i,alt='',cl='')=>i?'<img '+(cl?'class="'+cl+'" ':'')+'src="'+i+'.jpg" alt="'+safe(alt)+'" loading="lazy">':'';
const back=(page,label='رجوع')=>'<button class="outline back" data-page="'+page+'">↶ '+label+'</button>';
const refs=keys=>pedRefs(keys);
const note='<div class="notice">هذا نموذج تعليمي مقترح على المذهب المالكي. الحالات الفردية تُعرض على المرشد، والتنظيمات تؤخذ من البعثة الرسمية.</div>';
const nav=()=>document.querySelectorAll('.nav button').forEach(b=>{const yes=b.dataset.page===active;b.classList.toggle('active',yes);if(yes)b.setAttribute('aria-current','page');else b.removeAttribute('aria-current')});
function go(page,scroll=true){if(window.RafiqVoice)window.RafiqVoice.stop();active=page;detail=null;if('speechSynthesis'in window)window.speechSynthesis.cancel();render();if(scroll)window.scrollTo({top:0,behavior:'instant'});}
function render(){nav(); if(active==='home')home();else if(active==='hajj'||active==='umrah'){detail!==null?step():journey()}else if(active==='faq')questions();else if(active==='refs')references();else if(active==='check')checklistPage();else if(active==='quiz')quizPage();else if(active==='help')help();else if(active==='women'||active==='fiqh')fiqhPage(active);}
function progressKey(k){return k==='umrah'?'umrah':'hajj-'+mode}
function done(k){return progress[progressKey(k)]||[]}

function fiqhLinks(){return '<div class="fiqh-links"><button class="outline" data-page="women">'+fiqhUI.women+'</button><button class="outline" data-page="fiqh">'+fiqhUI.fiqh+'</button></div>'}
const fiqhNorm=t=>t.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f\u064b-\u065f\u0640]/g,'').replace(/[أإآ]/g,'ا').replace(/ى/g,'ي').replace(/ة/g,'ه').replace(/[’']/g,' ').replace(/[^\p{L}\p{N}\s]/gu,' ').trim();
const fiqhSearchWords=t=>fiqhNorm(t).split(/\s+/).filter(w=>w.length>1&&!['هل','ما','ماذا','كيف','اذا','ان','في','من','على','التي','avec','pour','que','quoi','les','des','une','est','est-ce','the','can','when','does','what','how','and','for','with'].includes(w)).map(w=>w.replace(/^ال(?=.{3})/,''));
function fiqhPage(kind){
 const rows=fiqhData[kind==='women'?'women':'general'];
 const title=kind==='women'?fiqhUI.womenTitle:fiqhUI.fiqhTitle;
 const intro=kind==='women'?fiqhUI.womenIntro:fiqhUI.fiqhIntro;
 const allGroups=[...new Set(rows.map(r=>r[0]))], groupName=g=>fiqhLang==='ar'?g:fiqhData.groups[g][fiqhIndex-3];
 app.innerHTML=back('home',fiqhUI.home)+'<div class="head-page"><h1>'+title+'</h1><p>'+intro+'</p></div>'+(kind==='women'?womenOverview():'')+'<div class="card fiqh-search"><label for="fiqh-search"><b>'+fiqhUI.search+'</b></label><input class="search" id="fiqh-search" type="search" placeholder="'+fiqhUI.example+'" autocomplete="off"><label class="topic-label" for="fiqh-category">'+safe(presentation.category)+'</label><select id="fiqh-category" class="search"><option value="">'+safe(presentation.all)+'</option>'+allGroups.map(g=>'<option value="'+safe(g)+'">'+safe(groupName(g))+'</option>').join('')+'</select></div><div id="fiqh-list" aria-live="polite"></div>'+fiqhLinks()+note;
 const list=app.querySelector('#fiqh-list'),inp=app.querySelector('#fiqh-search'),category=app.querySelector('#fiqh-category');
 function draw(){const words=fiqhSearchWords(inp.value);const selected=rows.filter(r=>{const hay=fiqhNorm(r[fiqhIndex].join(' '));return (!category.value||r[0]===category.value)&&(!words.length||words.every(w=>hay.includes(w)))});
  const sections=[...new Set(selected.map(r=>r[0]))];list.innerHTML=sections.length?sections.map(group=>'<section class="fiqh-section"><h2>'+ (fiqhLang==='ar'?group:fiqhData.groups[group][fiqhIndex-3])+'</h2>'+selected.filter(r=>r[0]===group).map(r=>'<details class="card fiqh-card"><summary>'+safe(r[fiqhIndex][0])+'</summary><div class="fiqh-answer">'+(kind==='fiqh'&&r===fiqhData.general[2]?pillarSection('hajj')+pillarSection('umrah'):readableText(r[fiqhIndex][1]))+refs(r[1])+'</div></details>').join('')+'</section>').join(''):'<div class="notice">'+fiqhUI.empty+'</div>';
 }
 inp.addEventListener('input',draw);category.addEventListener('change',draw);draw();
}
function handleWomenQuery(q){
 const n=fiqhNorm(q);if(!/حيض|حائض|حايض|نفاس|نفساء|استحاض|دوره|طهر|الدم|regles|menstru|lochies|postpartum|istihad|nifas|\bperiod\b/.test(n))return false;
 const words=fiqhSearchWords(q);
 const ranked=fiqhData.women.map((r,i)=>({i:baseFaqCount+i,score:words.reduce((a,w)=>a+(fiqhNorm(r[fiqhIndex].join(' ')).includes(w)?1:0),0)})).sort((a,b)=>b.score-a.score);
 const matches=ranked.filter(r=>r.score>0).slice(0,5);const items=matches.length?matches:ranked.slice(0,5);
 document.querySelector('#answer').innerHTML='<div class="answer"><h3>'+fiqhUI.matches+'</h3>'+items.map(r=>'<button class="quiz-choice" data-faq="'+r.i+'">'+safe(faq[r.i][0])+'</button>').join('')+'<div class="controls"><button class="outline" data-page="women">'+fiqhUI.allWomen+'</button></div>'+note+'</div>';return true;
}

const presentation={"hajjTitle":"أركان الحج الأربعة","umrahTitle":"أركان العمرة الثلاثة","pillarsIntro":"الركن لا يصح النسك بدونه. اختر الركن للاطلاع على طريقة أدائه.","hajjNote":"هذه الأركان ليست ترتيبًا زمنيًا لجميع أعمال الحج؛ قد يقع سعي الحج بعد طواف القدوم أو بعد الإفاضة، بحسب نوع النسك.","umrahNote":"بعد الإحرام والطواف والسعي يأتي الحلق أو التقصير، وهو واجب في المذهب المالكي.","learn":"طريقة الأداء","steps":"مناسكك خطوة بخطوة","stepsIntro":"اتبع المراحل حسب نوع نسكك وتوجيه المرشد.","category":"اختر الموضوع","all":"جميع الموضوعات","sources":"المراجع للاطلاع","what":"ماذا أفعل؟","photos":{"ihram":["الإحرام","انوِ الدخول في النسك ولبِّ.","عند الميقات"],"arafa":["الوقوف بعرفة","كن داخل حدود عرفة يوم 9 ذي الحجة، وأدرك جزءًا من ليلة النحر. يجوز الجلوس ولا يلزم صعود الجبل.","عرفة"],"ifada":["طواف الإفاضة","طف حول الكعبة 7 أشواط بعد الوقوف بعرفة، وفق الوقت والأحكام المبينة في الدليل.","المسجد الحرام"],"tawaf":["الطواف","طف حول الكعبة 7 أشواط، والكعبة عن يسارك، وأنت متطهّر.","المسجد الحرام"],"sai":["السعي","ابدأ من الصفا وانتهِ بالمروة بعد 7 أشواط، يسبقها طواف صحيح معتبر.","المسعى"]},"saiGuide":["طريقة السعي","الصفا","المروة","الشوط 1: من الصفا إلى المروة","الشوط 2: من المروة إلى الصفا","تواصل حتى تنتهي عند المروة في الشوط 7."],"tawafGuide":["كيف يكون الشوط؟","البداية: محاذاة الحجر الأسود","أكمل دورةً حول الكعبة خارج الحِجر، والبيت عن يسارك.","العودة إلى موضع البداية = شوط واحد"],"arafaExtra":"ليس المقصود بالوقوف أن تبقى واقفًا على قدميك؛ يمكنك الجلوس والاستراحة داخل حدود عرفة."};

function readableText(value){
 const pieces=String(value).trim().split(/(?<=[.!؟؛;])\s+/u).filter(Boolean);
 return '<div class="reading-text">'+pieces.map(p=>'<p>'+safe(p)+'</p>').join('')+'</div>';
}
function pillarSection(kind){
 const ids=kind==='hajj'?['ihram','arafa','ifada','sai']:['ihram','tawaf','sai'];
 const title=kind==='hajj'?presentation.hajjTitle:presentation.umrahTitle;
 const noteText=kind==='hajj'?presentation.hajjNote:presentation.umrahNote;
 const photos={ihram:'ihram',arafa:'arafat',ifada:'kaaba',tawaf:'kaaba',sai:'sai'};
 return '<section class="pillar-board"><h2>'+safe(title)+'</h2><p class="pillar-description">'+safe(presentation.pillarsIntro)+'</p><div class="pillar-grid">'+ids.map(id=>{
 const [name,description,place]=presentation.photos[id];
 return '<button class="pillar-card" data-pillar-kind="'+kind+'" data-pillar-id="'+id+'">'+image(photos[id],name)+'<span class="pillar-copy"><span class="pillar-place">'+safe(place)+'</span><strong>'+safe(name)+'</strong><span class="pillar-text">'+safe(description)+'</span><span class="pillar-link">'+safe(presentation.learn)+' <span aria-hidden="true">'+(fiqhLang==='ar'?'←':'→')+'</span></span></span></button>';
 }).join('')+'</div><p class="pillar-note">'+safe(noteText)+'</p></section>';
}
function jumpPillar(kind,id){
 if(kind!=='hajj'&&kind!=='umrah')return;
 if(kind==='hajj'){if(id==='ihram'&&mode==='tamattu')id='hajj_ihram';if(id==='sai')id=mode==='tamattu'?'tsai':'hsai'}
 const index=getSteps(kind).findIndex(x=>x.id===id);
 if(index<0)return;
 if('speechSynthesis'in window)window.speechSynthesis.cancel();
 active=kind;detail=index;render();window.scrollTo(0,0);
}
function answerContent(value,i){
 if(i===0)return pillarSection('hajj');
 if(i===1)return pillarSection('umrah');
 if(i===baseFaqCount+fiqhData.women.length+2)return pillarSection('hajj')+pillarSection('umrah');
 return readableText(value);
}
function visualInstruction(x){
 if(x.img==='sai'){
 const [title,from,to,first,second,end]=presentation.saiGuide;
 return '<section class="visual-instruction"><h2>'+safe(title)+'</h2><div class="sai-route" aria-hidden="true"><span>'+safe(from)+'</span><span class="route-arrows"><b>⟷</b></span><span>'+safe(to)+'</span></div><div class="route-lines"><p>'+safe(first)+'</p><p>'+safe(second)+'</p></div><p class="route-end">'+safe(end)+'</p></section>';
 }
 if(x.img==='kaaba'){
 const [title,start,move,end]=presentation.tawafGuide;
 return '<section class="visual-instruction"><h2>'+safe(title)+'</h2><div class="tawaf-layout"><div class="tawaf-diagram" aria-hidden="true"><span class="kaaba-symbol">🕋</span><span class="orbit-arrow">↺</span></div><div class="route-lines"><p>'+safe(start)+'</p><p>'+safe(move)+'</p><p class="route-end">'+safe(end)+'</p></div></div></section>';
 }
 if(x.id==='arafa')return '<div class="notice comfort-note">'+safe(presentation.arafaExtra)+'</div>';
 return '';
}

function home(){pedHome();}
function journey(){pedJourney();}
function practicalRows(x){const key=x.img==='ihram'?'ihram':x.id==='ifada'?'ifada':x.id==='wada'?'wada':x.img==='kaaba'?'tawaf':x.img==='sai'?'sai':['trim','ttrim','htrim'].includes(x.id)?'trim':x.id;const rows=fiqhData.practical[key]||[];return x.id==='hajj_ihram'?rows.filter((r,i)=>i!==1):rows;}
function practicalStep(x){const rows=practicalRows(x);return rows.length?'<section class="practical-guide"><h2>'+safe(fiqhData.practicalUI[fiqhLang])+'</h2>'+rows.map(r=>'<article class="practical-card"><h3>'+safe(r[fiqhIndex][0])+'</h3>'+readableText(r[fiqhIndex][1])+refs(r[1])+'</article>').join('')+'</section>':'';}
function step(){pedStep();}
function questions(){app.innerHTML='<div class="head-page"><h1>اسأل عن مناسكك</h1><p>أجوبة تعليمية موجزة مع المراجع المالكية. اكتب سؤالًا أو اختر من الأسئلة الشائعة.</p></div><form id="ask" class="card"><label for="question"><b>ما سؤالك؟</b></label><input class="search" id="question" placeholder="مثال: كم عدد أشواط السعي؟" required autocomplete="off"><div class="controls"><button class="button" type="submit">البحث عن جواب</button></div><p class="fine" style="margin-top:9px">بحث محلي في الأسئلة المعدّة؛ ليس مفتياً آلياً.</p></form><div id="answer" aria-live="polite"></div>'+fiqhLinks()+'<h2>الأسئلة الشائعة</h2><div class="faq-list">'+faq.slice(0,baseFaqCount).map((f,i)=>'<button data-faq="'+i+'"><span>'+f[0]+'</span><b>+</b></button>').join('')+'</div>'+note;document.querySelector('#ask').addEventListener('submit',e=>{e.preventDefault();searchFaq(document.querySelector('#question').value)})}
const norm=t=>t.toLowerCase().replace(/[ً-ْـ]/g,'').replace(/[أإآ]/g,'ا').replace(/ى/g,'ي').replace(/ة/g,'ه').replace(/[^\u0600-\u06ff\w ]/g,'').trim();
function searchFaq(q){if(handleWomenQuery(q))return;const n=norm(q),words=n.split(/\s+/).filter(w=>w.length>2&&!['هل','كيف','ماذا','يجب','عند','ماذا','هذا','انا','على','كان','معنى','متى','ذلك','الذي'].includes(w));let ranked=faq.map((f,i)=>({i,score:words.reduce((a,w)=>a+(norm(f[0]+' '+f[2]).includes(w.replace(/^ال/,'').replace(/^و?ال/,''))?1:0),0)})).sort((a,b)=>b.score-a.score);if(/نسيت|شككت|خطات|خطا|تركت|فاتني|لم اطُف|لم اطف|مريض|حيض|حائض|اصبت|كسرت|يبطل|فسد|فديه|مخالفه|اعيده|اعيد/.test(n)||!ranked[0]?.score){showUnanswered();return}if(ranked[1]?.score===ranked[0].score&&ranked[0].score<3){const list=ranked.filter(r=>r.score===ranked[0].score).slice(0,4);document.querySelector('#answer').innerHTML='<div class="answer"><h3>أيّ سؤال تقصد؟</h3>'+list.map(r=>'<button class="quiz-choice" data-faq="'+r.i+'">'+faq[r.i][0]+'</button>').join('')+'</div>';return}showAnswer(ranked[0].i,true)}
function showUnanswered(){document.querySelector('#answer').innerHTML='<div class="answer"><h3>تحتاج سؤالك إلى مرشد مختصّ</h3><p>لم أجد جوابًا عامًا واضحًا في بنك الأسئلة، أو أنّ السؤال يتعلّق بحالة شخصية. لا تتخذ قرارًا بشأن صحة النسك أو الفدية بناءً على التطبيق وحده.</p><div class="controls"><button class="button" data-page="help">طرق التواصل الرسمية</button></div></div>';}
function showAnswer(i,fromSearch=false){const f=faq[i];document.querySelector('#answer').innerHTML='<div class="answer"><h3>'+ (fromSearch?'أقرب سؤال في الدليل: ':'')+f[0]+'</h3>'+answerContent(f[1],i)+refs(f.slice(3))+'<p class="fine" style="margin-top:8px">للتعلّم فقط؛ وليس حكمًا فرديًا على صحة حجك أو عمرتك.</p></div>';document.querySelector('#answer').scrollIntoView({behavior:'smooth',block:'center'})}
function references(){pedReferences();}
function checklistPage(){app.innerHTML=back('home','الرئيسية')+'<div class="head-page"><h1>الاستعداد للسفر</h1><p>قائمة تذكير شخصية — تحقق من المتطلبات الرسمية لموسمك.</p></div><div class="progress-box"><div class="progress-main"><strong>العناصر المكتملة</strong><div class="progress-bar"><span style="width:'+100*checks.length/checklist.length+'%"></span></div></div><div class="progress-num">'+ar(checks.length)+' / '+ar(checklist.length)+'</div></div><div class="card">'+checklist.map((t,i)=>'<label class="check-item"><input type="checkbox" data-check="'+i+'" '+(checks.includes(i)?'checked':'')+'><span>'+t+'</span></label>').join('')+'</div>'+refs(['ministry','guides'])+'<button class="outline" data-action="resetcheck" style="margin-top:14px">إعادة ضبط القائمة</button>'}
const quiz=[['كم عدد أركان الحج عند المالكية؟',['3','4','7'],1,'الإحرام، الوقوف بعرفة، طواف الإفاضة، السعي.','khalil'],['من أين يبدأ السعي؟',['المروة','الصفا','عرفة'],1,'يبدأ من الصفا وينتهي عند المروة.','risala'],['هل الصعود إلى جبل الرحمة شرط؟',['نعم','لا'],1,'يكفي الوجود داخل حدود عرفة في الوقت الشرعي.','arafat'],['كم شوطًا في الطواف؟',['5','6','7'],2,'الطواف 7 أشواط كاملة.','risala'],['ما الذي يفعله المتمتع قبل الحج؟',['عمرة ثم تحلل','يترك العمرة','طواف الوداع فقط'],0,'المتمتع يعتمر ثم يتحلل، ثم يحرم بالحج.','mudawana']];
function quizPage(){let base=back('home','الرئيسية')+'<h1>اختبر معلوماتك</h1>';if(quizI>=quiz.length){app.innerHTML=base+'<div class="card" style="text-align:center"><h2>أحسنت! انتهى الاختبار</h2><div class="number" style="font-size:3rem;color:var(--green);font-weight:bold">'+ar(quizScore)+' / '+ar(quiz.length)+'</div><button class="button" data-action="quizrestart">أعد الاختبار</button></div>';return}let q=quiz[quizI];app.innerHTML=base+'<p class="fine">السؤال '+ar(quizI+1)+' من '+ar(quiz.length)+'</p><div class="card"><h2>'+q[0]+'</h2>'+q[1].map((v,i)=>'<button class="quiz-choice '+(quizA!==-1?(i===q[2]?'correct':i===quizA?'wrong':''):'')+'" data-quiz="'+i+'" '+(quizA!==-1?'disabled':'')+'>'+v+'</button>').join('')+(quizA!==-1?'<div class="answer"><h3>'+(quizA===q[2]?'إجابة صحيحة':'الإجابة الصحيحة: '+q[1][q[2]])+'</h3>'+readableText(q[3])+refs([q[4]])+'</div><button class="button" data-action="quiznext">السؤال التالي</button>':'')+'</div>'}
function help(){app.innerHTML=back('home','الرئيسية')+'<h1>مساعدة وإرشاد</h1><div class="card"><h2>المرشد المرافق</h2><p>في أي حالة شخصية تتعلق بصحة النسك أو الفدية أو الأعذار، راجع مرشدك الديني مباشرة.</p></div><div class="card"><h2>وزارة الشؤون الدينية</h2><p>الرقم الأخضر لإدارة الحج كما يرد في موقع الوزارة:</p><a class="button" href="tel:80101863" dir="ltr">80 101 863</a><p style="margin-top:12px"><a href="https://www.affaires-religieuses.tn/" target="_blank" rel="noopener">الموقع الرسمي للوزارة</a></p><p><a href="https://hajj.affaires-religieuses.tn/" target="_blank" rel="noopener">منظومة الحج التونسية</a></p><p><a href="https://www.di.tn/" target="_blank" rel="noopener">ديوان الإفتاء بالجمهورية التونسية</a></p></div><div class="notice">هذا النموذج غير مرتبط بأي نظام حكومي، ولا يرسل الأسئلة إلى الوزارة.</div>'}
function toast(t){let el=document.querySelector('#toast');el.textContent=t;el.style.display='block';clearTimeout(window.rafiqToast);window.rafiqToast=setTimeout(()=>el.style.display='none',2400)}
document.addEventListener('click',e=>{let b=e.target.closest('button');if(!b||b.disabled)return;if(b.id==='size'){let n=!document.documentElement.classList.contains('large');document.documentElement.classList.toggle('large',n);b.setAttribute('aria-pressed',n);save('large',n);return}if(b.dataset.pillarKind){jumpPillar(b.dataset.pillarKind,b.dataset.pillarId);return}if(b.dataset.page){go(b.dataset.page);return}if(b.dataset.mode){mode=b.dataset.mode;localStorage.setItem('rafiq-mode',mode);render();return}if(b.dataset.step!==undefined){detail=Number(b.dataset.step);render();window.scrollTo(0,0);return}if(b.dataset.faq!==undefined){showAnswer(Number(b.dataset.faq));return}if(b.dataset.quiz!==undefined&&quizA===-1){quizA=Number(b.dataset.quiz);if(quizA===quiz[quizI][2])quizScore++;render();return}let a=b.dataset.action;if(!a)return;if(a==='quiznext'){quizI++;quizA=-1;render();window.scrollTo(0,0);return}if(a==='quizrestart'){quizI=quizScore=0;quizA=-1;render();return}if(a==='resetcheck'){checks=[];save('checks',checks);render();return}if(a==='resetprogress'){progress[progressKey(active)]=[];save('progress',progress);render();toast('تم ضبط التقدّم');return}if(active!=='hajj'&&active!=='umrah'||detail===null)return;let x=getSteps(active)[detail];if(a==='mark'){let d=done(active);progress[progressKey(active)]=d.includes(x.id)?d.filter(z=>z!==x.id):[...d,x.id];save('progress',progress);let scroll=window.scrollY;render();window.scrollTo(0,scroll);toast('تم تحديث التقدّم');return}if(a==='next'||a==='prev'){if(window.RafiqVoice)window.RafiqVoice.stop();detail+=a==='next'?1:-1;if('speechSynthesis'in window)window.speechSynthesis.cancel();render();window.scrollTo(0,0);return}if(a==='speak'){if(window.RafiqVoice){window.RafiqVoice.speak(x.title+'. '+x.lead+' '+x.items.join('. ')+'. '+(x.dua||'')+' '+x.tip,fiqhLang);return}if(!('speechSynthesis'in window)){toast('القراءة الصوتية غير متاحة في هذا المتصفح');return}window.speechSynthesis.cancel();let u=new SpeechSynthesisUtterance(x.title+'. '+x.lead+' '+x.items.join('. ')+'. '+(x.dua||'')+' '+x.tip+'. '+practicalRows(x).map(r=>r[fiqhIndex].join('. ')).join('. '));u.lang='ar-TN';let voices=window.speechSynthesis.getVoices();u.voice=voices.find(v=>v.lang==='ar-TN')||voices.find(v=>v.lang.startsWith('ar'))||null;u.rate=.87;u.onerror=()=>toast('تعذرت القراءة الصوتية. تأكد من توفر صوت عربي.');window.speechSynthesis.speak(u);}});
document.addEventListener('change',e=>{if(e.target.dataset.check!==undefined){let i=Number(e.target.dataset.check);checks=e.target.checked?[...new Set([...checks,i])]:checks.filter(x=>x!==i);save('checks',checks);let y=window.scrollY;render();window.scrollTo(0,y)}});
if(load('large',false)){document.documentElement.classList.add('large');document.querySelector('#size').setAttribute('aria-pressed','true')}
function restoreRoute(){
 try{const r=JSON.parse(sessionStorage.getItem('rafiq-locale-route')||'null');sessionStorage.removeItem('rafiq-locale-route');if(r&&['home','hajj','umrah','faq','refs','check','quiz','help','women','fiqh'].includes(r.active)){active=r.active;if((active==='hajj'||active==='umrah')&&Number.isInteger(r.detail)&&r.detail>=0&&r.detail<getSteps(active).length)detail=r.detail;if(active==='quiz'&&Number.isInteger(r.quizI)&&r.quizI>=0&&r.quizI<=quiz.length){quizI=r.quizI;quizA=Number.isInteger(r.quizA)?r.quizA:-1;quizScore=Number.isInteger(r.quizScore)?r.quizScore:0}}}catch{}
}
document.querySelector('#language').addEventListener('change',e=>{if(window.RafiqVoice)window.RafiqVoice.stop();
 try{sessionStorage.setItem('rafiq-locale-route',JSON.stringify({active,detail,quizI,quizA,quizScore}));localStorage.setItem('rafiq-language',e.target.value)}catch{}
 const next=new URL(location.href);next.searchParams.set('lang',e.target.value);location.assign(next.href);
});
window.rafiqBack=()=>{if(detail!==null){detail=null;render();window.scrollTo(0,0);return true}if(active!=='home'){go('home');return true}return false};
restoreRoute();
render();
