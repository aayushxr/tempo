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
  "Book a demo": "احجز عرضاً تجريبياً",
  Language: "اللغة",
  "natour, back to top": "natour، العودة إلى الأعلى",
  "Privacy policy": "سياسة الخصوصية",
  "Temperature rules": "قواعد درجات الحرارة",
  WhatsApp: "واتساب",
  "Message us on WhatsApp": "راسلنا على واتساب",
  "Scroll to the next section": "انتقل إلى القسم التالي",

  // Hero
  "Watching every fridge, freezer and hot-hold in your kitchen, at 3am.":
    "نراقب كل ثلاجة وفريزر وحافظة تسخين في مطبخك، الساعة 3 فجراً.",
  "Watching your": "نراقب",
  ",": "،",
  "at 3am.": "الساعة 3 فجراً.",
  "walk-in chiller": "غرفة التبريد",
  "hot-hold": "حافظة التسخين",
  "main fridge": "الثلاجة الرئيسية",
  freezer: "الفريزر",
  "prep fridge": "ثلاجة التحضير",

  // The kitchen
  "Most kitchens still log temperatures by hand.":
    "معظم المطابخ ما زالت تسجّل درجات الحرارة يدوياً.",
  "does it for you.": "يسجّلها عنك.",
  "Wireless sensor": "حسّاس لاسلكي",
  "Fits in any fridge, freezer or hot-hold":
    "يناسب أي ثلاجة أو فريزر أو حافظة تسخين",
  "and checks the temperature every 5 minutes": "ويقيس الحرارة كل 5 دقائق",
  "A small round white natour sensor.": "حسّاس natour صغير، أبيض ومستدير.",
  "Hover over a sensor to test an alert": "مرّر المؤشر على حسّاس لتجربة التنبيه",
  "Tap a sensor to test an alert": "اضغط على حسّاس لتجربة التنبيه",
  "WhatsApp alert sent": "أُرسل تنبيه واتساب",
  "SMS alert sent": "أُرسل تنبيه نصّي",
  "Temperature restored": "عادت الحرارة إلى طبيعتها",
  "too warm": "أدفأ من اللازم",
  "too cold": "أبرد من اللازم",
  "Walk-in chiller": "غرفة التبريد",
  "Cold room": "المخزن المبرّد",
  "Main fridge": "الثلاجة الرئيسية",
  Freezer: "الفريزر",
  "Prep fridge": "ثلاجة التحضير",
  "Hot-hold": "حافظة التسخين",
  "Upright fridge": "الثلاجة العمودية",
  "A commercial kitchen with a wireless natour sensor in every unit.":
    "مطبخ تجاري فيه حسّاس natour لاسلكي داخل كل جهاز.",

  // Alerts
  "Real-time alerts": "تنبيهات فورية",
  "Fridge door left open?": "باب الثلاجة مفتوح؟",
  "Instant SMS.": "رسالة نصية فورية.",
  "No reply?": "لا رد؟",
  "natour calls you.": "natour يتصل بك.",
  "Alerts are sent by": "تُرسل التنبيهات عبر",
  SMS: "رسالة نصية",
  "Phone call": "اتصال هاتفي",
  "Business account": "حساب تجاري",
  "A phone showing a WhatsApp chat with natour. Example messages:":
    "هاتف يعرض محادثة واتساب مع natour. أمثلة على الرسائل:",
  "Main fridge is climbing": "حرارة الثلاجة الرئيسية ترتفع",
  "3.8°C and rising. Its limit is 4°C.": `الحرارة ${ltr("3.8°C")} وترتفع. الحد ${ltr("4°C")}.`,
  "Alert: Main fridge": "تنبيه: الثلاجة الرئيسية",
  "5.2°C, above its 4°C limit. Check the door is closed.": `الحرارة ${ltr("5.2°C")}، أعلى من الحد ${ltr("4°C")}. تأكد من إغلاق الباب.`,
  "Escalated to the manager": "تم تصعيد التنبيه إلى المدير",
  "Main fridge is still at 5.4°C.": `الثلاجة الرئيسية ما زالت عند ${ltr("5.4°C")}.`,
  "Hot-hold is dropping": "حرارة حافظة التسخين تنخفض",
  "65°C and falling. It should stay above 64°C.": `الحرارة ${ltr("65°C")} وتنخفض. يجب أن تبقى أعلى من ${ltr("64°C")}.`,
  "Alert: Hot-hold": "تنبيه: حافظة التسخين",
  "60°C, below its 64°C limit.": `الحرارة ${ltr("60°C")}، أقل من الحد ${ltr("64°C")}.`,
  "Freezer is climbing": "حرارة الفريزر ترتفع",
  "−18.5°C and rising. Its limit is −18°C.": `الحرارة ${ltr("−18.5°C")} وترتفع. الحد ${ltr("−18°C")}.`,

  // Dashboard
  "Live dashboard": "لوحة متابعة مباشرة",
  "All your appliances,": "كل أجهزتك،",
  "on one dashboard.": "في لوحة واحدة.",
  "Syncs every 5 minutes": "تحديث كل 5 دقائق",
  "Scheduled reports to your inbox": "تقارير دورية إلى بريدك",
  "What the dashboard does": "ما تقدمه لوحة المتابعة",
  "The natour dashboard for one branch, showing one example day of readings for three units, with a button to download the day’s report.":
    "لوحة متابعة natour لفرع واحد، تعرض قراءات يوم كامل لثلاثة أجهزة، مع زر لتنزيل تقرير اليوم.",
  Live: "مباشر",
  Reports: "التقارير",
  Certificates: "الشهادات",
  Branches: "الفروع",
  Today: "اليوم",
  "West Bay": "الخليج الغربي",
  Report: "تقرير",
  "4°C limit": `الحد ${ltr("4°C")}`,
  "−18°C limit": `الحد ${ltr("−18°C")}`,

  // Inspection log
  Certified: "سجل تفتيش",
  "inspection log": "معتمد",
  "Every reading,": "كل قراءة،",
  "certified by natour.": "معتمدة من natour.",
  "MOPH-compliant": "متوافق مع وزارة الصحة العامة",
  "MOPH compliant": "متوافق مع وزارة الصحة العامة",
  "Signed · 7 pages · 154 KB": `موقّع · 7 صفحات · ${ltr("154 KB")}`,
  "Download a sample inspection log (PDF)": "نزّل نموذج سجل التفتيش (PDF)",
  "Certificate of": "شهادة",
  "Temperature Compliance": "الالتزام بدرجات الحرارة",
  "This certifies that every unit below was held within its limit":
    "تشهد هذه الوثيقة بأن كل جهاز أدناه بقي ضمن الحد المسموح",
  "1 to 31 December 2026": "1 إلى 31 ديسمبر 2026",
  "Food safety officer, natour": "مسؤول سلامة الغذاء، natour",
  "2 Jan 2027": ltr("2 Jan 2027"),
  "Date issued": "تاريخ الإصدار",
  "An example certificate of temperature compliance for December 2026: walk-in chiller, main fridge, freezer and hot-hold each held within its limit, signed and stamped verified by natour, and downloadable as a signed PDF.":
    "نموذج شهادة التزام بدرجات الحرارة لشهر ديسمبر 2026: غرفة التبريد والثلاجة الرئيسية والفريزر وحافظة التسخين، كل منها ضمن الحد المسموح، موقّعة ومختومة من natour، ويمكن تنزيلها كملف PDF موقّع.",
  Time: "الوقت",
  "Walk-in °C": "غرفة التبريد",
  "Main fridge °C": "الثلاجة الرئيسية",
  "Freezer °C": "الفريزر",
  "Hot-hold °C": "حافظة التسخين",

  // Package
  "Our package": "باقتنا",
  "QAR 399": "399 ر.ق",
  "/month": "شهرياً",
  "Zero commitment. Zero setup fees.": "بلا التزام. بلا رسوم تركيب.",
  "1 base station + 15 wireless sensors": "محطة رئيسية + 15 حسّاساً لاسلكياً",
  "Free installation": "تركيب مجاني",
  "24/7 customer support": "دعم العملاء على مدار الساعة",
  "Additional sensors are QAR 25 per month each":
    "الحسّاس الإضافي بـ 25 ر.ق شهرياً",
  "Wireless sensors": "حسّاسات لاسلكية",
  "Base station": "المحطة الرئيسية",
  "The natour kit on a steel prep table in a commercial kitchen: round white sensors marked with the natour n, beside a white base station with a short antenna.":
    "عدّة natour على طاولة تحضير فولاذية في مطبخ تجاري: حسّاسات بيضاء مستديرة عليها حرف n من natour، بجانب محطة رئيسية بيضاء بهوائي قصير.",

  // Questions
  "Commonly asked questions": "الأسئلة الشائعة",
  "Is natour recognised by MOPH?": "هل natour معتمد لدى وزارة الصحة العامة؟",
  "Yes. MOPH recognises natour as a valid temperature record. Each month natour signs off your inspection log, ready to show an inspector.":
    "نعم. تعتمد وزارة الصحة العامة سجلات natour كسجل صحيح لدرجات الحرارة. كل شهر يوقّع natour سجل التفتيش الخاص بك، ليكون جاهزاً لعرضه على المفتش.",
  "Do we need to change our equipment?": "هل نحتاج إلى تغيير أجهزتنا؟",
  "No. The sensors are wireless and sit inside each unit. We install everything in one visit, and nothing is wired into your fridges or freezers.":
    "لا. الحسّاسات لاسلكية وتوضع داخل كل جهاز. نحن نركّب كل شيء في زيارة واحدة، ولا يُوصَّل أي سلك بثلاجاتك أو فريزراتك.",
  "What if I have more than one kitchen?": "ماذا لو كان لديّ أكثر من مطبخ؟",
  "Each kitchen needs its own base station, so each one is its own package at QAR 399 per month. All your kitchens show on one dashboard.":
    "كل مطبخ يحتاج إلى محطة رئيسية خاصة به، فلكل مطبخ باقته بسعر 399 ر.ق شهرياً. وتظهر كل مطابخك في لوحة متابعة واحدة.",
  "How long do the sensor batteries last?": "كم تدوم بطاريات الحسّاسات؟",
  "Over a year. When one runs low, we replace it free of charge.":
    "أكثر من سنة. وعندما تضعف إحداها، نستبدلها مجاناً.",
  "What if the power or internet goes out?":
    "ماذا لو انقطعت الكهرباء أو الإنترنت؟",
  "Your sensors keep recording on their own. You are told straight away that natour has lost its connection, and every reading is uploaded once it is back.":
    "تستمر الحسّاسات في التسجيل تلقائياً. يصلك تنبيه فوراً بأن natour فقد الاتصال، وتُرفع كل القراءات عند عودته.",
  "Who gets the alerts?": "من يستلم التنبيهات؟",
  "You decide who gets each alert. If nobody acts on it, it moves up to the next person on your list.":
    "أنت تحدد من يستلم كل تنبيه. وإذا لم يتصرف أحد، ينتقل التنبيه إلى الشخص التالي في قائمتك.",

  // Demo
  "Save your team 15 hours a month.": "وفّر على فريقك 15 ساعة شهرياً.",
  "Book a demo now.": "احجز عرضاً تجريبياً الآن.",

  // The wide home page (/new)
  "How it works": "طريقة العمل",
  Features: "المزايا",
  Pricing: "الأسعار",
  Questions: "الأسئلة",
  Sections: "أقسام الصفحة",
  "Wireless sensors in every fridge, freezer and hot-hold. An alert the minute one goes out of range, and a signed temperature log ready for MOPH.":
    "حسّاسات لاسلكية في كل ثلاجة وفريزر وحافظة تسخين. تنبيه فور خروج أي جهاز عن الحد، وسجل درجات حرارة موقّع جاهز لوزارة الصحة العامة.",
  "See how it works": "شاهد طريقة العمل",
  "Recognised by MOPH": "معتمد لدى وزارة الصحة العامة",
  "audited logs ready for inspection": "سجلات مدققة جاهزة للتفتيش",
  "Real-time monitoring": "مراقبة لحظية",
  "Easy installation": "تركيب سهل",
  "24/7 support": "دعم على مدار الساعة",
  "nothing wired into your equipment": "بلا أي أسلاك في أجهزتك",
  "from every unit, day and night": "من كل جهاز، ليلاً ونهاراً",
  "included in every package": "ضمن كل باقة",
  "We put a wireless sensor inside each fridge, freezer and hot-hold. Nothing is wired into your equipment.":
    "نضع حسّاساً لاسلكياً داخل كل ثلاجة وفريزر وحافظة تسخين. لا يُوصَّل أي سلك بأجهزتك.",
  "Fits in any fridge, freezer or hot-hold and checks the temperature every 5 minutes.":
    "يناسب أي ثلاجة أو فريزر أو حافظة تسخين، ويقيس الحرارة كل 5 دقائق.",
  "One per kitchen. It sends every reading to your dashboard.":
    "واحدة لكل مطبخ. ترسل كل قراءة إلى لوحة المتابعة.",
  "A white natour base station with a short antenna.":
    "محطة natour رئيسية بيضاء بهوائي قصير.",
  "See what’s in the package": "اطّلع على محتويات الباقة",
  "Know the minute a unit drifts.": "اعرف لحظة اقتراب أي جهاز من الحد.",
  "Have the record ready when MOPH asks.":
    "وليكن السجل جاهزاً حين تطلبه وزارة الصحة العامة.",
  "No reply? It moves up your list.": "لا رد؟ ينتقل التنبيه إلى التالي في قائمتك.",
  "You decide who gets each alert. If nobody acts on it, it goes to the next person.":
    "أنت تحدد من يستلم كل تنبيه. وإذا لم يتصرف أحد، ينتقل إلى الشخص التالي.",
  "Chef on shift": "الشيف المناوب",
  "Kitchen manager": "مدير المطبخ",
  Owner: "المالك",
  "No reply": "لا رد",
  Answered: "تم الرد",
  "Next on your list": "التالي في قائمتك",
  "Not needed": "لم يلزم",
  "Power cut? Still recording.": "انقطعت الكهرباء؟ التسجيل مستمر.",
  "Sensors keep recording on their own. Every reading is uploaded once the connection is back.":
    "تستمر الحسّاسات في التسجيل تلقائياً. وتُرفع كل القراءات عند عودة الاتصال.",
  Offline: "بلا اتصال",
  Uploaded: "تم الرفع",
  "All your kitchens, one dashboard.": "كل مطابخك في لوحة واحدة.",
  "Each kitchen has its own base station and package. You see all of them in one place.":
    "لكل مطبخ محطته الرئيسية وباقته. وتراها كلها في مكان واحد.",
  "The Pearl": "اللؤلؤة",
  Lusail: "لوسيل",
  "15 units": "15 جهازاً",
  "12 units": "12 جهازاً",
  "All in range": "الكل ضمن الحد",
  "The natour kit: round white sensors marked with the natour n, beside a white base station with a short antenna.":
    "عدّة natour: حسّاسات بيضاء مستديرة عليها حرف n من natour، بجانب محطة رئيسية بيضاء بهوائي قصير.",
  "Something we haven’t covered? Ask us.": "لم تجد سؤالك؟ اسألنا.",
  "Always on watch.": "دايمًا على الحراسة.",
  Product: "المنتج",
  Reference: "مراجع",
  "Talk to us": "تواصل معنا",

  // Details form
  "Your name": "اسمك",
  "Restaurant name": "اسم المطعم",
  Mobile: "رقم الجوال",
  " number": "",
  "Mobile number": "رقم الجوال",
  Email: "البريد الإلكتروني",
  " (optional)": " (اختياري)",
  "2 to 5": "2 إلى 5",
  "6 or more": "6 أو أكثر",
  "Leave us a message": "اترك لنا رسالة",
  "Country code": "رمز الدولة",
  "Search countries…": "ابحث عن دولة…",
  "Search countries": "ابحث عن دولة",
  "We couldn’t send your details. Please try again in a moment.":
    "تعذّر إرسال بياناتك. حاول مرة أخرى بعد قليل.",
  "Sending…": "جارٍ الإرسال…",
  Send: "إرسال",
  "Request my demo": "اطلب العرض التجريبي",
  "Details received": "تم استلام بياناتك",
  "We’ll be in touch within 24 hours.": "سنتواصل معك خلال 24 ساعة.",
  Done: "تم",
  "We’ll call you within 24 hours.": "سنتصل بك خلال 24 ساعة.",
  "Prefer to talk?": "تفضّل الحديث معنا؟",
  Close: "إغلاق",
  "Enter your name.": "أدخل اسمك.",
  "Enter your restaurant name.": "أدخل اسم المطعم.",
  "Enter a mobile number we can call or WhatsApp.":
    "أدخل رقم جوال يمكننا الاتصال به أو مراسلته على واتساب.",
  "Enter an email address, like name@business.com.":
    "أدخل بريداً إلكترونياً، مثل name@business.com.",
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
