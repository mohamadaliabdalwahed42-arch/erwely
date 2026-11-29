const ERWELY_DATA = [
  {
    id: "realistic",
    title: "واقعي واجتماعي",
    description: "حكايات مستوحاة من تجارب إنسانية حقيقية ومواقف تلامس حياتنا اليومية.",
    image: "https://images.unsplash.com/photo-1519682337058-a94d519337bc?auto=format&fit=crop&w=800&q=80",
    stories: [
      {
        id: "social-01",
        title: "الرجل العجوز في القرية",
        author: "قصة من موقع إرويلي",
        readTime: "4 دقائق",
        image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=800&q=80",
        pdfUrl: "pdfs/الرجل العجوز في القرية.pdf"
      },
      {
        id: "social-02",
        title: "الرجل الحكيم",
        author: "قصة من موقع إرويلي",
        readTime: "4 دقائق",
        image: "https://images.unsplash.com/photo-1456324504439-367cee3b3c32?auto=format&fit=crop&w=800&q=80",
        pdfUrl: "pdfs/الرجل الحكيم.pdf"
      },
      {
        id: "social-03",
        title: "الحمار الأحمق",
        author: "قصة من موقع إرويلي",
        readTime: "4 دقائق",
        image: "https://images.unsplash.com/photo-1516467508483-a7212febe31a?auto=format&fit=crop&w=800&q=80",
        pdfUrl: "pdfs/الحمار الأحمق.pdf"
      },
      {
        id: "social-04",
        title: "الصديق الحقيقي",
        author: "قصة من موقع إرويلي",
        readTime: "4 دقائق",
        image: "https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&w=800&q=80",
        pdfUrl: "pdfs/الصديق الحقيقي.pdf"
      },
      {
        id: "social-05",
        title: "الطلبة الأربعة الأذكياء",
        author: "قصة من موقع إرويلي",
        readTime: "5 دقائق",
        image: "https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=800&q=80",
        pdfUrl: "pdfs/الطلبة الأربعة الأذكياء.pdf"
      },
      {
        id: "social-06",
        title: "الأسد الجشع",
        author: "قصة من موقع إرويلي",
        readTime: "4 دقائق",
        image: "https://images.unsplash.com/photo-1546182990-dffeafbe841d?auto=format&fit=crop&w=800&q=80",
        pdfUrl: "pdfs/الأسد الجشع.pdf"
      },
      {
        id: "social-07",
        title: "الصديقان والدب",
        author: "قصة من موقع إرويلي",
        readTime: "4 دقائق",
        image: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&w=800&q=80",
        pdfUrl: "pdfs/الصديقان والدب.pdf"
      },
      {
        id: "social-08",
        title: "بطاطا، بيضة أم قهوة؟",
        author: "قصة من موقع إرويلي",
        readTime: "5 دقائق",
        image: "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&w=800&q=80",
        pdfUrl: "pdfs/بطاطا بيضة أم قهوة.pdf"
      },
      {
        id: "social-09",
        title: "الثعلب والعنب",
        author: "قصة من موقع إرويلي",
        readTime: "3 دقائق",
        image: "https://images.unsplash.com/photo-1537640538966-79f369143f8f?auto=format&fit=crop&w=800&q=80",
        pdfUrl: "pdfs/الثعلب والعنب.pdf"
      },
      {
        id: "social-10",
        title: "الأسد والخادم المسكين",
        author: "قصة من موقع إرويلي",
        readTime: "5 دقائق",
        image: "https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?auto=format&fit=crop&w=800&q=80",
        pdfUrl: "pdfs/الأسد والخادم المسكين.pdf"
      },
      {
        id: "social-11",
        title: "لكل واحد قصة!",
        author: "قصة من موقع إرويلي",
        readTime: "3 دقائق",
        image: "https://images.unsplash.com/photo-1474487548417-781cb71495f3?auto=format&fit=crop&w=800&q=80",
        pdfUrl: "pdfs/لكل واحد قصة.pdf"
      },
      {
        id: "social-12",
        title: "الانعكاسات",
        author: "قصة من موقع إرويلي",
        readTime: "3 دقائق",
        image: "https://images.unsplash.com/photo-1518837695005-2083093ee35b?auto=format&fit=crop&w=800&q=80",
        pdfUrl: "pdfs/الانعكاسات.pdf"
      },
      {
        id: "social-13",
        title: "توقف بسبب حجر!",
        author: "قصة من موقع إرويلي",
        readTime: "5 دقائق",
        image: "https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?auto=format&fit=crop&w=800&q=80",
        pdfUrl: "pdfs/توقف بسبب حجر.pdf"
      },
      {
        id: "social-14",
        title: "القرش والطعم",
        author: "قصة من موقع إرويلي",
        readTime: "4 دقائق",
        image: "https://images.unsplash.com/photo-1544551763-46a013bb70d5?auto=format&fit=crop&w=800&q=80",
        pdfUrl: "pdfs/القرش والطعم.pdf"
      },
      {
        id: "social-15",
        title: "كوب وقهوة",
        author: "قصة من موقع إرويلي",
        readTime: "4 دقائق",
        image: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=800&q=80",
        pdfUrl: "pdfs/كوب وقهوة.pdf"
      },
      {
        id: "social-16",
        title: "قارب المشاعر",
        author: "قصة من موقع إرويلي",
        readTime: "3 دقائق",
        image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=800&q=80",
        pdfUrl: "pdfs/قارب المشاعر.pdf"
      },
      {
        id: "social-17",
        title: "بانتظار انتحار الأرنب",
        author: "قصة من موقع إرويلي",
        readTime: "4 دقائق",
        image: "https://images.unsplash.com/photo-1500595046743-cd271d694d30?auto=format&fit=crop&w=800&q=80",
        pdfUrl: "pdfs/بانتظار انتحار الأرنب.pdf"
      },
      {
        id: "social-18",
        title: "الراعي والذئب",
        author: "قصة من موقع إرويلي",
        readTime: "4 دقائق",
        image: "https://images.unsplash.com/photo-1484557985045-edf25e08da73?auto=format&fit=crop&w=800&q=80",
        pdfUrl: "pdfs/الراعي والذئب.pdf"
      },
      {
        id: "social-19",
        title: "الوردة المغرورة",
        author: "قصة من موقع إرويلي",
        readTime: "4 دقائق",
        image: "https://images.unsplash.com/photo-1490750967868-88aa4486c946?auto=format&fit=crop&w=800&q=80",
        pdfUrl: "pdfs/الوردة المغرورة.pdf"
      },
      {
        id: "social-20",
        title: "قفزة الضفدع",
        author: "قصة من موقع إرويلي",
        readTime: "3 دقائق",
        image: "https://images.unsplash.com/photo-1501004318641-b39e6451bec6?auto=format&fit=crop&w=800&q=80",
        pdfUrl: "pdfs/قفزة الضفدع.pdf"
      }
    ]
  },
  {
    id: "mystery",
    title: "غموض وتشويق",
    description: "ألغاز مشوقة وأحداث غير متوقعة تأخذك في رحلة بحث عن الحقيقة حتى السطر الأخير.",
    image: "https://images.unsplash.com/photo-1509248961158-e54f6934749c?auto=format&fit=crop&w=800&q=80",
    stories: []
  },
  {
    id: "horror",
    title: "رعب وإثارة نفسية",
    description: "أجواء غامضة وتوتر نفسي يكشف ما وراء الظلال والخوف المجهول.",
    image: "https://images.unsplash.com/photo-1505635552518-3448ff116af3?auto=format&fit=crop&w=800&q=80",
    stories: []
  },
  {
    id: "sci-fi",
    title: "خيال علمي",
    description: "رحلات عبر الزمن والفضاء وعوالم المستقبل وتطورات التكنولوجيا المذهلة.",
    image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=800&q=80",
    stories: []
  },
  {
    id: "fantasy",
    title: "فانتازيا وخيال",
    description: "عوالم سحرية وأساطير ملهمة تتجاوز حدود الواقع وتفتح آفاق الخيال.",
    image: "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=800&q=80",
    stories: []
  },
  {
    id: "historical",
    title: "تاريخي",
    description: "حكايات من عمق التاريخ تروي بطولات وحضارات وأحداثاً خلدها الزمن.",
    image: "https://images.unsplash.com/photo-1461360370896-922624d12aa1?auto=format&fit=crop&w=800&q=80",
    stories: []
  },
  {
    id: "romance",
    title: "رومانسي / عاطفي",
    description: "قصص إنسانية دافئة تنبض بالمشاعر الصادقة والعلاقات الوجدانية المؤثرة.",
    image: "https://images.unsplash.com/photo-1516589178581-6cd7833ae3b2?auto=format&fit=crop&w=800&q=80",
    stories: []
  },
  {
    id: "adventure",
    title: "مغامرات",
    description: "رحلات استكشافية وتحديات مثيرة في أماكن مجهولة ومواقف حافلة بالحماس.",
    image: "https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?auto=format&fit=crop&w=800&q=80",
    stories: []
  },
  {
    id: "human",
    title: "إنساني / مذكرات وتجارب",
    description: "يوميات وتجارب حياتية ملهمة تترك أثراً وعبرة في نفس كل قارئ.",
    image: "https://images.unsplash.com/photo-1455390582262-044cdead277a?auto=format&fit=crop&w=800&q=80",
    stories: []
  },
  {
    id: "crime",
    title: "بوليسي / جريمة وتحقيق",
    description: "قضايا معقدة وعمليات بحث وتحقيق لكشف الدوافع الخفية والوصول إلى الجاني.",
    image: "https://images.unsplash.com/photo-1589829545856-d10d557cf95f?auto=format&fit=crop&w=800&q=80",
    stories: []
  },
  {
    id: "comedy",
    title: "كوميدي / ساخر",
    description: "مواقف طريفة وحكايات خفيفة الظل ترسم الابتسامة بأسلوب ساخر وذكي.",
    image: "https://images.unsplash.com/photo-1513151233558-d860c5398176?auto=format&fit=crop&w=800&q=80",
    stories: []
  },
  {
    id: "drama",
    title: "درامي / تراجيدي",
    description: "صراعات إنسانية عميقة وأحداث مؤثرة تلامس القلوب وتبقى في الذاكرة.",
    image: "https://images.unsplash.com/photo-1507842217343-583bb7270b66?auto=format&fit=crop&w=800&q=80",
    stories: []
  },
  {
    id: "prophets-islam",
    title: "قصص الأنبياء في الإسلام",
    description: "سرد مبسط وملهم لحياة الأنبياء والرسل ودعوتهم والصبر والحكمة في قصصهم.",
    image: "https://images.unsplash.com/photo-1542816417-0983c9c9ad53?auto=format&fit=crop&w=800&q=80",
    stories: []
  },
  {
    id: "kids-stories",
    title: "قصص الأطفال",
    description: "حكايات ممتعة ومصورة للصغار تغرس القيم والأخلاق والخيال الجميل بأسلوب بسيط.",
    image: "https://images.unsplash.com/photo-1503454537195-1dcabb73ffb9?auto=format&fit=crop&w=800&q=80",
    stories: []
  }
];