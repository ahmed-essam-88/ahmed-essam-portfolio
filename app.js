const GH='https://github.com/ahmed-essam-88/';
const APK_TAG={'basira-ai':'v1.2.0','egypt-discover':'v1.0.4','medsense-ai':'v0.1.1-build11','signbridge-ai':'v1.0.1-build43','agrivision':'v1.0.1-build9'};
function apkHref(repo){return GH+repo+'/releases'+(APK_TAG[repo]?'/tag/'+APK_TAG[repo]:'')}
const platforms=[
['NEXORA','nexora','https://nexora-sigma-self.vercel.app','Workspace: assistants, document and data analysis, projects, sharing and billing.','مساحة عمل: مساعدون وتحليل مستندات وبيانات ومشاريع ومشاركة وفوترة.',['Next.js','FastAPI']],
['CITYMIND','citymind','https://citymind-theta.vercel.app','Smart city platform: residents report issues on a map, managers and field workers handle them.','منصة مدينة ذكية: المواطنون يبلّغون عن المشاكل على خريطة، والمديرون والعمّال يتابعونها.',['Next.js','Postgres','Maps']],
['EDUVERSE','eduverse','https://eduverse-tau-topaz.vercel.app','Learning platform: courses, lessons, quizzes, verifiable certificates, instructor and admin dashboards.','منصة تعليم: كورسات ودروس واختبارات وشهادات يمكن التحقق منها ولوحات للمدرّس والإدارة.',['Next.js','Postgres']],
['CAREERX','careerx','https://careerx-ahmed-essam-88.vercel.app','Career platform: profiles, CV builder, jobs, applications, employer tools and skills.','منصة وظائف: ملفات شخصية ومنشئ سيرة ذاتية ووظائف وطلبات وأدوات لأصحاب العمل.',['Next.js','Postgres']],
['VERITAS','veritas','https://veritas-pearl-seven.vercel.app','Fact-checking: investigates claims against independent sources and shows uncertainty honestly.','فحص المعلومات: يحقق في الادعاءات من مصادر مستقلة ويوضح عدم اليقين بصدق.',['Fact-check','AR + EN']],
['RESTORA','restora','https://restora-gilt.vercel.app','Restaurant platform: online and QR ordering, reservations, kitchen display, staff dashboards.','منصة مطاعم: طلب أونلاين وبـQR وحجوزات وشاشة مطبخ ولوحات للموظفين.',['Next.js','Dashboards']],
['TRAVORA','travora','https://travora-ahmed-essam-88.vercel.app','Travel platform: destinations, trip planner, provider listings and bookings.','منصة سفر: وجهات ومخطط رحلات وعروض مقدمي الخدمة وحجوزات.',['Next.js','Turso']],
['VENORA','venora','https://venora-seven.vercel.app','Fashion marketplace: multi-vendor shop with variants, cart, orders, vendors and admin.','سوق أزياء: متجر متعدد البائعين بمقاسات وألوان وسلة وطلبات ولوحة إدارة.',['Next.js','Postgres']],
['PETORA','petora','https://petora-app.vercel.app','Pet care: health records, vet booking, adoption, marketplace and role dashboards.','رعاية الحيوانات الأليفة: سجلات صحية وحجز بيطري وتبنّي وسوق ولوحات للأدوار.',['Next.js','Turso']],
['SUQNA','suqna','https://suqna-kappa.vercel.app','Abaya and modest-wear shop: catalogue, cart and a manual-transfer checkout that writes the order into the repository, plus an admin orders page.','متجر عبايات وأزياء محتشمة: كتالوج وسلة ودفع بتحويل يدوي بيكتب الطلب في المستودع، وصفحة إدارة للطلبات.',['Next.js','Store']],
['MAKTABA','maktaba-store','https://maktaba-store-one.vercel.app','Bookshop: Arabic and English titles, search, categories, cart and manual-transfer checkout with an order reference.','مكتبة كتب: عناوين عربي وإنجليزي وبحث وأقسام وسلة ودفع بتحويل يدوي برقم طلب.',['Next.js','Store']],
['NABTA','nabta-store','https://nabta-store.vercel.app','Plant nursery: catalogue sorted by light and water needs, cart and manual-transfer checkout.','مشتل نباتات: كتالوج حسب النور والاحتياج المائي وسلة ودفع بتحويل يدوي.',['Next.js','Store']],
['HALAWY','halawy-store','https://halawy-store.vercel.app','Sweets shop: boxes and trays, cart and manual-transfer checkout.','محل حلويات: علب وصواني وسلة ودفع بتحويل يدوي.',['Next.js','Store']],
['LAYAQA','layaqa-store','https://layaqa-store.vercel.app','Sports equipment shop: gear grouped by sport, cart and manual-transfer checkout.','متجر أدوات رياضية: معدات حسب الرياضة وسلة ودفع بتحويل يدوي.',['Next.js','Store']],
['MANHAJ','manhaj-platform','https://manhaj-platform-one.vercel.app','Course platform: curriculum, lesson reader with progress and quizzes, enrolment by hand and an instructor area.','منصة كورسات: منهج وقارئ دروس بتقدّم واختبارات وتسجيل يدوي ومنطقة للمدرّس.',['Next.js','Courses']],
['DIRASA','dirasa-platform','https://dirasa-platform.vercel.app','Course platform for school subjects: courses, lessons, quizzes, enrolment and instructor tools.','منصة كورسات للمواد الدراسية: كورسات ودروس واختبارات وتسجيل وأدوات للمدرّس.',['Next.js','Courses']],
['TADRIB','tadrib-platform','https://tadrib-platform.vercel.app','Workplace-skills courses: email, spreadsheets, slides and customer service, with enrolment and an instructor area.','كورسات مهارات شغل: إيميل وجداول وعروض وخدمة عملاء، مع تسجيل ومنطقة مدرّس.',['Next.js','Courses']],
['LISAN','lisan-platform','https://lisan-platform-red.vercel.app','Language courses: Egyptian Arabic, English tenses, French from zero, German cases and IELTS speaking.','كورسات لغات: مصري وإنجليزي وفرنساوي وألماني وحالات وIELTS.',['Next.js','Courses']],
['MADAD','madad-platform','https://madad-platform-beta.vercel.app','Creative-skills courses: short writing, drawing, phone photography, video editing and layout.','كورسات مهارات إبداعية: كتابة قصيرة ورسم وتصوير بالموبايل ومونتاج وتنسيق.',['Next.js','Courses']],
['QAHWA','qahwa-store','https://qahwa-store.vercel.app','Coffee shop: single-origin beans, a house blend, brewers, grinders and cups, ground to order with manual checkout.','متجر قهوة: بن سنجل أوريجن وخلطة بيت وأدوات تحضير ومطاحن وأكواب، بنطحن على الطلب والدفع بتحويل يدوي.',['Next.js','Store']],
['ATTARA','attara-store','https://attara-store.vercel.app','Oud, attar and bakhoor shop: bilingual catalogue with search and categories, item pages, cart and a demo checkout that writes the sample order into the repository, plus a demo admin for items and orders.','متجر عود وعطور وبخور: كتالوج عربي وإنجليزي ببحث وأقسام وصفحات منتجات وسلة ودفع تجريبي بيكتب الطلب النموذجي في المستودع، ولوحة إدارة تجريبية للمنتجات والطلبات.',['Next.js','Store']],
['MIHNA','mihna-platform','https://mihna-platform.vercel.app','Trades school: plumbing, electrical, carpentry and cooling courses with lessons, quizzes and enrolment confirmed on WhatsApp.','مدرسة حرف: كورسات سباكة وكهرباء ونجارة وتكييف، بدروس وكويزات وتسجيل بيتأكد على واتساب.',['Next.js','Courses']],
];
const apps=[
['SAFAR','safar','Packing checklist with trip templates, grouped items and a suggestions button for what people forget. Arabic and English, offline.','قائمة شنطة السفر مع قوالب جاهزة وتقسيم للبنود، وزر اقتراحات يقول الحاجات اللي بتتنسي. عربي وإنجليزي، بدون إنترنت.',['Flutter','Travel']],
['MUDHAKKIRA','mudhakkira','Notes that stay on your phone, with one-tap summary and action items in Arabic or English.','مذكرات محفوظة على جهازك، مع تلخيص بضغطة واستخراج المهام بالعربي أو الإنجليزي.',['Flutter','Notes']],
['RAYY','rayy','Water and sleep tracker: daily glass goal, sleep hours, 7-day chart. Arabic and English, offline.','متتبع مياه ونوم: هدف أكواب يومي، ساعات النوم، ورسم لآخر 7 أيام. عربي وإنجليزي، بدون إنترنت.',['Flutter','Health']],
['WAHDA','wahda','Unit converter for length, weight, temperature, area, volume, speed, data and time, with an answer box in Arabic or English.','محول وحدات للطول والوزن والحرارة والمساحة والحجم والسرعة والبيانات والوقت، مع صندوق إجابة بالعربي أو الإنجليزي.',['Flutter','Tools']],
['FATTOORA','fattoora','Invoice maker for Nova Studio: line items, VAT, totals, copy as text. Arabic and English, offline.','صانع فواتير لـ Nova Studio: بنود، ضريبة، إجماليات، ونسخ كنص. عربي وإنجليزي، بدون إنترنت.',['Flutter','Business']],
['AADA','aada','Habit tracker with streaks and a 7-day grid. One tap a day, Arabic and English, fully offline.','متتبع عادات مع سلسلة أيام وشبكة 7 أيام. ضغطة واحدة كل يوم، عربي وإنجليزي، بدون إنترنت.',['Flutter','Habits']],
['MASROOFI','masroofi','Offline expense tracker: daily spending, category breakdown, monthly total. Arabic and English, no account.','متتبع مصروفات بدون إنترنت: مصاريف يومية، تفصيل بالفئات، وإجمالي الشهر. عربي وإنجليزي، بدون حساب.',['Flutter','Finance']],
['StudyFlow','studyflow','Focus timer with an exam countdown and a daily streak. Free, offline, Arabic and English.','مؤقت تركيز مع عدّاد للامتحان وسلسلة أيام. مجاني، بدون إنترنت، عربي وإنجليزي.',['Flutter','Study']],
['Smart Guardian','smart-guardian-ai','Fire-risk monitoring and early-warning app with a transparent risk engine and emergency numbers.','تطبيق مراقبة وإنذار مبكر لمخاطر الحريق بمحرك مخاطر واضح وأرقام طوارئ.',['Flutter','Safety']],
['TAKA WAI','taka-wai','Smart energy-awareness app that helps people manage and cut electricity use.','تطبيق لإدارة الطاقة بوعي ومساعدة الناس على تقليل استهلاك الكهرباء.',['Flutter','Energy']],
['Islamic Life','islamic-life','Arabic Islamic app: Quran with tafsir, prayer times, qibla, adhkar, hadith and more.','تطبيق إسلامي: قرآن بالتفسير ومواقيت الصلاة والقبلة والأذكار والحديث وأكثر.',['Flutter','Arabic']],
['SOS Egypt','sos-egypt','Emergency app: SOS button, location sharing, official Egyptian numbers and offline safety help.','تطبيق طوارئ: زر استغاثة ومشاركة الموقع وأرقام مصر الرسمية ومساعدة بدون إنترنت.',['Flutter','Safety']],
['Egypt Discover','egypt-discover','Tourism app: places across Egyptian governorates, trip planner, culture, food and translation.','تطبيق سياحي: أماكن في محافظات مصر ومخطط رحلات وثقافة وأكل وترجمة.',['Flutter','Tourism']],
['Basira','basira-ai','Voice-first assistant for blind and visually impaired users: reading, navigation and help.','مساعد صوتي للمكفوفين وضعاف البصر: قراءة وتنقّل ومساعدة.',['Flutter','Accessibility']],
['MedSense','medsense-ai','Personal health app: records, medications, reminders, emergency info and report reading.','تطبيق صحي شخصي: سجلات وأدوية وتذكيرات ومعلومات طوارئ وقراءة التقارير.',['Flutter','Health']],
['AgriVision','agrivision','Smart agriculture app for crop insight and farm decisions.','تطبيق زراعة ذكية لفهم المحاصيل ودعم قرارات المزرعة.',['Flutter','Agriculture']],
['NeuroLearn','neurolearn','Adaptive learning app with spaced repetition and lessons for several roles.','تطبيق تعلّم تكيّفي بالتكرار المتباعد ودروس لعدة أدوار.',['Flutter','Education']],
['WattWise','wattwise','Electricity-consumption app that finds ways to use less energy.','تطبيق لتحليل استهلاك الكهرباء واقتراح طرق لتوفير الطاقة.',['Flutter','Energy']],
['SignBridge','signbridge-ai','Recognises the 31 Arabic sign-language letters with the camera, on the device.','يتعرف على حروف لغة الإشارة العربية الـ31 بالكاميرا على الجهاز.',['Flutter','Accessibility']],
['Dawwarha','dawwarha-app','Recycling and environment challenges app with a waste scanner and recycling centres.','تطبيق تحديات البيئة وإعادة التدوير بماسح مخلفات ومراكز تدوير.',['Flutter','Environment']],
['WAZNI','wazni','Weight log with a trend chart, the total change and your BMI. Arabic and English, offline.','متتبع وزن مع رسم للاتجاه وإجمالي التغيير ومؤشر كتلة الجسم. عربي وإنجليزي، بدون إنترنت.',['Flutter','Health']],
['HAFIZA','hafiza','Flashcards with spaced repetition: five boxes, a daily due queue and a mastery bar per card. Arabic and English, offline.','كروت مذاكرة بتكرار متباعد: خمس صناديق وقائمة مستحقة كل يوم وشريط إتقان لكل كارت. عربي وإنجليزي، بدون إنترنت.',['Flutter','Study']],
['SAHM','sahm','Savings goals with progress bars, the monthly amount and how many months are left. Arabic and English, offline.','أهداف توفير مع شرائط تقدم والمبلغ الشهري وعدد الشهور المتبقية. عربي وإنجليزي، بدون إنترنت.',['Flutter','Money']],
['SIBAQ','sibaq','Circuit timer: work, rest and rounds, with a beep at every switch. Arabic and English, offline.','مؤقت دوائر: تمرين وراحة وجولات، مع صوت عند كل تبديل. عربي وإنجليزي، بدون إنترنت.',['Flutter','Fitness']],
['MATBAKH','matbakh','Pantry list with dates that sorts what is about to go off to the top. Arabic and English, offline.','قائمة المطبخ بالتواريخ بترتب اللي قرب يبوظ فوق. عربي وإنجليزي، بدون إنترنت.',['Flutter','Home']],
['JADWAL','jadwal','Weekly class timetable with rooms, today marked and the next class up front. Arabic and English, offline.','جدول الحصص الأسبوعي بالقاعات، النهاردة متعلّم والحصة الجاية في الأول. عربي وإنجليزي، بدون إنترنت.',['Flutter','Study']],
['KALIMA','kalima','Vocabulary trainer: pick the right meaning, misses come back more often, mastery per word. Arabic and English, offline.','مدرب كلمات: اختار المعنى الصح، الغلط بيرجع أكتر، وإتقان لكل كلمة. عربي وإنجليزي، بدون إنترنت.',['Flutter','Languages']],
['MANHAJ','manhaj','A study plan from the exam date, the topics and the hours you really have, as a day-by-day checklist. Arabic and English, offline.','خطة مذاكرة من يوم الامتحان والمواضيع والساعات اللي عندك فعلًا، في صورة قائمة يوم بيوم. عربي وإنجليزي، بدون إنترنت.',['Flutter','Study']],
['BASMA','basma','Mood and gratitude journal with a 30-day strip, a streak and a note for each day. Arabic and English, offline.','يوميات مزاج وامتنان مع شريط ٣٠ يوم وسلسلة أيام وسطر لكل يوم. عربي وإنجليزي، بدون إنترنت.',['Flutter','Journal']],
['HANDASA','handasa','Paint, tile and concrete quantities for a room, with a waste allowance and what to buy. Arabic and English, offline.','كميات دهان وبلاط وخرسانة للأوضة، مع نسبة هدر وقالك تشتري إيه. عربي وإنجليزي، بدون إنترنت.',['Flutter','Tools']],
['SANAD','sanad','Document wallet: IDs, passport, licence and insurance with a countdown to each expiry date. Arabic and English, offline.','محفظة مستندات: البطاقة والباسبور والرخصة والتأمين بعدّاد لكل تاريخ انتهاء. عربي وإنجليزي، بدون إنترنت.',['Flutter','Tools']],
['TAWQEET','tawqeet','World clock for the cities your family is in, with the best hours to call marked. Arabic and English, offline.','ساعة عالمية لمدن أهلك، والمواعيد المناسبة للاتصال متعلّمة. عربي وإنجليزي، بدون إنترنت.',['Flutter','Tools']],
['HISSA','hissa','Tutoring: one tap per lesson, and what every student owes you. Arabic and English, offline.','دروس خصوصية: ضغطة لكل حصة، واللي على كل طالب. عربي وإنجليزي، بدون إنترنت.',['Flutter','Study']],
['MADAD','madad','Bills with their day of the month, ticked off as they are paid, with the monthly total. Arabic and English, offline.','فواتير بيومها في الشهر، تتعلّم لما تتدفع، مع إجمالي الشهر. عربي وإنجليزي، بدون إنترنت.',['Flutter','Money']],
['SILA','sila','The people you mean to check in with, and how long it has been since you did. Arabic and English, offline.','الناس اللي ناوي تطمن عليهم، ومن إمتى كلمتهم آخر مرة. عربي وإنجليزي، بدون إنترنت.',['Flutter','People']],
['MIZAN','mizan','Debts both ways: what people owe you and what you owe, closed one by one. Arabic and English, offline.','الديون في الاتجاهين: اللي ليك واللي عليك، وتقفلها واحدة واحدة. عربي وإنجليزي، بدون إنترنت.',['Flutter','Money']],
['SAFHA','safha','Reading log: pages read, how far through each book and what is left. Arabic and English, offline.','سجل قراءة: الصفحات المقروءة وقد إيه خلصت من كل كتاب وفاضل إيه. عربي وإنجليزي، بدون إنترنت.',['Flutter','Books']],
['TADRIB','tadrib','Workout log: exercise, sets, reps and weight, kept per session. Arabic and English, offline.','سجل تمرين: التمرين والمجموعات والتكرار والوزن، لكل حصة. عربي وإنجليزي، بدون إنترنت.',['Flutter','Fitness']],
['ZAD','zad','A weekly meal plan that builds its own shopping list from the ingredients you write. Arabic and English, offline.','خطة أكل أسبوعية بتبني قائمة مشترياتها من المكونات اللي تكتبها. عربي وإنجليزي، بدون إنترنت.',['Flutter','Home']],
['TIJARA','tijara','Small shop: products, stock, sales and profit, in one screen. Arabic and English, offline.','دكان صغير: منتجات ومخزون ومبيعات وربح في شاشة واحدة. عربي وإنجليزي، بدون إنترنت.',['Flutter','Business']],
['MISBAHA','misbaha','Tap to count your dhikr, pick a target of 33, 99 or 100, and keep a day-by-day record on the phone. Works offline, nothing is uploaded.','عدّاد أذكار بضغطة، بهدف ٣٣ أو ٩٩ أو ١٠٠، وسجل يوم بيوم على الموبايل. يشتغل بدون إنترنت ومفيش حاجة بتترفع.',['Flutter','Dhikr']],
['JARDA','jarda','Write the thing, the room or box it is in, and find it again in a second. The answer to where did I put that.','اكتب الحاجة والأوضة أو العلبة اللي فيها، وتلاقيها في ثانية. إجابة سؤال: أنا حطيت ده فين؟',['Flutter','Remember']],
['MALAB','malab','Two teams, a running clock, and score buttons for one, two and three points. For a game in the street, the yard or the living room.','فريقين وساعة شغالة وزرار نقاط بواحد واتنين وتلاتة. لأي ماتش في الشارع أو الحوش أو الصالة.',['Flutter','Scoreboard']],
['MUDARIS','mudaris','Students, their marks, and the average of each one and of the class. For a tutor or a teacher keeping marks on a phone.','الطلبة ودرجاتهم ومتوسط كل واحد ومتوسط الفصل. لمدرّس أو مدرّس خصوصي بيسجل الدرجات على الموبايل.',['Flutter','A']],
['JAMAA','jamaa','Everyone writes what they paid on a trip or an outing, and the app works out the balance for each person and who should pay whom.','كل واحد يكتب دفع إيه في رحلة أو خروجة، والتطبيق يحسب رصيد كل واحد ومين يدفع لمين.',['Flutter','Split']],
['GHIDHA','ghidha','Log what you ate with its calories and protein, set a daily target, and see what is left before the day ends.','سجل اللي أكلته بالسعرات والبروتين، حدد هدف يومي، وشوف فاضل لك قد إيه قبل ما اليوم يخلص.',['Flutter','Meals']],
['MAHARA','mahara','One tap per practice session with the minutes, a total per skill and a streak, so you can see the hours you actually put in.','ضغطة لكل حصة تدريب بالدقايق، وإجمالي لكل مهارة وسلسلة أيام، عشان تشوف الساعات اللي حطيتها فعلًا.',['Flutter','Minutes']],
['MUKHTAR','mukhtar','List the options and the criteria that matter, give each criterion a weight, score every option, and see the total that decides it.','اكتب الاختيارات والمعايير اللي بتفرق، حدد وزن لكل معيار، قيّم كل اختيار، وشوف الإجمالي اللي بيحسم القرار.',['Flutter','A']],
['KAHRA','kahra','Add the appliances with their watts and the hours they run, set your price per kWh, and see the monthly bill they add up to.','ضيف الأجهزة بقدرتها بالواط وعدد ساعات تشغيلها، حدد سعر الكيلوواط، وشوف فاتورة الشهر اللي بتعملها.',['Flutter','What']],
['HADIQA','hadiqa','Each plant with how often it needs water and when it was last watered, so the app tells you which ones are due today.','كل نبتة بمواعيد ريّها وآخر مرة اتروت، والتطبيق يقولك أنهي واحدة مستحقة النهاردة.',['Flutter','Watering']]
];

