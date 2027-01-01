export type Locale = "ar" | "en";

/**
 * All the words of the site, following the academy's website brief of December 2026.
 * Write "EA FC" as "EA\u00a0FC", so it never splits over two lines.
 */
const ar = {
  locale: "ar" as Locale,
  dir: "rtl" as "rtl" | "ltr",
  /** What the addresses of the smaller pages begin with, and the address of the home page. */
  base: "",
  home: "/",
  meta: {
    title: "أكاديمية ام سفن | أكاديمية إماراتية لتدريب لاعبي EA FC",
    description: "نساعد لاعبي EA FC على فهم أخطائهم وتطوير مهاراتهم مع مدرّب والاستعداد للمنافسات. انضم لقائمة الانتظار.",
  },
  brand: "أكاديمية ام سفن",
  brandWord: "أكاديمية",
  skip: "انتقل إلى المحتوى",
  /** The other language, in the pill with the flag. */
  other: { base: "/en", home: "/en", label: "English", short: "EN", lang: "en" as Locale },
  join: "انضم لقائمة الانتظار",
  back: "العودة إلى الأكاديمية",

  /** The links at the top. The ids belong to the sections in Landing.tsx, in the same order. Keep the labels short: they share one row. */
  nav: {
    label: "أقسام الصفحة",
    join: "قائمة الانتظار",
    items: [
      { id: "home", label: "الرئيسية" },
      { id: "about", label: "من نحن" },
      { id: "vision", label: "رؤيتنا ورسالتنا" },
      { id: "audience", label: "لمن الأكاديمية؟" },
      { id: "journey", label: "رحلة اللاعب" },
      { id: "programs", label: "البرامج" },
      { id: "coaches", label: "المدرّبون" },
      { id: "partners", label: "الشراكات" },
      { id: "news", label: "الأخبار" },
      { id: "faq", label: "الأسئلة والتواصل" },
    ],
  },

  hero: {
    kicker: "الجيل القادم من الرياضات الإلكترونية في الإمارات",
    /** Two lines. `accent` ends the second one, in red. */
    title: { first: "من لاعب موهوب", second: "إلى بطل يمثل", accent: "وطنه." },
    motto: "طوّر مستواك. افهم لعبك. اصنع مستقبلك.",
    lead: "نكتشف المواهب، ونطوّر مهارات لاعبي EA\u00a0FC من خلال تدريب احترافي فردي، وتحليل الأداء، وخطط تطوير تناسب كل لاعب.",
    discover: "اكتشف الأكاديمية",
    video: "مشاهدة الفيديو",
    videoEmpty: "سيظهر فيديو الأكاديمية هنا عند توفّره.",
    close: "إغلاق",
    /** In the order of the slides in Banner.tsx. */
    photos: [
      "لاعب من الخلف يرتدي سماعة وقميصاً أسود، ويلعب لعبة كرة قدم على الشاشة في قاعة بطولات فيها علم الإمارات.",
      "يدان تلعبان بيد تحكم بيضاء أمام خلفية حمراء.",
      "فريق بقمصان سوداء يشجّع لاعبه وهو يلعب، ثم يحتفلون بالفوز معاً.",
    ],
    controls: "مشاهد البانر",
    slide: "المشهد",
    pause: "إيقاف الحركة",
    play: "تشغيل الحركة",
    /** In the order of the icons in Landing.tsx: target, chart, trophy. */
    pillars: ["تدريب فردي", "تحليل الأداء", "إعداد تنافسي"],
    partner: "مساحة لشريك رسمي",
  },

  about: {
    title: "من نحن",
    lead: "أكاديمية إماراتية تبدأ بتدريب لاعبي EA\u00a0FC. نساعد اللاعب على فهم أخطائه، وتطوير مهاراته مع مدرّب، والاستعداد للمنافسات.",
    parts: [
      { title: "التدريب", body: "يعرف اللاعب أين يخطئ ولماذا، ويتمرّن مع مدرّبه على تصحيح ذلك." },
      { title: "المنافسة", body: "يختبر ما تعلّمه في مباريات فيها ضغط حقيقي، ويستعد للبطولات." },
    ],
    pending: "قصة التأسيس والتعريف بالفريق: بانتظار النص من الأكاديمية.",
    photoAlt: "شخص واقف بجانب لاعب يرتدي سماعة، وكلاهما ينظر إلى الشاشة.",
  },

  vision: {
    title: "رؤيتنا ورسالتنا",
    items: [
      { title: "رؤيتنا", body: "مواهب إماراتية قادرة على تمثيل الإمارات في البطولات." },
      { title: "رسالتنا", body: "تحويل وقت اللعب إلى تدريب له أهداف قابلة للقياس." },
    ],
  },

  audience: {
    title: "لمن الأكاديمية؟",
    lead: "اختر ما يناسبك.",
    groups: [
      {
        id: "players",
        name: "اللاعبون",
        title: "تلعب كثيراً ومستواك لا يتقدّم؟",
        body: "نبدأ بتقييم مستواك، ثم نضع خطة تعالج أخطاءك واحداً تلو الآخر.",
        points: ["تدريب مع مدرّب", "أهداف تقيس بها تقدّمك", "استعداد للمنافسات"],
        action: { label: "شاهد البرامج", href: "#programs" },
      },
      {
        id: "parents",
        name: "الأهالي",
        title: "شاهد طفلك يتطوّر.",
        body: "ممارسة الرياضات الإلكترونية مثل ممارسة أي رياضة أخرى: التزام وانضباط وتطوير للمستوى.",
        points: ["تقييم أولي يوضّح نقطة البداية", "قياس للتطوّر مقارنةً بنقطة البداية", "لا نسجّل من هم دون 18 عاماً إلا بموافقة ولي الأمر"],
        action: { label: "شاهد رحلة اللاعب", href: "#journey" },
      },
      {
        id: "education",
        name: "الجامعات والمدارس",
        title: "مواهب طلابك في المنافسة.",
        body: "نرحّب بالتعاون مع الجامعات والمدارس في اكتشاف الطلاب الموهوبين، وتحويل اهتمامهم باللعبة إلى تدريب منظّم.",
        points: ["أنشطة تدريبية للطلاب", "إعداد فريق الجامعة أو المدرسة للبطولات", "أهداف واضحة لكل طالب", "موافقة ولي الأمر لمن هم دون 18 عاماً"],
        action: { label: "اطلب تعاوناً", href: "#partners" },
      },
      {
        id: "clubs",
        name: "الأندية",
        title: "فريق إلكتروني يحمل اسم ناديك.",
        body: "نرحّب بالتعاون مع الأندية في اختيار لاعبي EA\u00a0FC وإعدادهم للمنافسة.",
        points: ["تقييم اللاعبين", "خطط تدريب للفريق", "تقييم الجاهزية للمنافسة"],
        action: { label: "اطلب تعاوناً", href: "#partners" },
      },
    ],
  },

  journey: {
    title: "رحلة اللاعب",
    lead: "خمس خطوات، من أول تقييم حتى الجاهزية للمنافسة.",
    steps: [
      { title: "تقييم أولي", body: "نتعرّف على مستوى اللاعب وأخطائه المتكررة." },
      { title: "خطة تدريب", body: "نحدّد أهدافاً واضحة ونرتّبها حسب أهميتها." },
      { title: "تطبيق عملي", body: "يتمرّن اللاعب مع المدرّب ويطبّق ما تعلّمه في المباريات." },
      { title: "قياس التطوّر", body: "نقارن الأداء بنقطة البداية ونعدّل الخطة." },
      { title: "تقييم الجاهزية", body: "نحدّد مع اللاعب إن كان مستعداً للمنافسة." },
    ],
  },

  programs: {
    title: "البرامج",
    lead: "برنامجان فقط. التسجيل المسبق مفتوح الآن، والحجز يُفتح لاحقاً.",
    items: [
      {
        id: "single" as "single" | "monthly",
        name: "التدريب الفردي",
        for: "لمن يريد العمل على نقاط محددة في لعبه.",
        points: ["لاعب واحد مع مدرّب واحد", "تركيز على أخطاء اللاعب نفسه", "حجز كل حصة على حدة"],
      },
      {
        id: "monthly" as "single" | "monthly",
        name: "الاشتراك الشهري",
        for: "لمن يريد تقدّماً منتظماً.",
        points: ["حصص منتظمة خلال الشهر", "قياس للتطوّر ومراجعة للخطة", "تجديد شهري"],
      },
    ],
    price: "السعر",
    sessions: "عدد الحصص",
    minutes: "مدة الحصة",
    currency: "{n} درهم",
    minutesUnit: "{n} دقيقة",
    later: "الإعلان قبل فتح الحجز",
    preview: "معاينة المرحلة الثانية: الحجز والدفع",
  },

  coaches: {
    title: "المدرّبون",
    lead: "سنعرّفك هنا على كل مدرّب: تخصصه وخبرته وإنجازاته الموثّقة.",
    leadReady: "تعرّف على من سيدرّبك.",
    name: "اسم المدرّب",
    speciality: "التخصص",
    experience: "الخبرة",
    achievements: "الإنجازات الموثّقة",
    pending: "بانتظار البيانات",
  },

  partners: {
    title: "الشراكات",
    lead: "نرحّب بالتعاون مع الجهات التعليمية والأندية في اكتشاف المواهب وتدريبها. أخبرنا عن جهتك ونتواصل معك.",
    pending: "تفاصيل برامج التعاون مع الجامعات والمدارس والأندية: بانتظار اعتمادها من الأكاديمية.",
    formTitle: "اطلب تعاوناً",
    organisation: "اسم الجهة",
    type: "نوع الجهة",
    types: ["جامعة", "مدرسة", "نادٍ", "جهة أخرى"],
    message: "فكرة التعاون",
    submit: "أرسل الطلب",
    done: { title: "وصلنا طلبك.", body: "شكراً {name}. سنتواصل معك على {contact}." },
  },

  news: {
    title: "الأخبار والفعاليات",
    lead: "ننشر هنا الأخبار والبطولات المؤكدة فقط.",
    kinds: { news: "خبر", event: "بطولة" },
    more: "التفاصيل",
    signUp: "التفاصيل والتسجيل",
    pending: {
      news: "مكان لأول خبر من الأكاديمية",
      event: "مكان لأول بطولة مؤكدة، ويظهر رابط التسجيل عند فتحه",
    },
  },

  faq: {
    title: "الأسئلة والتواصل",
    items: [
      { q: "هل الانضمام لقائمة الانتظار يحجز لي مقعداً؟", a: "لا. هو تسجيل مسبق فقط، ونتواصل معك عند فتح الحجز." },
      { q: "كم الأسعار؟", a: "سنعلن السعر بالدرهم وعدد الحصص ومدتها والمواعيد المتاحة قبل فتح الحجز." },
      { q: "كيف تتابعون تقدّم اللاعب؟", a: "نبدأ بتقييم أولي، ثم نقيس التطوّر مقارنةً به ونعدّل الخطة." },
      { q: "هل يمكن لمن هم دون 18 عاماً التسجيل؟", a: "نعم، بموافقة ولي الأمر. نطلبها في نموذج التسجيل." },
      { q: "على أي لعبة تدرّبون؟", a: "نبدأ بلعبة كرة القدم الإلكترونية EA\u00a0FC." },
    ],
    contact: "لديك سؤال آخر؟",
    whatsapp: "راسلنا على واتساب",
    whatsappMessage: "مرحباً أكاديمية ام سفن، لدي سؤال.",
    email: "البريد الإلكتروني",
    instagram: "إنستغرام",
    privacy: "سياسة الخصوصية",
    refund: "سياسة الاسترداد",
  },

  /** Shared by all the forms. */
  form: {
    name: "الاسم",
    contact: "رقم الهاتف أو البريد الإلكتروني",
    contactError: "اكتب رقم هاتف أو بريداً إلكترونياً صحيحاً لنتمكن من الرد عليك.",
    required: "هذا الحقل مطلوب.",
    pick: "اختر",
    pickError: "اختر واحداً من الخيارات.",
    optional: "اختياري",
    sending: "جارٍ الإرسال…",
    failed: "لم يصل طلبك. حاول مرة أخرى أو راسلنا على واتساب.",
    preview: "نسخة للمعاينة: بياناتك لا تُرسل ولا تُحفظ.",
  },

  waitlist: {
    title: "انضم لقائمة الانتظار",
    lead: "اختر البرنامج واترك وسيلة تواصل، ونخبرك عند فتح الحجز.",
    program: "البرنامج",
    /** Not just "name": a parent often fills this in. */
    name: "اسم اللاعب",
    level: "المستوى",
    levels: ["مبتدئ", "متوسط", "متقدّم"],
    minor: "هل عمر اللاعب أقل من 18 عاماً؟",
    yes: "نعم",
    no: "لا",
    age: "عمر اللاعب",
    ages: ["أقل من 10 سنوات", "من 10 إلى 13 سنة", "من 14 إلى 17 سنة"],
    guardian: "اسم ولي الأمر",
    guardianContact: "رقم هاتف ولي الأمر أو بريده الإلكتروني",
    consent: "أنا ولي أمر اللاعب، وأوافق على تسجيله وعلى تواصل الأكاديمية معي.",
    consentError: "نحتاج إلى موافقة ولي الأمر لتسجيل من هم دون 18 عاماً.",
    submit: "انضم للقائمة",
    note: "التسجيل المسبق لا يحجز مقعداً.",
    done: {
      title: "أنت على القائمة.",
      body: "سنتواصل معك على {contact} عند فتح الحجز.",
      message: "رسالة التأكيد التي تصل تلقائياً",
      confirmation: "مرحباً {name}، سجّلنا اهتمامك ببرنامج «{program}». هذا تسجيل مسبق ولا يحجز مقعداً. سنرسل لك الأسعار والمواعيد عند فتح الحجز.",
    },
  },

  booking: {
    title: "الحجز والدفع",
    notice: "معاينة للمرحلة الثانية. المواعيد أمثلة، والأسعار لم تُعتمد بعد، ولا يوجد دفع حقيقي.",
    steps: ["البرنامج", "الموعد", "المراجعة والدفع"],
    program: "اختر البرنامج",
    slot: { single: "اختر موعد الحصة", monthly: "اختر موعد الحصة الأولى" },
    /** Examples only. */
    slots: ["السبت، 4:00 مساءً", "السبت، 6:00 مساءً", "الأحد، 5:00 مساءً", "الثلاثاء، 5:00 مساءً", "الأربعاء، 7:00 مساءً", "الخميس، 6:00 مساءً"],
    next: "التالي",
    previous: "السابق",
    review: "راجع طلبك",
    slotRow: "الموعد",
    total: "الإجمالي",
    noPrice: "000 درهم",
    later: "بعد اعتماد الباقات",
    terms: { single: "شروط الإلغاء", monthly: "شروط الإلغاء والتجديد" },
    termsBody: "تظهر هنا كاملةً بعد اعتمادها، قبل أن يدفع العميل.",
    agree: "قرأت الشروط وأوافق عليها.",
    agreeError: "وافق على الشروط لتتمكن من الدفع.",
    pay: "جرّب دفعاً ناجحاً",
    payFail: "جرّب دفعاً لم ينجح",
    failed: { title: "لم ينجح الدفع.", body: "لم يُخصم أي مبلغ. طلبك محفوظ بالرقم {id}، ويمكنك المحاولة مجدداً دون تكراره.", retry: "حاول مجدداً" },
    done: {
      title: "تم الحجز.",
      number: "رقم الحجز",
      attend: "طريقة الحضور",
      attendBody: "تُضاف بعد أن تحدّدها الأكاديمية",
      again: "ابدأ المعاينة من جديد",
    },
  },

  policies: {
    title: "الخصوصية والاسترداد",
    draft: "مسودة. يراجعها محامٍ وتعتمدها الأكاديمية قبل إطلاق الموقع.",
    sections: [
      {
        id: "privacy",
        title: "سياسة الخصوصية",
        body: [
          "نطلب في قائمة الانتظار اسم اللاعب ووسيلة التواصل والبرنامج. ونسأل عن المستوى اختيارياً، وعن الفئة العمرية واسم ولي الأمر إذا كان اللاعب دون 18 عاماً.",
          "ونطلب في نموذج التعاون اسم الجهة ونوعها واسمك ووسيلة التواصل، وفكرة التعاون إن أردت كتابتها.",
          "نستخدم هذه البيانات للتواصل معك بشأن طلبك.",
          "لا نسجّل من هم دون 18 عاماً إلا بموافقة ولي الأمر.",
          "يمكنك أن تطلب منا تصحيح بياناتك أو حذفها في أي وقت.",
        ],
      },
      {
        id: "refund",
        title: "سياسة الاسترداد",
        body: [
          "لا نستقبل أي مدفوعات حالياً، والانضمام لقائمة الانتظار مجاني.",
          "سننشر هنا شروط الإلغاء والتجديد والاسترداد قبل فتح الحجز.",
        ],
      },
    ],
  },

  footer: {
    store: "زيارة متجر ام سفن",
    rights: "جميع الحقوق محفوظة.",
    disclaimer:
      "أكاديمية ام سفن غير تابعة لشركات Electronic Arts أو Sony أو Microsoft، ولا ترعاها هذه الشركات ولا تؤيدها. EA SPORTS FC وPlayStation وXbox علامات تجارية مملوكة لأصحابها.",
    photos: "الصورة الرئيسية وصور قسم «لمن الأكاديمية؟» مولّدة بالحاسوب أو معدّلة به، وباقي الصور والمقاطع من مكتبات صور مجانية على الإنترنت. وجميع هذه الصور والمقاطع لا تُظهر الأكاديمية أو مدرّبيها أو لاعبيها.",
  },

  notFound: {
    title: "خرجت الكرة من الملعب.",
    body: "الصفحة التي تبحث عنها غير موجودة.",
    home: "العودة إلى الصفحة الرئيسية",
  },
};

