/**
 * The two languages of the site. English is written in the components; Arabic is looked up here by the
 * English line, so a line with no Arabic yet simply shows in English.
 *
 * The Arabic is plain Modern Standard Arabic, written for restaurant owners and managers in Qatar.
 * Temperatures are written with °C, as on the readings, numbers stay in Western digits, and "natour" stays in Latin letters.
 */
export type Locale = "en" | "ar";

/** Keeps a negative number reading left to right inside Arabic text, so the minus sign stays in front. */
const ltr = (text: string) => `⁦${text}⁩`;

const AR: Record<string, string> = {
  // Top bar and footer
  "Book a demo": "احجز عرضًا توضيحيًا",
  Language: "اللغة",
  "natour, back to top": "natour، العودة إلى الأعلى",
  "Privacy policy": "سياسة الخصوصية",
  "Temperature rules": "اشتراطات درجات الحرارة",
  WhatsApp: "واتساب",
  "Message us on WhatsApp": "راسلنا على واتساب",

  // Hero
  "Watching every fridge and freezer in your kitchen, at 3am.":
    "نراقب لك كل ثلاجة وفريزر في مطبخك، حتى في الثالثة فجرًا.",
  "Watching your": "نراقب لك",
  ",": "،",
  "at 3am.": "حتى في الثالثة فجرًا.",
  "walk-in chiller": "غرفة التبريد",
  "main fridge": "الثلاجة الرئيسية",
  freezer: "الفريزر",
  "prep fridge": "ثلاجة التحضير",

  // The kitchen
  "Most kitchens still log temperatures by hand.":
    "معظم المطابخ ما زالت تسجّل درجات الحرارة يدويًا.",
  "does it for you.": "يسجّلها عنك.",
  "Wireless sensor": "حساس لاسلكي",
  "and checks the temperature every 5 minutes": "ويقيس درجة الحرارة كل 5 دقائق",
  "A small round white natour sensor.": "حساس natour صغير، أبيض ومستدير.",
  "Hover over a sensor to test an alert": "مرّر المؤشر فوق أي حساس لتجربة التنبيه",
  "Tap a sensor to test an alert": "اضغط على أي حساس لتجربة التنبيه",
  "WhatsApp alert sent": "أُرسل تنبيه عبر واتساب",
  "SMS alert sent": "أُرسل تنبيه برسالة نصية",
  "Temperature restored": "عادت الحرارة إلى نطاقها",
  "Walk-in chiller": "غرفة التبريد",
  "Cold room": "المخزن المبرّد",
  "Main fridge": "الثلاجة الرئيسية",
  Freezer: "الفريزر",
  "Prep fridge": "ثلاجة التحضير",
  "Upright fridge": "الثلاجة العمودية",
  "A commercial kitchen with a wireless natour sensor in every unit.":
    "مطبخ تجاري فيه حساس natour لاسلكي داخل كل جهاز.",

  // Alerts
  "Real-time alerts": "تنبيهات فورية",
  "Fridge running warm?": "حرارة الثلاجة ترتفع؟",
  "Instant SMS.": "رسالة نصية فورية.",
  "No reply?": "لم يرد أحد؟",
  "natour calls you.": "natour يتصل بك.",
  "Alerts are sent by": "تُرسل التنبيهات عبر",
  SMS: "رسالة نصية",
  "Phone call": "مكالمة هاتفية",
  "Business account": "حساب تجاري",
  "A phone showing a WhatsApp chat with natour. Example messages:":
    "هاتف يعرض محادثة واتساب مع natour. أمثلة على الرسائل:",
  "Main fridge is climbing": "حرارة الثلاجة الرئيسية في ارتفاع",
  "3.8°C and rising. Its limit is 4°C.": `الحرارة ${ltr("3.8°C")} وترتفع. الحد الأعلى ${ltr("4°C")}.`,
  "Alert: Main fridge": "تنبيه: الثلاجة الرئيسية",
  "5.2°C, above its 4°C limit. Check the door is closed.": `الحرارة ${ltr("5.2°C")}، أعلى من الحد ${ltr("4°C")}. يُرجى التأكد من إغلاق الباب.`,
  "Escalated to the manager": "تم تصعيد التنبيه إلى المدير",
  "Main fridge is still at 5.4°C.": `ما زالت حرارة الثلاجة الرئيسية ${ltr("5.4°C")}.`,
  "Walk-in chiller is climbing": "حرارة غرفة التبريد في ارتفاع",
  "3.9°C and rising. Its limit is 4°C.": `الحرارة ${ltr("3.9°C")} وترتفع. الحد الأعلى ${ltr("4°C")}.`,
  "Alert: Walk-in chiller": "تنبيه: غرفة التبريد",
  "4.8°C, above its 4°C limit.": `الحرارة ${ltr("4.8°C")}، أعلى من الحد ${ltr("4°C")}.`,
  "Freezer is climbing": "حرارة الفريزر في ارتفاع",
  "−18.5°C and rising. Its limit is −18°C.": `الحرارة ${ltr("−18.5°C")} وترتفع. الحد الأعلى ${ltr("−18°C")}.`,

  // Dashboard
  "Live dashboard": "لوحة متابعة مباشرة",
  "All your appliances,": "كل أجهزتك،",
  "on one dashboard.": "في لوحة متابعة واحدة.",
  "Syncs every 5 minutes": "تحديث كل 5 دقائق",
  "Scheduled reports to your inbox": "تقارير مجدولة تصل إلى بريدك",
  "What the dashboard does": "ما تقدمه لوحة المتابعة",
  "The natour dashboard for one branch, showing one example day of readings for three units, with a button to download the day’s report.":
    "لوحة متابعة natour لفرع واحد، تعرض قراءات يوم نموذجي لثلاثة أجهزة، مع زر لتنزيل تقرير ذلك اليوم.",
  Live: "مباشر",
  Reports: "التقارير",
  Certificates: "الشهادات",
  Branches: "الفروع",
  Today: "اليوم",
  "West Bay": "الدفنة",
  Report: "التقرير",
  "4°C limit": `الحد ${ltr("4°C")}`,
  "−18°C limit": `الحد ${ltr("−18°C")}`,

  // Inspection log
  Certified: "سجل تفتيش",
  "inspection log": "معتمد",
  "Every reading,": "كل قراءة،",
  "certified by natour.": "معتمدة من natour.",
  "Food Safety Authority compliant": "مطابق لاشتراطات هيئة سلامة الغذاء",
  "Certified · 8 pages · 161 KB": "معتمد · 8 صفحات · 180 كيلوبايت",
  "Download a sample inspection log (PDF)": "تنزيل نموذج لسجل التفتيش بصيغة PDF",
  "Certificate of": "شهادة",
  "Temperature Compliance": "مطابقة درجات الحرارة",
  "This certifies that every unit below was held within its limit":
    "تشهد هذه الوثيقة بأن كل جهاز أدناه بقي ضمن حده المسموح",
  "1 to 31 December 2026": "من 1 إلى 31 ديسمبر 2026",
  "2 Jan 2027": "2 يناير 2027",
  "Date issued": "تاريخ الإصدار",
  "An example certificate of temperature compliance for December 2026: walk-in chiller, main fridge, freezer and prep fridge each held within its limit, stamped certified by natour, and downloadable as a PDF.":
    "نموذج لشهادة مطابقة درجات الحرارة لشهر ديسمبر 2026: غرفة التبريد والثلاجة الرئيسية والفريزر وثلاجة التحضير، وكل منها بقي ضمن حده المسموح. الشهادة مختومة بختم الاعتماد من natour، ويمكن تنزيلها بصيغة PDF.",
  Time: "الوقت",
  "Walk-in °C": `غرفة التبريد ${ltr("°C")}`,
  "Main fridge °C": `الثلاجة الرئيسية ${ltr("°C")}`,
  "Freezer °C": `الفريزر ${ltr("°C")}`,
  "Prep fridge °C": `ثلاجة التحضير ${ltr("°C")}`,

  // Package
  "Our package": "باقتنا",
  "QAR 399": "399 ر.ق",
  "/month": "شهريًا",
  "Zero commitment. Zero setup fees.": "بلا التزام. بلا رسوم تركيب.",
  "1 base station + 15 wireless sensors": "محطة أساسية واحدة + 15 حساسًا لاسلكيًا",
  "Same-day installation": "التركيب في اليوم نفسه",
  "24/7 customer support": "دعم العملاء على مدار الساعة",
  "Additional sensors are QAR 25 per month each":
    "كل حساس إضافي بسعر 25 ر.ق شهريًا",
  "Wireless sensors": "حساسات لاسلكية",
  "Base station": "محطة أساسية",

  // Questions
  "Commonly asked questions": "الأسئلة الشائعة",
  "Is natour recognised by the General Authority for Food Safety?": "هل natour معتمد لدى الهيئة العامة لسلامة الغذاء؟",
  "Yes. The General Authority for Food Safety recognises natour as a valid temperature record. Each month natour signs off your inspection log, ready to show an inspector.":
    "نعم. تعتمد الهيئة العامة لسلامة الغذاء natour سجلًا صالحًا لدرجات الحرارة. ويوقّع natour سجل التفتيش لمطبخك كل شهر، ليكون جاهزًا للعرض على المفتش.",
  "Do we need to change our equipment?": "هل نحتاج إلى تغيير أجهزتنا؟",
  "No. The sensors are wireless and sit inside each unit. We install everything in one visit, and nothing is wired into your fridges or freezers.":
    "لا. الحساسات لاسلكية وتوضع داخل كل جهاز. نركّب كل شيء في زيارة واحدة، ولا نوصل أي أسلاك بثلاجاتك أو فريزراتك.",
  "What if I have more than one kitchen?": "ماذا لو كان لدي أكثر من مطبخ؟",
  "Each kitchen needs its own base station, so each one is its own package at QAR 399 per month. All your kitchens show on one dashboard.":
    "يحتاج كل مطبخ إلى محطة أساسية خاصة به، لذا يكون لكل مطبخ باقته الخاصة بسعر 399 ر.ق شهريًا. وتظهر جميع مطابخك في لوحة متابعة واحدة.",
  "How long do the sensor batteries last?": "كم تدوم بطاريات الحساسات؟",
  "Over a year. When one runs low, we replace it free of charge.":
    "أكثر من سنة. وعندما تضعف إحداها، نستبدلها مجانًا.",
  "What if the power or internet goes out?":
    "ماذا لو انقطعت الكهرباء أو الإنترنت؟",
  "Your sensors keep recording on their own. You are told straight away that natour has lost its connection, and every reading is uploaded once it is back.":
    "تواصل حساساتك التسجيل من تلقاء نفسها. ونُبلغك فورًا بأن natour فقد الاتصال، ثم تُرفع كل القراءات بمجرد عودته.",
  "Who gets the alerts?": "من يستلم التنبيهات؟",
  "You decide who gets each alert. If nobody acts on it, it moves up to the next person on your list.":
    "أنت تحدد من يستلم كل تنبيه. وإذا لم يتصرف أحد، ينتقل التنبيه إلى الشخص التالي في قائمتك.",

  // Demo
  "Save your team 15 hours a month.": "وفر على فريقك 15 ساعة شهريًا.",
  "Book a demo now.": "احجز عرضًا توضيحيًا الآن.",

  // The wide home page (/new)
  "How it works": "طريقة العمل",
  Features: "المزايا",
  Pricing: "الأسعار",
  Questions: "الأسئلة",
  Sections: "أقسام الصفحة",
  "See how it works": "تعرّف على طريقة العمل",
  "audited logs ready for inspection": "سجلات مدققة جاهزة للتفتيش",
  "Real-time monitoring": "مراقبة لحظية",
  "Easy installation": "تركيب سهل",
  "24/7 support": "دعم على مدار الساعة",
  "nothing wired into your equipment": "دون أي أسلاك في أجهزتك",
  "from every unit, day and night": "من كل جهاز، ليلًا ونهارًا",
  "included in every package": "مشمول في كل باقة",
  "We put a wireless sensor inside each fridge and freezer. Nothing is wired into your equipment.":
    "نضع حساسًا لاسلكيًا داخل كل ثلاجة وفريزر. ولا نوصل أي أسلاك بأجهزتك.",
  "Fits in any fridge or freezer and checks the temperature every 5 minutes.":
    "يناسب أي ثلاجة أو فريزر، ويقيس درجة الحرارة كل 5 دقائق.",
  "Sends real-time readings from every sensor to your dashboard.":
    "ترسل قراءات كل حساس إلى لوحة المتابعة لحظة بلحظة.",
  "A white natour base station with a short antenna.":
    "محطة أساسية بيضاء من natour بهوائي قصير.",
  "See what’s in the package": "اطّلع على محتويات الباقة",
  "Every fridge and freezer, watched.": "كل ثلاجة وفريزر تحت المراقبة.",
  "Every reading, on file.": "وكل قراءة محفوظة في السجل.",
  "No reply? It moves up your list.": "لم يرد أحد؟ ينتقل التنبيه إلى التالي في قائمتك.",
  "You decide who gets each alert. If nobody acts on it, it goes to the next person.":
    "أنت تحدد من يستلم كل تنبيه. وإذا لم يتصرف أحد، ينتقل إلى الشخص التالي.",
  "Chef on shift": "الشيف المناوب",
  "Kitchen manager": "مدير المطبخ",
  Owner: "المالك",
  "No reply": "لا رد",
  Answered: "تم الرد",
  "Next on your list": "التالي في قائمتك",
  "Not needed": "لا حاجة",
  "Power cut? Still recording.": "انقطعت الكهرباء؟ التسجيل مستمر.",
  "Sensors keep recording on their own. Every reading is uploaded once the connection is back.":
    "تواصل الحساسات التسجيل من تلقاء نفسها. وتُرفع كل القراءات بمجرد عودة الاتصال.",
  Offline: "غير متصل",
  Uploaded: "تم الرفع",
  "All your kitchens, one dashboard.": "كل مطابخك في لوحة متابعة واحدة.",
  "Each kitchen has its own base station and package. You see all of them in one place.":
    "لكل مطبخ محطته الأساسية وباقته الخاصة. وتتابعها جميعًا في مكان واحد.",
  "The Pearl": "اللؤلؤة",
  Lusail: "لوسيل",
  "15 units": "15 جهازًا",
  "12 units": "12 جهازًا",
  "All in range": "الكل ضمن النطاق",
  "The natour kit: round white sensors marked with the natour n, beside a white base station with a short antenna.":
    "أجهزة natour: حساسات بيضاء دائرية عليها حرف n من شعار natour، بجانب محطة أساسية بيضاء بهوائي قصير.",
  "Something we haven’t covered? Ask us.": "لم تجد سؤالك؟ اسألنا.",
  "Always on watch.": "عين لا تنام.",
  Product: "المنتج",
  "Talk to us": "تواصل معنا",

  // Details form
  "Your name": "الاسم",
  "Restaurant name": "اسم المطعم",
  Mobile: "رقم الجوال",
  " number": "",
  "Mobile number": "رقم الجوال",
  Email: "البريد الإلكتروني",
  " (optional)": " (اختياري)",
  "2 to 5": "من 2 إلى 5",
  "6 or more": "6 أو أكثر",
  "Leave us a message": "اترك لنا رسالة",
  "Country code": "رمز الدولة",
  "No country matches": "لا توجد دولة تطابق",
  "Skip to content": "الانتقال إلى المحتوى",
  "Site links": "روابط الموقع",
  "Number of branches": "عدد الفروع",
  "CERT. NO.": "رقم الشهادة:",
  "Search countries…": "ابحث عن دولة…",
  "Search countries": "البحث عن دولة",
  "We couldn’t send your details. Please try again in a moment.":
    "تعذّر إرسال بياناتك. يُرجى المحاولة مرة أخرى بعد قليل.",
  "Sending…": "جارٍ الإرسال…",
  Send: "إرسال",
  "Request my demo": "اطلب العرض التوضيحي",
  "Details received": "وصلتنا بياناتك",
  "We’ll be in touch within 24 hours.": "سنتواصل معك خلال 24 ساعة.",
  Done: "تم",
  "Temperature monitoring for fridges, freezers and cold rooms in commercial kitchens in Doha, Qatar.":
    "مراقبة درجات الحرارة للثلاجات والفريزرات وغرف التبريد في المطابخ التجارية في الدوحة، قطر.",
  "Prefer to talk?": "هل تفضّل التحدث معنا؟",
  Close: "إغلاق",
  "Enter your name.": "أدخل اسمك.",
  "Enter your restaurant name.": "أدخل اسم المطعم.",
  "Enter a mobile number we can call or WhatsApp.":
    "أدخل رقم جوال يمكننا الاتصال به أو مراسلته على واتساب.",
  "Enter an email address, like name@business.com.":
    `أدخل بريدًا إلكترونيًا صحيحًا، مثل ${ltr("name@business.com")}.`,

  // Profile pages (/team/…): the page a signature links to, and its automatic answers
  "Sales and marketing": "المبيعات والتسويق",
  "Client accounts": "حسابات العملاء",
  Platform: "المنصة",
  "Installation and support": "التركيب والدعم",
  Call: "اتصل",
  Ask: "اسأل",
  "What would you like to know?": "ماذا تود أن تعرف؟",
  "Ask anything about natour": "اسأل ما تريد عن natour",
  "One moment…": "لحظة من فضلك…",
  "That didn’t go through. Ask us on WhatsApp instead.": "تعذّر إرسال سؤالك. اسألنا على واتساب.",
  "I don’t have a confirmed answer to that. Ask us on WhatsApp and a person will reply.":
    "ليست لدينا إجابة مؤكدة عن هذا السؤال هنا. اسألنا على واتساب وسيرد عليك أحد أفراد الفريق.",
  "Send this question": "أرسل هذا السؤال",
  "Automatic answers, from facts natour has confirmed. The team sees the questions but not who asked, so please leave out personal details.":
    "الإجابات آلية ومبنية على معلومات أكدها natour. يرى الفريق الأسئلة دون أن يعرف من طرحها، لذا نرجو عدم كتابة بيانات شخصية.",
  "What does natour do?": "ما هو natour؟",
  "How much does it cost?": "كم السعر؟",
  "How are we alerted?": "كيف تصلنا التنبيهات؟",
  "No. natour watches cold units only: fridges, freezers and cold rooms.":
    "لا. يراقب natour وحدات التبريد فقط: الثلاجات والفريزرات وغرف التبريد.",
  "Yes. You can add sensors and base stations to the package at an extra charge. Tell us how many units you have and we will give you a price.":
    "نعم. يمكنك إضافة حساسات ومحطات أساسية إلى الباقة مقابل رسوم إضافية. أخبرنا بعدد وحدات التبريد لديك وسنعطيك السعر.",
  "There is no commitment and no setup fee. You pay by the month.": "بلا التزام وبلا رسوم تركيب. الدفع شهري.",
  "The moment a unit goes out of range, by WhatsApp, SMS or phone call. You decide who gets each alert. If nobody acts on it, it moves up to the next person on your list.":
    "لحظة خروج أي وحدة عن نطاقها، عبر واتساب أو رسالة نصية أو مكالمة هاتفية. أنت تحدد من يستلم كل تنبيه. وإذا لم يتعامل معه أحد، ينتقل إلى الشخص التالي في قائمتك.",
  "Each kitchen gets one base station. It connects to your Wi-Fi and sends the sensor readings to your dashboard.":
    "لكل مطبخ محطة أساسية واحدة. تتصل بشبكة الواي فاي لديك وترسل قراءات الحساسات إلى لوحة المتابعة.",
  "You see every unit on one live dashboard. It syncs every 5 minutes and can email you reports on a schedule.":
    "ترى كل الوحدات في لوحة متابعة مباشرة واحدة. تتحدّث كل 5 دقائق، ويمكنها إرسال تقارير مجدولة إلى بريدك الإلكتروني.",
  "QAR 399 a month per kitchen. That includes 1 base station, 15 wireless sensors, same-day installation and 24/7 customer support, with no setup fee.":
    "399 ر.ق شهريًا لكل مطبخ. يشمل ذلك محطة أساسية واحدة و15 حساسًا لاسلكيًا والتركيب في اليوم نفسه ودعم العملاء على مدار الساعة، بلا رسوم تركيب.",
  "We install everything in one visit, the same day. The sensors are wireless and sit inside each unit, and nothing is wired into your fridges or freezers.":
    "نركّب كل شيء في زيارة واحدة وفي اليوم نفسه. الحساسات لاسلكية وتوضع داخل كل وحدة، ولا نوصل أي شيء بأسلاك الثلاجات أو الفريزرات.",
  "Support is included 24/7, in Arabic and English, from a local team in Doha.":
    "الدعم مشمول على مدار الساعة، بالعربية والإنجليزية، من فريق محلي في الدوحة.",
  "You can book a demo on our home page, or message us on WhatsApp and we will arrange a time.":
    "يمكنك حجز عرض توضيحي من صفحتنا الرئيسية، أو مراسلتنا على واتساب لنحدد موعدًا.",
  "natour puts a wireless sensor in every fridge, freezer and cold room in your kitchen and checks the temperature every 5 minutes. If a unit goes out of range, you are told straight away.":
    "يضع natour حساسًا لاسلكيًا في كل ثلاجة وفريزر وغرفة تبريد في مطبخك، ويقيس درجة الحرارة كل 5 دقائق. وإذا خرجت أي وحدة عن نطاقها، نبلغك على الفور.",
};

/** A line of copy in the given language. */
export const tr = (locale: Locale, text: string) =>
  locale === "ar" ? (AR[text] ?? text) : text;

/** The same, with the language fixed: `const t = translator(locale)`, then `t("Book a demo")`. */
export const translator = (locale: Locale) => (text: string) =>
  tr(locale, text);

/** A page's address in the given language: Arabic pages live under /ar. */
export const localePath = (locale: Locale, path: string) =>
  locale === "ar" ? `/ar${path === "/" ? "" : path}` : path;

/** The locale tag for dates: Arabic month and day names, Western digits. */
export const dateLocale = (locale: Locale) =>
  locale === "ar" ? "ar-QA-u-nu-latn" : "en-GB";