const labs=[
['DAMAN','daman','/apps/daman/','Warranty and service tracker: every purchase with its warranty end date worked out, a days-left countdown, the status at a glance, a service log for each item, search and filters that combine, and a JSON backup you keep.','متتبع ضمان وصيانة: كل حاجة بتشتريها وتاريخ نهاية ضمانها محسوب، وعدّاد أيام باقية، وحالة واضحة، وسجل صيانة لكل حاجة، وبحث وفلاتر، ونسخة احتياطية JSON بتاعتك.',['Offline','Utility'],'apps/daman'],
['KARIM','karim','/sites/karim/','Single-screen cinema front: six films with genre, runtime, language and subtitles, showtimes, a 60-seat map with the sold seats already blocked out, seat picking with a live total, a booking code, a tickets page and a box office desk that cancels and frees the seats.','واجهة سينما بشاشة واحدة: ستة أفلام بالنوع والمدة واللغة والترجمة، ومواعيد، وخريطة ٦٠ كرسي والمحجوز مقفول فيها، واختيار كراسي بإجمالي متحرك، وكود حجز، وصفحة تذاكر، وشباك تذاكر بيلغي ويرجّع الكراسي فاضية.',['Static','Booking'],'sites/karim'],
['WARSHA','warsha','/sites/warsha/','Repair workshop front: twelve services with real prices and turnaround, search and category filters, a detail page that lists exactly what is done, a booking request that returns a reference and a place in the queue, a queue board and a demo desk that moves each job along.','واجهة ورشة تصليح: اتناشر خدمة بأسعار ووقت شغل حقيقي، وبحث وأقسام، وصفحة خدمة بتفصّل الشغل بالظبط، وطلب حجز بيرجع رقم ومكان في الطابور، ولوحة طابور ومكتب تجريبي بيحرّك كل شغلانة لقدام.',['Static','Service'],'sites/warsha'],

['PULSE','pulse','/apps/pulse/','A real training week from your goal, level and equipment: sets, reps, rest and nutrition habits.','أسبوع تدريب حقيقي من هدفك ومستواك وأدواتك: مجموعات وتكرارات وراحة وعادات تغذية.',['Health']],
['CVORA','cvora','/apps/cvora/','Your real experience in rough notes becomes a clean CV summary, strong bullets and a cover letter for one job, in Arabic or English.','خبرتك الحقيقية بنقط سريعة تتحول لملخص سيرة ونقط قوية وخطاب تقديم لوظيفة معينة، عربي أو إنجليزي.',['Career']],
['LEXORA','lexora','/apps/lexora/','Paste a lease, contract or terms of service: plain summary, risky clauses, and the questions to ask before signing.','الصق عقد إيجار أو عمل أو شروط خدمة: ملخص بسيط وبنود خطرة والأسئلة اللي تسألها قبل التوقيع.',['Legal']],
['QUIZORA','quizora','/apps/quizora/','Paste lesson notes and get flashcards, a quiz and the answers, built only from what your notes actually say.','الصق ملاحظات الدرس وهات كروت مذاكرة واختبار والإجابات، من اللي مكتوب في ملاحظاتك بس.',['Study']],
['WRITORA','writora','/apps/writora/','The email, complaint, request or apology you need, in the right tone and length, ready to copy.','الإيميل أو الشكوى أو الطلب أو الاعتذار اللي محتاجه، بالأسلوب والطول المناسبين، جاهز للنسخ.',['Writing']],
['SCHOLARA','scholara','/apps/scholara/','A day-by-day plan from today to exam day that front-loads the hard parts and leaves room for revision.','خطة يوم بيوم من النهاردة ليوم الامتحان، بتقدّم الأصعب وبتسيب وقت للمراجعة.',['Study']],
['BUDGETORA','budgetora','/apps/budgetora/','Your income and costs become a monthly plan, what is left, and the two or three changes that free up the most money.','دخلك ومصاريفك تتحول لميزانية شهرية والباقي وأهم تغييرين أو تلاتة بيوفروا أكتر فلوس.',['Money']],
['INTERVORA','intervora','/apps/intervora/','The questions your role really gets, what a strong answer contains, the mistake to avoid, and what to ask them back.','الأسئلة اللي وظيفتك بتتسألها فعلاً، وإيه اللي في الإجابة القوية، والغلط اللي تتجنبه، وتسألهم إيه.',['Career']],
['PITCHORA','pitchora','/apps/pitchora/','Problem, solution, audience, difference and a 60-second script for a competition, a class or an investor.','المشكلة والحل ولمين وإيه اللي يميزه وسكريبت ٦٠ ثانية لمسابقة أو فصل أو مستثمر.',['Pitch']],
['CHEFORA','chefora','/apps/chefora/','Type what is in the fridge and get three recipes that use it, with steps, timings and a cook tip.','اكتب اللي في التلاجة وهات ٣ وصفات بتستخدمه، بخطوات وأوقات ونصيحة شيف.',['Food']],
['MINDORA','mindora','/apps/mindora/','A private mood journal that stays on your device, with a weekly reflection and one small next step.','دفتر مزاج خاص بيفضل على جهازك، مع تأمل أسبوعي وخطوة صغيرة واحدة.',['Wellbeing']],
['NOTARA','notara','/apps/notara/','Meeting or lecture notes become decisions, action items with owners, and what is still open.','ملاحظات اجتماع أو محاضرة تتحول لقرارات ومهام بمسؤول لكل واحدة وإيه اللي لسه مفتوح.',['Work']],
['REPLYORA','replyora','/apps/replyora/','The reply to a message or email, in the tone you pick: firm, warm, formal or short.','الرد على رسالة أو إيميل بالأسلوب اللي تختاره: حازم، ودود، رسمي أو قصير.',['Writing']],
['SHOPORA','shopora','/apps/shopora/','Product description, three social captions and the questions buyers ask, from facts you give.','وصف منتج و٣ كابشن والأسئلة اللي المشتري بيسألها، من الحقائق اللي بتكتبها.',['Shop']],
['GRAMORA','gramora','/apps/gramora/','Grammar, punctuation and clumsy phrasing fixed without changing what you meant, with a list of changes.','قواعد وترقيم وصياغة تتصلح من غير ما يتغيّر معناك، مع قايمة بالتغييرات.',['Editor']],
['NAMORA','namora','/apps/namora/','Twelve project or brand names with the reason each works, the ones to avoid, and how to check availability.','١٢ اسم لمشروع أو براند مع سبب نجاح كل واحد، والأسماء اللي تتجنبها، وإزاي تتأكد إن الاسم فاضي.',['Naming']],
['EXPLORA','explora','/apps/explora/','Any concept explained at the depth you choose, with an everyday example, a worked example and the next questions.','أي مفهوم مشروح بالعمق اللي تختاره، بمثال من الحياة ومثال محلول والأسئلة اللي بعديه.',['Learning']],
['THINKORA','thinkora','/apps/thinkora/','A decision laid out: each option, its tradeoffs, the regret test and a cheap test you can run this week.','قرار محطوط قدامك: كل خيار ومفاضلاته واختبار الندم وتجربة رخيصة تعملها الأسبوع ده.',['Decisions']],
['STORYORA','storyora','/apps/storyora/','A memory in your own words becomes a short story of about 400 words that keeps your facts.','لحظة بكلامك تتحول لقصة قصيرة حوالي ٤٠٠ كلمة بتحافظ على حقائقك.',['Writing']],
['TRANSORA','transora','/apps/transora/','Translation between Arabic and English that keeps the register and flags what does not carry over.','ترجمة بين العربي والإنجليزي بتحافظ على مستوى اللغة وتنبّهك للي مش بيتترجم.',['Arabic']],
['PLANORA','planora','/apps/planora/','Your tasks and real hours become a week that fits, with what will not fit named instead of squeezed.','مهامك وساعاتك الحقيقية يبقوا أسبوع يناسبهم، واللي مش هيدخل بيتقال بدل ما يتزوّق.',['Planning']],
['DRESSORA','dressora','/apps/dressora/','An outfit from the clothes you already own, for the place you are going, with what to leave out.','طقم من هدومك اللي عندك للمكان اللي رايحه، وإيه اللي تسيبه.',['Style']],
['TRIPOVA','tripova','/apps/tripova/','A day-by-day trip plan that fits your days, budget and what you actually like.','خطة رحلة يوم بيوم على أيامك وميزانيتك واللي بتحبه فعلًا.',['Travel']],
['NEGOORA','negoora','/apps/negoora/','The opening line, the answers to their objections and your walk-away line for a negotiation.','جملة البداية وردود الاعتراضات وجملة الانسحاب في أي تفاوض.',['Money']],
['HANDORA','handora','/apps/handora/','Household repair steps in order, what to switch off first and where to stop and call someone.','خطوات إصلاح البيت بالترتيب، تقفل إيه الأول وفين توقف وتجيب حد.',['Repairs']],
['CAREORA','careora','/apps/careora/','A short symptom summary to read out and the questions worth asking the doctor. Sample only.','ملخص قصير للأعراض تقراه والأسئلة اللي تسألها للدكتور. نموذج فقط.',['Health']],
['MEALORA','mealora','/apps/mealora/','Seven days of meals on your budget and the shopping list that covers them.','سبع أيام أكل في حدود ميزانيتك وقائمة مشتريات تغطيهم.',['Food']],
['DEBATORA','debatora','/apps/debatora/','The strongest case for and against a decision, and what evidence would settle it.','أقوى حجة مع وأقوى حجة ضد القرار، وإيه الدليل اللي يحسمه.',['Decisions']],
['GIFTORA','giftora','/apps/giftora/','Five gift ideas that fit one person and one budget, with why each works.','خمس أفكار هدايا على مقاس شخص وميزانية، وليه كل واحدة مناسبة.',['Gifts']],
['SPEECHORA','speechora','/apps/speechora/','An opening line, three points with a story slot and a close, timed to the minutes you have.','جملة بداية وتلات نقاط بمكان لقصة وختام، على قد الدقايق اللي معاك.',['Speaking']],
['JOBORA','jobora','/apps/jobora/','The eight questions they will ask, answer skeletons from your own experience, and what to ask them.','التمن أسئلة اللي هيسألوها وهياكل إجابة من خبرتك والأسئلة اللي تسألها لهم.',['Careers']],
['FITORA','fitora','/apps/fitora/','Height, weight, age and how active you are become five numbers worth knowing: BMI, resting calories, daily calories, a healthy weight range for your height and how much water a day suits you.','طولك ووزنك وسنك ومستوى حركتك بيتحولوا لخمس أرقام مهمة: مؤشر كتلة الجسم، سعرات الراحة، سعرات اليوم، نطاق وزن صحي لطولك، وقد إيه مياه في اليوم.',['Health']],
['DUEORA','dueora','/apps/dueora/','Put in the amount, the yearly interest and the number of months. You get the monthly instalment, the total you will pay, how much of it is interest, and the first year month by month.','اكتب المبلغ والفايدة السنوية وعدد الشهور. هتشوف القسط الشهري، وإجمالي اللي هتدفعه، وقد إيه منهم فوايد، وأول سنة شهر بشهر.',['Money']],
['UNITORA','unitora','/apps/unitora/','Length, weight, temperature, area, volume, speed, data and time, with exact factors and a short working line so you can check the answer yourself.','طول ووزن وحرارة ومساحة وحجم وسرعة وبيانات ووقت، بمعاملات دقيقة وسطر شرح قصير تتأكد بيه من الإجابة بنفسك.',['Tools']],
['GRADORA','gradora','/apps/gradora/','Add your marks with their weights and you get the weighted average, the letter grade, and the mark the final exam must carry to reach the target you set.','ضيف درجاتك بأوزانها وهتاخد المتوسط الموزون والتقدير، والدرجة اللي لازم تجيبها في الامتحان النهائي عشان توصل للهدف اللي حاططه.',['Study']],
['DATEFORA','datefora','/apps/datefora/','How many days, weeks and months between two dates, what date lands after adding days, and an exact age in years, months and days.','كام يوم وأسبوع وشهر بين تاريخين، وإيه التاريخ اللي بعد إضافة أيام، والسن بالظبط بالسنين والشهور والأيام.',['Time']],
['SCALORA','scalora','/apps/scalora/','Paste the ingredient list with its amounts and the servings it makes, say how many you are cooking for, and get the new amounts in fractions you can actually measure.','الصق مقادير الوصفة والكمية اللي بتعملها، واكتب هتطبخ لكام واحد، وهتاخد المقادير الجديدة بكسور تقدر تقيسها فعلًا.',['Kitchen']],
['SPLITORA','splitora','/apps/splitora/','A bill, a tip, and people who did not all eat the same. Give each person a share weight and SPLITORA gives every person an exact amount that adds up to the bill.','حساب وبقشيش وناس مش أكلوا نفس الحاجة. حدد وزن كل واحد، وسبليتورا بتديك مبلغ لكل شخص ومجموعهم بيساوي الحساب بالظبط.',['Money']],
['FUELORA','fuelora','/apps/fuelora/','Distance, your car’s consumption and the price of a litre become the fuel cost of the trip, the cost per kilometre, and what each passenger owes if you share it.','المسافة واستهلاك عربيتك وسعر اللتر بيتحولوا لتكلفة البنزين للمشوار، وتكلفة الكيلومتر، ونصيب كل راكب لو هتتقاسموها.',['Travel']],
['PALETTORA','palettora','/apps/palettora/','One colour becomes a full palette by harmony, with each swatch’s hex and RGB, and a real WCAG contrast check against black and white so you know what text can sit on it.','لون واحد بيتحول لباليت كامل بالتناسق، مع كود كل لون و RGB، وفحص تباين WCAG حقيقي مع الأسود والأبيض عشان تعرف تكتب عليه بإيه.',['Design']],
['TIMERA','timera','/apps/timera/','A countdown that runs your rounds for you: work minutes, rest minutes, how many rounds, and a beep at every switch so you never look at the screen.','عدّاد بيمشي الجولات بدالك: دقايق شغل، دقايق راحة، كام جولة، وصوت عند كل تبديل عشان متبصش على الشاشة.',['Focus']],
['PASSWORDORA','passwordora','/apps/passwordora/','Make a random password with the character sets you choose, then see its real entropy in bits, how long an offline attack would take, and what is weak about it.','اعمل كلمة سر عشوائية بالحروف والأرقام اللي تختارها، وشوف قوتها الحقيقية بالبت، وكام وقت هيكسرها هجوم أوفلاين، وإيه الضعف فيها.',['Security']],
['WORDORA','wordora','/apps/wordora/','Paste any text and see words, sentences, reading time, the words you repeat most, and a readability score that tells you how hard it is to read.','الصق أي نص وشوف عدد الكلمات والجمل ووقت القراءة وأكتر الكلمات اللي بتكررها، ودرجة سهولة القراءة اللي بتقولك النص صعب قد إيه.',['Writing']],
['WEEKORA','weekora','/apps/weekora/','Fill the grid with your classes, keep it in this browser, mark today, and print it. Free periods stay visible so you can see the real gaps in your day.','املا الشبكة بحصصك، هتتحفظ في المتصفح، النهاردة متعلّم، واطبعها. الحصص الفاضية بتفضل ظاهرة عشان تشوف الفراغات الحقيقية في يومك.',['Study']],
['HABITORA','habitgrid','/apps/habitgrid/','Add the habits you want to keep, tap a square for every day you did them, and watch the streak and the completion rate. Everything stays in this browser.','ضيف العادات اللي عايز تحافظ عليها، دوس على مربع كل يوم عملتها، وشوف السلسلة ونسبة الإنجاز. كل حاجة بتفضل في المتصفح.',['Habits']],
['MORSEORA','morseora','/apps/morseora/','Turn any text into Morse code with correct spacing, play it out loud with the real dot and dash timing, and read Morse back into letters.','حوّل أي نص لمورس بمسافات صح، شغّله بصوت بتوقيت النقطة والشرطة الحقيقي، واقرا مورس ورجّعه حروف.',['Tools']],
['BINORA','binora','/apps/binora/','Type a number in any base and see it in decimal, hex, octal and binary at once, with the bits laid out in 8, 16 and 32 bit views and the signed reading of the same bits.','اكتب رقم في أي نظام وشوفه عشري وهيكس وثماني وثنائي في نفس الوقت، والبتات في شكل ٨ و١٦ و٣٢ بت، والقراءة بالإشارة لنفس البتات.',['Developer']],
['PERCENTORA','percentora','/apps/percentora/','A share of a number, the change between two numbers, a discount, and adding or removing VAT, each with the working shown so you can check it.','نسبة من رقم، والتغير بين رقمين، والخصم، وإضافة أو خصم ضريبة القيمة المضافة، وكل واحدة بالخطوات عشان تراجعها.',['Money']],
['SLEEPORA','sleepora','/apps/sleepora/','Sleep runs in about ninety minute cycles. Pick a bedtime and get the times to set the alarm so you wake at the end of a cycle, or pick a wake time and see when to be asleep.','النوم بيمشي في دورات حوالي ٩٠ دقيقة. اختار معاد النوم وشوف أوقات المنبه عشان تصحى في آخر دورة، أو اختار وقت الصحيان وشوف تنام إمتى.',['Health']],
['RESIZORA','resizora','/apps/resizora/','Pick a photo, choose a maximum width and a quality, and get a smaller file with the before and after sizes. The image never leaves your browser.','اختار صورة، حدد أقصى عرض وجودة، وهتاخد ملف أصغر مع حجم قبل وبعد. الصورة مش بتسيب المتصفح خالص.',['Media']],
['RANDOMORA','randomora','/apps/randomora/','Put in your options with weights, spin once, and get one pick plus the real odds of each option. Also dice, coins and a number in a range.','اكتب اختياراتك بأوزانها، لف مرة واحدة، وهتاخد اختيار واحد مع الاحتمال الحقيقي لكل واحد. وكمان زهر وكورة ورقم في مدى.',['Decisions']]
];
function labCard(n,slug,live,en,ar,tags,i,codePath){const d=document.createElement('article');d.className='card reveal';d.id=slug;d.style.setProperty('--d',(i%3)*80+'ms');
const num=String(i+1).padStart(2,'0');
d.innerHTML=`<a class="thumb" href="${live}" aria-label="${n}"><div class="bar"><i></i><i></i><i></i><em>ahmed-essam-portfolio-tau.vercel.app${live}</em></div><img src="assets/shots/lab-${slug}.jpg" alt="${n} first page" loading="lazy" width="800" height="500"></a><div class="cbody"><div class="ctop"><h3>${n}</h3><span class="num">${num}</span></div><p data-en="${en.replace(/"/g,"&quot;")}" data-ar="${ar.replace(/"/g,"&quot;")}"></p><div class="tags">${tags.map(t=>`<span>${t}</span>`).join('')}</div><div class="links"><a class="live" href="${live}"><span data-k="live"></span>${arrow}</a><a href="${GH}ahmed-essam-portfolio/tree/main/${codePath||('apps/'+slug)}" target="_blank" rel="noopener" data-k="code"></a><a href="assets/pdf/${slug}.pdf" target="_blank" rel="noopener" data-k="pdf"></a></div></div>`;return d}
const T={en:{nav_about:'About',nav_platforms:'Platforms',nav_labs:'Web apps',nav_apps:'Android',nav_contact:'Contact',eyebrow:'Developer · Egypt',lead:'I build complete, free and open-source software: web platforms you can open right now and Android apps for safety, health, faith, learning and energy.',cta_live:'See live platforms',stat_web:'live web apps',stat_apps:'Android apps',stat_free:'free and open source',about_h:'About',about_p1:'I am Ahmed, a student developer from Egypt. I like turning an idea into something real that people can use, from the first screen to the database behind it.',about_p2:'Everything here is built with free tools and published openly. When something cannot work for free, I say so instead of faking it.',plat_h:'Web platforms',plat_sub:'Twenty-one full platforms: shops, course platforms and dashboards. Every one is live, bilingual Arabic and English, and stores real orders and enrolments. Payments are by manual transfer, not a card gateway.',apps_h:'Android apps',apps_sub:'Flutter apps, each with its own open repository and downloadable APK in Releases.',contact_h:'Contact',contact_p:'Reach me by email, WhatsApp or Facebook, and see all my code on GitHub.',foot:'Built with free tools.',live:'Open live',code:'Code',apk:'APK / Releases',pdf:'PDF',btn:'العربية'},
ar:{nav_about:'نبذة',nav_platforms:'المنصات',nav_labs:'تطبيقات الويب',nav_apps:'أندرويد',nav_contact:'تواصل',eyebrow:'مطوّر · مصر',lead:'أبني برامج كاملة ومجانية ومفتوحة المصدر: منصات ويب تقدر تفتحها دلوقتي وتطبيقات أندرويد للأمان والصحة والدين والتعلّم والطاقة.',cta_live:'شوف المنصات الحيّة',stat_web:'تطبيق ويب حيّ',stat_apps:'تطبيق أندرويد',stat_free:'مجاني ومفتوح المصدر',about_h:'نبذة',about_p1:'أنا أحمد، مطوّر طالب من مصر. بحب أحوّل الفكرة لحاجة حقيقية الناس تستخدمها، من أول شاشة لحد قاعدة البيانات.',about_p2:'كل حاجة هنا مبنية بأدوات مجانية ومنشورة للجميع. ولما حاجة متنفعش تشتغل مجانًا بقول ده بصراحة ومبزوّرش.',plat_h:'منصات الويب',plat_sub:'واحد وعشرين منصة كاملة: متاجر ومنصات كورسات ولوحات تحكم. كلها حيّة بالعربي والإنجليزي وبتسجّل الطلبات والتسجيلات فعلاً. الدفع بتحويل يدوي مش بوابة كروت.',apps_h:'تطبيقات أندرويد',apps_sub:'تطبيقات Flutter، ولكل تطبيق مستودع مفتوح وملف APK للتحميل في Releases.',contact_h:'تواصل',contact_p:'أفضل طريقة للوصول لي ولرؤية كل الكود هي GitHub.',foot:'مبني بأدوات مجانية.',live:'افتح الموقع',code:'الكود',apk:'APK / الإصدارات',pdf:'ملف PDF',btn:'English'}};
Object.assign(T.en,{nav_cta:'Say hello',hero_pre:'Hi, I\u2019m',cta_code:'View GitHub',scroll:'Scroll',work_h:'Selected work',marq:'Open source · Free forever · Arabic + English · Built from scratch',about_k:'About me',stack_h:'Stack I work with',dir_h:'Every project',dir_sub:'One list, all live',dir_web:'Web apps',dir_apps:'Android apps',about_stat1:'Web apps live right now',labs_h:'Web apps',labs_sub:'Forty web apps you can open right now, free and without an account.',about_stat2:'Android apps with APKs',about_stat3:'Languages: Arabic + English (RTL)',all:'All',contact_big:'Let\u2019s build something together.',contact_k:'Contact',up:'Back to top'});
Object.assign(T.ar,{nav_cta:'تواصل معايا',hero_pre:'أنا',cta_code:'شوف GitHub',scroll:'انزل',work_h:'أعمال مختارة',marq:'مفتوح المصدر · مجاني دايمًا · عربي + إنجليزي · مبني من الصفر',about_k:'عني',stack_h:'التقنيات اللي بشتغل بيها',dir_h:'كل المشاريع',dir_sub:'قائمة واحدة، كلها حيّة',dir_web:'تطبيقات ويب',dir_apps:'تطبيقات أندرويد',about_stat1:'تطبيق ويب حيّ دلوقتي',labs_h:'تطبيقات ويب',labs_sub:'أربعين تطبيق ويب تقدر تفتحهم دلوقتي، مجانًا وبدون حساب.',about_stat2:'تطبيق أندرويد بملفات APK',about_stat3:'لغات: عربي + إنجليزي (RTL)',all:'الكل',contact_big:'تعالى نبني حاجة مع بعض.',contact_k:'تواصل',up:'لأعلى'});
let lang=localStorage.getItem('lang')||'en';
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const arrow='<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M7 17 17 7M8 7h9v9"/></svg>';
function card(n,repo,live,en,ar,tags,isApp,i){const d=document.createElement('article');d.className='card reveal';d.id=repo;d.style.setProperty('--d',(i%3)*80+'ms');
const num=String(i+1).padStart(2,'0');
const th=isApp?`<div class="thumb app"><img src="assets/icons/${repo}.png" alt="${n} icon" loading="lazy" width="96" height="96"></div>`:`<a class="thumb" href="${live}" target="_blank" rel="noopener" aria-label="${n}"><div class="bar"><i></i><i></i><i></i><em>${live.replace('https://','')}</em></div><img src="assets/shots/${repo}.jpg" alt="${n} first page" loading="lazy" width="800" height="500"></a>`;
d.innerHTML=th+`<div class="cbody"><div class="ctop"><h3>${n}</h3><span class="num">${num}</span></div><p data-en="${en.replace(/"/g,"&quot;")}" data-ar="${ar.replace(/"/g,"&quot;")}"></p><div class="tags">${tags.map(t=>`<span>${t}</span>`).join('')}</div><div class="links">${live?`<a class="live" href="${live}" target="_blank" rel="noopener"><span data-k="live"></span>${arrow}</a>`:''}<a href="${GH}${repo}" target="_blank" rel="noopener" data-k="code"></a>${isApp?`<a href="${apkHref(repo)}" target="_blank" rel="noopener" data-k="apk"></a>`:''}<a href="assets/pdf/${repo}.pdf" target="_blank" rel="noopener" data-k="pdf"></a></div></div>`;return d}
const pg=$('#webGrid'),ag=$('#appGrid');
platforms.forEach((p,i)=>pg.append(card(p[0],p[1],p[2],p[3],p[4],p[5],false,i)));
labs.forEach((l,i)=>pg.append(labCard(l[0],l[1],l[2],l[3],l[4],l[5],i+platforms.length,l[6])));
apps.forEach((a,i)=>ag.append(card(a[0],a[1],null,a[2],a[3],a[4],true,i)));
function apply(){const t=T[lang];document.documentElement.lang=lang;document.documentElement.dir=lang==='ar'?'rtl':'ltr';
$$('[data-i18n]').forEach(e=>e.textContent=t[e.dataset.i18n]);
$$('[data-k]').forEach(e=>e.textContent=t[e.dataset.k]);
$$('[data-en]').forEach(e=>e.textContent=e.dataset[lang]);
$('#lang').textContent=t.btn;}
$('#lang').onclick=()=>{lang=lang==='en'?'ar':'en';localStorage.setItem('lang',lang);apply()};
$('#yr').textContent=new Date().getFullYear();
apply();
// reveal
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.08,rootMargin:'0px 0px -40px 0px'});
$$('.reveal').forEach(e=>io.observe(e));
// count-up
const co=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;co.unobserve(e.target);const el=e.target,end=+el.dataset.n,suf=el.dataset.s||'';const t0=performance.now();(function f(t){const p=Math.min(1,(t-t0)/1400),v=Math.round(end*(1-Math.pow(1-p,3)));el.textContent=v+suf;if(p<1)requestAnimationFrame(f)})(t0)}),{threshold:.6});
$$('[data-n]').forEach(e=>co.observe(e));
// spotlight on cards + tilt-free glow
$$('.card,.bento>div').forEach(c=>c.addEventListener('pointermove',e=>{const r=c.getBoundingClientRect();c.style.setProperty('--mx',e.clientX-r.left+'px');c.style.setProperty('--my',e.clientY-r.top+'px')}));
// scroll progress + nav state + active link
const bar=$('#progress'),nav=$('.nav'),secs=$$('main section[id]'),links=$$('.nav nav a[href^="#"]');
function onS(){const h=document.documentElement,p=h.scrollTop/(h.scrollHeight-h.clientHeight);bar.style.transform=`scaleX(${p})`;nav.classList.toggle('stuck',h.scrollTop>20);let cur='';secs.forEach(s=>{if(s.getBoundingClientRect().top<innerHeight*.4)cur=s.id});links.forEach(a=>a.classList.toggle('on',a.getAttribute('href')==='#'+cur))}
addEventListener('scroll',onS,{passive:true});onS();
// magnetic buttons
if(matchMedia('(hover:hover)').matches)$$('.btn').forEach(b=>{b.addEventListener('pointermove',e=>{const r=b.getBoundingClientRect();b.style.transform=`translate(${(e.clientX-r.left-r.width/2)*.15}px,${(e.clientY-r.top-r.height/2)*.25}px)`});b.addEventListener('pointerleave',()=>b.style.transform='')});
// cursor glow
const glow=$('#glow');if(glow&&matchMedia('(hover:hover)').matches)addEventListener('pointermove',e=>{glow.style.transform=`translate(${e.clientX-300}px,${e.clientY-300}px)`},{passive:true});

