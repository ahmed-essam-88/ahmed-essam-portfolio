const GH='https://github.com/ahmed-essam-88/';
const platforms=[
['NEXORA','nexora','https://nexora-sigma-self.vercel.app','AI workspace: assistants, document and data analysis, projects, sharing and billing.','مساحة عمل بالذكاء الاصطناعي: مساعدون وتحليل مستندات وبيانات ومشاريع ومشاركة وفوترة.',['Next.js','FastAPI']],
['CITYMIND','citymind','https://citymind-theta.vercel.app','Smart city platform: residents report issues on a map, managers and field workers handle them.','منصة مدينة ذكية: المواطنون يبلّغون عن المشاكل على خريطة، والمديرون والعمّال يتابعونها.',['Next.js','Postgres','Maps']],
['EDUVERSE','eduverse','https://eduverse-tau-topaz.vercel.app','Learning platform: courses, lessons, quizzes, verifiable certificates, instructor and admin dashboards.','منصة تعليم: كورسات ودروس واختبارات وشهادات يمكن التحقق منها ولوحات للمدرّس والإدارة.',['Next.js','Postgres']],
['CAREERX','careerx','https://careerx-ahmed-essam-88.vercel.app','Career platform: profiles, CV builder, jobs, applications, employer tools and skills.','منصة وظائف: ملفات شخصية ومنشئ سيرة ذاتية ووظائف وطلبات وأدوات لأصحاب العمل.',['Next.js','Postgres']],
['VERITAS','veritas','https://veritas-pearl-seven.vercel.app','Fact-checking: investigates claims against independent sources and shows uncertainty honestly.','فحص المعلومات: يحقق في الادعاءات من مصادر مستقلة ويوضح عدم اليقين بصدق.',['Fact-check','AR + EN']],
['RESTORA','restora','https://restora-gilt.vercel.app','Restaurant platform: online and QR ordering, reservations, kitchen display, staff dashboards.','منصة مطاعم: طلب أونلاين وبـQR وحجوزات وشاشة مطبخ ولوحات للموظفين.',['Next.js','Dashboards']],
['TRAVORA','travora','https://travora-ahmed-essam-88.vercel.app','Travel platform: destinations, trip planner, provider listings and bookings.','منصة سفر: وجهات ومخطط رحلات وعروض مقدمي الخدمة وحجوزات.',['Next.js','Turso']],
['VENORA','venora','https://venora-seven.vercel.app','Fashion marketplace: multi-vendor shop with variants, cart, orders, vendors and admin.','سوق أزياء: متجر متعدد البائعين بمقاسات وألوان وسلة وطلبات ولوحة إدارة.',['Next.js','Postgres']],
['PETORA','petora','https://petora-app.vercel.app','Pet care: health records, vet booking, adoption, marketplace and role dashboards.','رعاية الحيوانات الأليفة: سجلات صحية وحجز بيطري وتبنّي وسوق ولوحات للأدوار.',['Next.js','Turso']]
];
const apps=[
['Smart Guardian AI','smart-guardian-ai','Fire-risk monitoring and early-warning app with a transparent risk engine and emergency numbers.','تطبيق مراقبة وإنذار مبكر لمخاطر الحريق بمحرك مخاطر واضح وأرقام طوارئ.',['Flutter','Safety']],
['TAKA WAI','taka-wai','Smart energy-awareness app that helps people manage and cut electricity use.','تطبيق لإدارة الطاقة بوعي ومساعدة الناس على تقليل استهلاك الكهرباء.',['Flutter','Energy']],
['Islamic Life','islamic-life','Arabic Islamic app: Quran with tafsir, prayer times, qibla, adhkar, hadith and more.','تطبيق إسلامي: قرآن بالتفسير ومواقيت الصلاة والقبلة والأذكار والحديث وأكثر.',['Flutter','Arabic']],
['SOS Egypt','sos-egypt','Emergency app: SOS button, location sharing, official Egyptian numbers and offline safety help.','تطبيق طوارئ: زر استغاثة ومشاركة الموقع وأرقام مصر الرسمية ومساعدة بدون إنترنت.',['Flutter','Safety']],
['Egypt Discover','egypt-discover','Tourism app: places across Egyptian governorates, trip planner, culture, food and translation.','تطبيق سياحي: أماكن في محافظات مصر ومخطط رحلات وثقافة وأكل وترجمة.',['Flutter','Tourism']],
['Basira AI','basira-ai','Voice-first assistant for blind and visually impaired users: reading, navigation and help.','مساعد صوتي للمكفوفين وضعاف البصر: قراءة وتنقّل ومساعدة.',['Flutter','Accessibility']],
['MedSense AI','medsense-ai','Personal health app: records, medications, reminders, emergency info and report reading.','تطبيق صحي شخصي: سجلات وأدوية وتذكيرات ومعلومات طوارئ وقراءة التقارير.',['Flutter','Health']],
['AgriVision','agrivision','Smart agriculture app for crop insight and farm decisions.','تطبيق زراعة ذكية لفهم المحاصيل ودعم قرارات المزرعة.',['Flutter','Agriculture']],
['NeuroLearn','neurolearn','Adaptive learning app with spaced repetition and lessons for several roles.','تطبيق تعلّم تكيّفي بالتكرار المتباعد ودروس لعدة أدوار.',['Flutter','Education']],
['WattWise','wattwise','Electricity-consumption app that finds ways to use less energy.','تطبيق لتحليل استهلاك الكهرباء واقتراح طرق لتوفير الطاقة.',['Flutter','Energy']],
['SignBridge AI','signbridge-ai','Recognises the 31 Arabic sign-language letters with the camera, on the device.','يتعرف على حروف لغة الإشارة العربية الـ31 بالكاميرا على الجهاز.',['Flutter','Accessibility']],
['Dawwarha','dawwarha-app','Recycling and environment challenges app with a waste scanner and recycling centres.','تطبيق تحديات البيئة وإعادة التدوير بماسح مخلفات ومراكز تدوير.',['Flutter','Environment']]
];
const T={en:{nav_about:'About',nav_platforms:'Platforms',nav_apps:'Apps',nav_contact:'Contact',eyebrow:'Developer · Egypt',lead:'I build complete, free and open-source software: web platforms you can open right now and Android apps for safety, health, faith, learning and energy.',cta_live:'See live platforms',stat_web:'live web platforms',stat_apps:'Android apps',stat_free:'free and open source',about_h:'About',about_p1:'I am Ahmed, a student developer from Egypt. I like turning an idea into something real that people can use, from the first screen to the database behind it.',about_p2:'Everything here is built with free tools and published openly. When something cannot work for free, I say so instead of faking it.',plat_h:'Web platforms',plat_sub:'Nine full platforms with accounts, dashboards and real databases. Open them live. Data on the demos is sample data.',apps_h:'Android apps',apps_sub:'Flutter apps, each with its own open repository and downloadable APK in Releases.',contact_h:'Contact',contact_p:'Reach me by email, WhatsApp or Facebook, and see all my code on GitHub.',foot:'Built with free tools.',live:'Open live',code:'Code',apk:'APK / Releases',btn:'العربية'},
ar:{nav_about:'نبذة',nav_platforms:'المنصات',nav_apps:'التطبيقات',nav_contact:'تواصل',eyebrow:'مطوّر · مصر',lead:'أبني برامج كاملة ومجانية ومفتوحة المصدر: منصات ويب تقدر تفتحها دلوقتي وتطبيقات أندرويد للأمان والصحة والدين والتعلّم والطاقة.',cta_live:'شوف المنصات الحيّة',stat_web:'منصة ويب حيّة',stat_apps:'تطبيق أندرويد',stat_free:'مجاني ومفتوح المصدر',about_h:'نبذة',about_p1:'أنا أحمد، مطوّر طالب من مصر. بحب أحوّل الفكرة لحاجة حقيقية الناس تستخدمها، من أول شاشة لحد قاعدة البيانات.',about_p2:'كل حاجة هنا مبنية بأدوات مجانية ومنشورة للجميع. ولما حاجة متنفعش تشتغل مجانًا بقول ده بصراحة ومبزوّرش.',plat_h:'منصات الويب',plat_sub:'تسع منصات كاملة فيها حسابات ولوحات تحكم وقواعد بيانات حقيقية. افتحها مباشرة. البيانات في النسخ التجريبية بيانات عيّنة.',apps_h:'تطبيقات أندرويد',apps_sub:'تطبيقات Flutter، ولكل تطبيق مستودع مفتوح وملف APK للتحميل في Releases.',contact_h:'تواصل',contact_p:'أفضل طريقة للوصول لي ولرؤية كل الكود هي GitHub.',foot:'مبني بأدوات مجانية.',live:'افتح الموقع',code:'الكود',apk:'APK / الإصدارات',btn:'English'}};
let lang=localStorage.getItem('lang')||'en';
function card(n,repo,live,en,ar,tags,isApp){const d=document.createElement('div');d.className='card reveal';
const th=isApp?`<div class="thumb app"><img src="assets/icons/${repo}.png" alt="${n} icon" loading="lazy"></div>`:`<a class="thumb" href="${live}" target="_blank" rel="noopener"><img src="assets/shots/${repo}.jpg" alt="${n} first page" loading="lazy"></a>`;
d.innerHTML=th+`<h3><span class="dot">${n[0]}</span>${n}</h3><p data-en="${en}" data-ar="${ar}"></p><div class="tags">${tags.map(t=>`<span>${t}</span>`).join('')}</div><div class="links">${live?`<a class="live" href="${live}" target="_blank" rel="noopener" data-k="live"></a>`:''}<a href="${GH}${repo}" target="_blank" rel="noopener" data-k="code"></a>${isApp?`<a href="${GH}${repo}/releases" target="_blank" rel="noopener" data-k="apk"></a>`:''}</div>`;return d}
const pg=document.getElementById('platGrid'),ag=document.getElementById('appGrid');
platforms.forEach(p=>pg.append(card(p[0],p[1],p[2],p[3],p[4],p[5],false)));
apps.forEach(a=>ag.append(card(a[0],a[1],null,a[2],a[3],a[4],true)));
function apply(){const t=T[lang];document.documentElement.lang=lang;document.documentElement.dir=lang==='ar'?'rtl':'ltr';
document.querySelectorAll('[data-i18n]').forEach(e=>e.textContent=t[e.dataset.i18n]);
document.querySelectorAll('[data-k]').forEach(e=>e.textContent=t[e.dataset.k]);
document.querySelectorAll('[data-en]').forEach(e=>e.textContent=e.dataset[lang]);
document.getElementById('lang').textContent=t.btn;}
document.getElementById('lang').onclick=()=>{lang=lang==='en'?'ar':'en';localStorage.setItem('lang',lang);apply()};
document.getElementById('yr').textContent=new Date().getFullYear();
apply();
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.1});
document.querySelectorAll('.reveal').forEach(e=>io.observe(e));