export type Words = typeof ar;
export type ProgramId = Words["programs"]["items"][number]["id"];

const en: Words = {
  locale: "en",
  dir: "ltr",
  base: "/en",
  home: "/en",
  meta: {
    title: "M7 Academy | An Emirati academy for EA FC players",
    description: "We help EA FC players understand their mistakes, build their skills with a coach and get ready to compete. Join the waiting list.",
  },
  brand: "M7 Academy",
  brandWord: "Academy",
  skip: "Skip to content",
  other: { base: "", home: "/", label: "العربية", short: "ع", lang: "ar" },
  join: "Join the waiting list",
  back: "Back to the academy",

  nav: {
    label: "Sections of this page",
    join: "Waiting list",
    items: [
      { id: "home", label: "Home" },
      { id: "about", label: "About us" },
      { id: "vision", label: "Our vision" },
      { id: "audience", label: "Who it's for" },
      { id: "journey", label: "Player journey" },
      { id: "programs", label: "Programs" },
      { id: "coaches", label: "Coaches" },
      { id: "partners", label: "Partnerships" },
      { id: "news", label: "News" },
      { id: "faq", label: "FAQ & contact" },
    ],
  },

  hero: {
    kicker: "The next generation of UAE esports",
    title: { first: "From gifted player", second: "to the nation's", accent: "champion." },
    motto: "Raise\u00a0your\u00a0level. Read\u00a0your\u00a0game. Build\u00a0your\u00a0future.",
    lead: "We find talent and develop EA\u00a0FC players through professional one-to-one coaching, performance analysis and a plan that fits each player.",
    discover: "Discover the academy",
    video: "Watch the video",
    videoEmpty: "The academy's video will play here once there is one.",
    close: "Close",
    photos: [
      "A player seen from behind in a headset and black shirt, playing a football video game in an esports arena with the UAE flag.",
      "Two hands playing with a white controller in front of a red background.",
      "A team in black shirts cheers its player on, then they celebrate the win together.",
    ],
    controls: "Banner slides",
    slide: "Slide",
    pause: "Stop the movement",
    play: "Start the movement",
    pillars: ["One-to-one coaching", "Performance analysis", "Competition prep"],
    partner: "Space for an official partner",
  },

  about: {
    title: "About us",
    lead: "We're an Emirati academy, starting with EA\u00a0FC. We help players understand their mistakes, build their skills with a coach and get ready to compete.",
    parts: [
      { title: "Training", body: "Players learn where they go wrong and why, then work with their coach to fix it." },
      { title: "Competition", body: "They test what they've learned in matches with real pressure, and prepare for tournaments." },
    ],
    pending: "How the academy started, and who is behind it: waiting for the academy's text.",
    photoAlt: "Someone standing beside a player in a headset, both looking at the screen.",
  },

  vision: {
    title: "Our vision and mission",
    items: [
      { title: "Our vision", body: "Emirati talent, ready to represent the UAE in tournaments." },
      { title: "Our mission", body: "Turning time spent playing into training with goals you can measure." },
    ],
  },

  audience: {
    title: "Who is the academy for?",
    lead: "Choose what fits you.",
    groups: [
      {
        id: "players",
        name: "Players",
        title: "Playing a lot, but stuck at the same level?",
        body: "We start by assessing your level, then build a plan that fixes your mistakes one at a time.",
        points: ["Training with a coach", "Goals that show your progress", "Preparation for competition"],
        action: { label: "See the programs", href: "#programs" },
      },
      {
        id: "parents",
        name: "Parents",
        title: "See your child improve.",
        body: "Esports is like any other sport: it takes commitment, discipline and steady work to get better.",
        points: ["A first assessment that shows the starting point", "Progress measured against that starting point", "Nobody under 18 joins without a guardian's consent"],
        action: { label: "See the player journey", href: "#journey" },
      },
      {
        id: "education",
        name: "Universities and schools",
        title: "Your students' talent, in competition.",
        body: "We'd like to work with universities and schools to find gifted students and turn their interest in the game into structured training.",
        points: ["Training activities for students", "Preparing the university or school team for tournaments", "Clear goals for each student", "A guardian's consent for anyone under 18"],
        action: { label: "Request a partnership", href: "#partners" },
      },
      {
        id: "clubs",
        name: "Clubs",
        title: "An esports team in your club's name.",
        body: "We'd like to work with clubs to choose EA\u00a0FC players and get them ready to compete.",
        points: ["Player assessment", "Training plans for the team", "Assessing readiness to compete"],
        action: { label: "Request a partnership", href: "#partners" },
      },
    ],
  },

  journey: {
    title: "The player journey",
    lead: "Five steps, from the first assessment to being ready to compete.",
    steps: [
      { title: "First assessment", body: "We get to know the player's level and the mistakes that keep coming back." },
      { title: "Training plan", body: "We set clear goals and put the most important first." },
      { title: "Practice", body: "The player trains with the coach and uses what they've learned in matches." },
      { title: "Measuring progress", body: "We compare performance with the starting point and adjust the plan." },
      { title: "Readiness check", body: "Together with the player, we see if it's time to compete." },
    ],
  },

  programs: {
    title: "Programs",
    lead: "Just two. Pre-registration is open now, and booking opens later.",
    items: [
      {
        id: "single",
        name: "One-to-one training",
        for: "For players who want to work on specific parts of their game.",
        points: ["One player with one coach", "Focused on the player's own mistakes", "Each session booked separately"],
      },
      {
        id: "monthly",
        name: "Monthly subscription",
        for: "For players who want steady progress.",
        points: ["Regular sessions through the month", "Progress measured and the plan reviewed", "Renewed monthly"],
      },
    ],
    price: "Price",
    sessions: "Sessions",
    minutes: "Session length",
    currency: "AED {n}",
    minutesUnit: "{n} minutes",
    later: "Announced before booking opens",
    preview: "Preview phase two: booking and payment",
  },

  coaches: {
    title: "Coaches",
    lead: "You'll meet each coach here: what they specialise in, their experience and their verified achievements.",
    leadReady: "Meet the people who will coach you.",
    name: "Coach's name",
    speciality: "Speciality",
    experience: "Experience",
    achievements: "Verified achievements",
    pending: "Waiting for details",
  },

  partners: {
    title: "Partnerships",
    lead: "We'd like to work with schools, universities and clubs to find and train talent. Tell us about your organisation and we'll get in touch.",
    pending: "Details of the programs for universities, schools and clubs: waiting for the academy's approval.",
    formTitle: "Request a partnership",
    organisation: "Organisation",
    type: "Type of organisation",
    types: ["University", "School", "Club", "Other"],
    message: "What you have in mind",
    submit: "Send request",
    done: { title: "We have your request.", body: "Thank you, {name}. We'll get in touch at {contact}." },
  },

  news: {
    title: "News and events",
    lead: "Only confirmed news and tournaments are published here.",
    kinds: { news: "News", event: "Tournament" },
    more: "Details",
    signUp: "Details and sign-up",
    pending: {
      news: "A place for the academy's first news",
      event: "A place for the first confirmed tournament, with a sign-up link once it opens",
    },
  },

  faq: {
    title: "FAQ and contact",
    items: [
      { q: "Does joining the waiting list reserve a place?", a: "No. It's pre-registration only. We'll contact you when booking opens." },
      { q: "What does it cost?", a: "We'll announce the price in dirhams, the number and length of sessions and the available times before booking opens." },
      { q: "How do you follow a player's progress?", a: "We start with a first assessment, then measure progress against it and adjust the plan." },
      { q: "Can players under 18 join?", a: "Yes, with a guardian's consent. We ask for it in the sign-up form." },
      { q: "Which game do you coach?", a: "We're starting with the football video game EA\u00a0FC." },
    ],
    contact: "Something else on your mind?",
    whatsapp: "Message us on WhatsApp",
    whatsappMessage: "Hello M7 Academy, I have a question.",
    email: "Email",
    instagram: "Instagram",
    privacy: "Privacy policy",
    refund: "Refund policy",
  },

  form: {
    name: "Name",
    contact: "Phone number or email",
    contactError: "Enter a valid phone number or email so we can reply.",
    required: "This field is required.",
    pick: "Choose",
    pickError: "Choose one of the options.",
    optional: "optional",
    sending: "Sending…",
    failed: "Your request didn't go through. Try again, or message us on WhatsApp.",
    preview: "Preview version: your details are not sent or stored.",
  },

  waitlist: {
    title: "Join the waiting list",
    lead: "Choose a program and leave a way to reach you. We'll tell you when booking opens.",
    program: "Program",
    name: "Player's name",
    level: "Level",
    levels: ["Beginner", "Intermediate", "Advanced"],
    minor: "Is the player under 18?",
    yes: "Yes",
    no: "No",
    age: "Player's age",
    ages: ["Under 10", "10 to 13", "14 to 17"],
    guardian: "Guardian's name",
    guardianContact: "Guardian's phone number or email",
    consent: "I am the player's guardian. I agree to their registration and to the academy contacting me.",
    consentError: "We need a guardian's consent to register a player under 18.",
    submit: "Join the list",
    note: "Pre-registration does not reserve a place.",
    done: {
      title: "You're on the list.",
      body: "We'll contact you at {contact} when booking opens.",
      message: "The confirmation that is sent automatically",
      confirmation: "Hello {name}, we've noted your interest in “{program}”. This is pre-registration and does not reserve a place. We'll send you prices and times when booking opens.",
    },
  },

  booking: {
    title: "Booking and payment",
    notice: "A preview of phase two. The times are examples, the prices are not approved yet and no real payment is taken.",
    steps: ["Program", "Time", "Review and pay"],
    program: "Choose a program",
    slot: { single: "Choose a time for the session", monthly: "Choose a time for the first session" },
    slots: ["Saturday, 4:00 pm", "Saturday, 6:00 pm", "Sunday, 5:00 pm", "Tuesday, 5:00 pm", "Wednesday, 7:00 pm", "Thursday, 6:00 pm"],
    next: "Next",
    previous: "Back",
    review: "Review your booking",
    slotRow: "Time",
    total: "Total",
    noPrice: "AED 000",
    later: "Once packages are approved",
    terms: { single: "Cancellation terms", monthly: "Cancellation and renewal terms" },
    termsBody: "Shown here in full once approved, before the customer pays.",
    agree: "I have read the terms and agree to them.",
    agreeError: "Agree to the terms before you pay.",
    pay: "Try a successful payment",
    payFail: "Try a failed payment",
    failed: { title: "The payment didn't go through.", body: "You have not been charged. Your request is saved as {id}, so you can try again without starting over.", retry: "Try again" },
    done: {
      title: "You're booked.",
      number: "Booking number",
      attend: "How to attend",
      attendBody: "Added once the academy decides",
      again: "Start the preview again",
    },
  },

  policies: {
    title: "Privacy and refunds",
    draft: "Draft. To be checked by a lawyer and approved by the academy before launch.",
    sections: [
      {
        id: "privacy",
        title: "Privacy policy",
        body: [
          "On the waiting list we ask for the player's name, a way to reach you and the program. The level is optional. If the player is under 18, we also ask for an age group and the guardian's name.",
          "In the partnership form we ask for your organisation, its type, your name and a way to reach you. You can also tell us what you have in mind.",
          "We use these details to contact you about your request.",
          "We don't register anyone under 18 without a guardian's consent.",
          "You can ask us to correct or delete your details at any time.",
        ],
      },
      {
        id: "refund",
        title: "Refund policy",
        body: [
          "We don't take any payments at the moment, and joining the waiting list is free.",
          "The terms for cancelling, renewing and refunds will be published here before booking opens.",
        ],
      },
    ],
  },

  footer: {
    store: "Visit M7 Store",
    rights: "All rights reserved.",
    disclaimer:
      "M7 Academy is not affiliated with, sponsored by or endorsed by Electronic Arts, Sony or Microsoft. EA SPORTS FC, PlayStation and Xbox are trademarks of their owners.",
    photos: "The main picture and those under “Who is the academy for?” were made or altered by computer. The other photos and the short clips are from free stock libraries. None of these pictures or clips shows the academy, its coaches or its players.",
  },

  notFound: {
    title: "That one went out of play.",
    body: "The page you were looking for isn't here.",
    home: "Back to the home page",
  },
};

export const words: Record<Locale, Words> = { ar, en };