// index directory: every project, numbered, one click away
(function(){
  const dw=document.getElementById('dirWeb'), da=document.getElementById('dirApps');
  if(!dw||!da) return;
  const mk=(host,list)=>{ list.forEach((x,i)=>{ const li=document.createElement('li');
    const a=document.createElement('a'); a.href='#'+x[1];
    a.innerHTML='<i>'+String(i+1).padStart(2,'0')+'</i><span></span>';
    a.querySelector('span').textContent=x[0]; li.append(a); host.append(li); }); };
  const webTotal = platforms.length + labs.length;
  mk(dw, platforms.concat(labs));
  mk(da, apps);
  const wb = document.getElementById('dirWebN'), ab = document.getElementById('dirAppsN');
  if (wb) wb.textContent = webTotal;
  if (ab) ab.textContent = apps.length;
})();

/* One source of truth for every count on the page: the project arrays. */
(function () {
  var webN = (typeof platforms !== 'undefined' ? platforms.length : 0) + (typeof labs !== 'undefined' ? labs.length : 0);
  var appN = (typeof apps !== 'undefined' ? apps.length : 0);
  var pill = document.querySelectorAll('.live-pill b');
  if (pill[0]) pill[0].textContent = webN;
  if (pill[1]) pill[1].textContent = appN;
  var cta = document.querySelectorAll('.cta .btn b');
  if (cta[0]) cta[0].textContent = webN;
  if (cta[1]) cta[1].textContent = appN;
  var st = document.querySelectorAll('.hero-stats li b');
  if (st[0]) { st[0].dataset.n = webN; st[0].textContent = webN; }
  if (st[1]) { st[1].dataset.n = appN; st[1].textContent = appN; }
  var dw = document.getElementById('dirWebN'), da = document.getElementById('dirAppsN');
  if (dw) dw.textContent = webN;
  if (da) da.textContent = appN;
  var counts = document.querySelectorAll('.count b');
  if (counts[0]) counts[0].textContent = webN;
  if (counts[1]) counts[1].textContent = appN;
  if (typeof T === 'object') {
    T.en.labs_sub = webN + ' web apps you can open right now, free and without an account.';
    T.ar.labs_sub = webN + ' تطبيق ويب تقدر تفتحهم دلوقتي، مجانًا وبدون حساب.';
    var subEl = document.querySelector('#web .sec-head .sub');
    if (subEl) subEl.textContent = T[document.documentElement.lang === 'ar' ? 'ar' : 'en'].labs_sub;
  }
  var orbit = document.querySelector('.orbit-hint');
  if (orbit) orbit.textContent = orbit.textContent.replace(/\d+ projects/, (webN + appN) + ' projects');
})();
