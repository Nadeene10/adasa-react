export interface ArticleSection {
    heading: string;
    body: string;
}
export interface Article {
    slug: string;
    title: string;
    excerpt: string;
    category: string;
    readTime: string;
    date: string;
    image: string;
    author: { name: string; role: string; avatar: string };
    sections?: ArticleSection[];

}

export const articles: Article[] = [
    {
        slug: "mastering-golden-hour-photography",
        title: "إتقان تصوير الساعة الذهبية: دليل شامل",
        excerpt: "تعلم كيفية التقاط صور مذهلة خلال الساعة الذهبية مع نصائح احترافية حول الإضاءة والتكوين.",
        category: "إضاءة",
        readTime: "8 دقائق للقراءة",
        date: "١٥ يناير ٢٠٢٦",
        image: "https://images.unsplash.com/photo-1500835556837-99ac94a94552?w=800&h=400&fit=crop",
        author: {
            name: "سالم أحمد",
            role: "مصور محترف",
            avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face",
        },
        sections: [
            {
                heading: "لماذا الساعة الذهبية؟",
                body: "الضوء خلال هذا الوقت له صفات فريدة: ظلال طويلة ناعمة، ألوان دافئة ذهبية، وتباين منخفض يجعل كل شيء يبدو أجمل. البورتريهات تكتسب توهجاً طبيعياً والمناظر الطبيعية تتحول إلى لوحات فنية."
            },
            {
                heading: "التحضير المسبق",
                body: "خطط لجلسة التصوير مسبقاً. استخدم تطبيقات مثل PhotoPills لمعرفة وقت الساعة الذهبية بدقة في موقعك. وصل قبل 30 دقيقة لاختيار أفضل زاوية."
            },
            {
                heading: "إعدادات الكاميرا",
                body: "استخدم ISO منخفض للحصول على أقل ضوضاء. فتحة العدسة تعتمد على ما تريد: f/1.8-f/2.8 للبورتريهات مع خلفية ضبابية، أو f/8-f/11 للمناظر الطبيعية الحادة."
            },
            {
                heading: "التكوين الفني",
                body: "ضع الشمس خلف موضوعك للحصول على تأثير الإضاءة الخلفية الساحر. أو استخدمها كمصدر جانبي لإبراز الملمس والعمق."
            },
            {
                heading: "الخلاصة",
                body: "الساعة الذهبية هي هدية للمصورين. استغلها جيداً وستحصل على صور لا تُنسى تتميز بجمالها الطبيعي."
            }
        ]
    },
    {
        slug: "portrait-photography-secrets",
        title: "أسرار تصوير البورتريه: كيف تلتقط روح الشخصية",
        excerpt: "اكتشف تقنيات احترافية لتصوير بورتريهات تعبيرية تكشف عن شخصية الموضوع الحقيقية.",
        category: "بورتريه",
        readTime: "6 دقائق للقراءة",
        date: "١٢ يناير ٢٠٢٦",
        image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800&h=400&fit=crop",
        author: {
            name: "محمد علي",
            role: "مصور بورتريه",
            avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop&crop=face",
        },
    },
    {
        slug: "landscape-photography-guide",
        title: "دليل تصوير المناظر الطبيعية: من المبتدئ إلى المحترف",
        excerpt: "استكشف تقنيات تصوير المناظر الطبيعية الخلابة وكيفية التقاط جمال الطبيعة بعدستك.",
        category: "مناظر طبيعية",
        readTime: "10 دقائق للقراءة",
        date: "١٠ يناير ٢٠٢٦",
        image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&h=400&fit=crop",
        author: {
            name: "إبراهيم حسن",
            role: "مصور طبيعة",
            avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&crop=face",
        },
    },
    {
        slug: "camera-settings-basics",
        title: "أساسيات إعدادات الكاميرا: مثلث التعريض الضوئي",
        excerpt: "افهم العلاقة بين فتحة العدسة وسرعة الغالق وحساسية ISO للتحكم الكامل في صورك.",
        category: "تقنيات",
        readTime: "7 دقائق للقراءة",
        date: "٨ يناير ٢٠٢٦",
        image: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=800&h=400&fit=crop",
        author: {
            name: "داود خالد",
            role: "مدرب تصوير",
            avatar: "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=100&h=100&fit=crop&crop=face",
        },
    },
    {
        slug: "photo-composition-rules",
        title: "قواعد التكوين الفوتوغرافي: كيف تجعل صورك أكثر جاذبية",
        excerpt: "تعلم قواعد التكوين الأساسية التي يستخدمها المصورون المحترفون لإنشاء صور مؤثرة بصرياً.",
        category: "تقنيات",
        readTime: "9 دقائق للقراءة",
        date: "٥ يناير ٢٠٢٦",
        image: "https://images.unsplash.com/photo-1452587925148-ce544e77e70d?w=800&h=400&fit=crop",
        author: {
            name: "ليث محمود",
            role: "فنان بصري",
            avatar: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=100&h=100&fit=crop&crop=face",
        },
    },
    {
        slug: "mobile-photography-tips",
        title: "تصوير الهاتف المحمول: كيف تلتقط صوراً احترافية بهاتفك",
        excerpt: "اكتشف كيف تحول هاتفك الذكي إلى أداة تصوير قوية مع هذه النصائح والتقنيات.",
        category: "معدات",
        readTime: "8 دقائق للقراءة",
        date: "٣ يناير ٢٠٢٦",
        image: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=800&h=400&fit=crop",
        author: {
            name: "جمال عبدالله",
            role: "مصور ومراجع تقني",
            avatar: "https://images.unsplash.com/photo-1463453091185-61582044d556?w=100&h=100&fit=crop&crop=face",
        },
    },
    {
        slug: "night-photography-techniques",
        title: "تصوير الليل والنجوم: دليلك لالتقاط سماء الليل",
        excerpt: "تعلم كيفية تصوير النجوم ودرب التبانة والمناظر الليلية الساحرة مع هذه التقنيات المتقدمة.",
        category: "إضاءة",
        readTime: "11 دقائق للقراءة",
        date: "١ يناير ٢٠٢٦",
        image: "https://images.unsplash.com/photo-1519681393784-d120267933ba?w=800&h=400&fit=crop",
        author: {
            name: "خالد الفيصل",
            role: "مصور فلكي",
            avatar: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=100&h=100&fit=crop&crop=face",
        },
    },
    {
        slug: "street-photography-guide",
        title: "تصوير الشارع: فن التقاط الحياة اليومية",
        excerpt: "اكتشف أسرار تصوير الشارع وكيفية توثيق اللحظات العفوية في الحياة اليومية.",
        category: "بورتريه",
        readTime: "7 دقائق للقراءة",
        date: "٢٨ ديسمبر ٢٠٢٥",
        image: "https://images.unsplash.com/photo-1517732306149-e8f829eb588a?w=800&h=400&fit=crop",
        author: {
            name: "نادر سعيد",
            role: "مصور شوارع",
            avatar: "https://images.unsplash.com/photo-1566492031773-4f4e44671857?w=100&h=100&fit=crop&crop=face",
        },
    },
    {
        slug: "food-photography-basics",
        title: "تصوير الطعام: كيف تجعل أطباقك تبدو شهية",
        excerpt: "تعلم تقنيات تصوير الطعام الاحترافية لإنشاء صور تثير الشهية وتجذب العيون.",
        category: "تقنيات",
        readTime: "8 دقائق للقراءة",
        date: "٢٥ ديسمبر ٢٠٢٥",
        image: "https://images.unsplash.com/photo-1476224203421-9ac39bcb3327?w=800&h=400&fit=crop",
        author: {
            name: "هاني الشمري",
            role: "مصور طعام",
            avatar: "https://images.unsplash.com/photo-1552058544-f2b08422138a?w=100&h=100&fit=crop&crop=face",
        },
    },
    {
        slug: "wildlife-photography-tips",
        title: "تصوير الحياة البرية: كيف تلتقط عجائب الطبيعة",
        excerpt: "دليل شامل لتصوير الحيوانات في بيئتها الطبيعية مع نصائح للمعدات والتقنيات.",
        category: "مناظر طبيعية",
        readTime: "10 دقائق للقراءة",
        date: "٢٢ ديسمبر ٢٠٢٥",
        image: "https://images.unsplash.com/photo-1549366021-9f761d450615?w=800&h=400&fit=crop",
        author: {
            name: "عمر الراشد",
            role: "مصور حياة برية",
            avatar: "https://images.unsplash.com/photo-1507591064344-4c6ce005b128?w=100&h=100&fit=crop&crop=face",
        },
    },
    {
        slug: "black-white-photography",
        title: "التصوير بالأبيض والأسود: فن الضوء والظل",
        excerpt: "اكتشف جمال التصوير أحادي اللون وكيفية إنشاء صور قوية بدون ألوان.",
        category: "تقنيات",
        readTime: "9 دقائق للقراءة",
        date: "٢٠ ديسمبر ٢٠٢٥",
        image: "https://images.unsplash.com/photo-1533134486753-c833f0ed4866?w=800&h=400&fit=crop",
        author: {
            name: "فارس العلي",
            role: "فنان فوتوغرافي",
            avatar: "https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?w=100&h=100&fit=crop&crop=face",
        },
    },
    {
        slug: "photo-editing-lightroom",
        title: "أساسيات تعديل الصور في Lightroom",
        excerpt: "تعلم كيفية استخدام Adobe Lightroom لتحسين صورك وإنشاء أسلوب بصري مميز.",
        category: "معدات",
        readTime: "12 دقائق للقراءة",
        date: "١٨ ديسمبر ٢٠٢٥",
        image: "https://images.unsplash.com/photo-1572044162444-ad60f128bdea?w=800&h=400&fit=crop",
        author: {
            name: "سامي الحربي",
            role: "خبير تعديل صور",
            avatar: "https://images.unsplash.com/photo-1568602471122-7832951cc4c5?w=100&h=100&fit=crop&crop=face",
        },
    },
    {
        slug: "macro-photography-world",
        title: "عالم التصوير الماكرو: اكتشف التفاصيل الخفية",
        excerpt: "انغمس في عالم التصوير المقرب واكتشف جمال التفاصيل الصغيرة التي تفوتنا بالعين المجردة.",
        category: "تقنيات",
        readTime: "10 دقائق للقراءة",
        date: "١٥ ديسمبر ٢٠٢٥",
        image: "https://images.unsplash.com/photo-1550159930-40066082a4fc?w=800&h=400&fit=crop",
        author: {
            name: "رامي الخطيب",
            role: "مصور ماكرو",
            avatar: "https://images.unsplash.com/photo-1548372290-8d01b6c8e78c?w=100&h=100&fit=crop&crop=face",
        },
    },
    {
        slug: "long-exposure-photography",
        title: "التعريض الطويل: كيف تصور الحركة والزمن",
        excerpt: "تعلم تقنيات التعريض الطويل لإنشاء صور إبداعية تظهر الحركة بطريقة فنية ساحرة.",
        category: "إضاءة",
        readTime: "8 دقائق للقراءة",
        date: "١٢ ديسمبر ٢٠٢٥",
        image: "https://images.unsplash.com/photo-1501785888041-af3ef285b470?w=800&h=400&fit=crop",
        author: {
            name: "باسم المصري",
            role: "مصور فني",
            avatar: "https://images.unsplash.com/photo-1583195764036-6dc248ac07d9?w=100&h=100&fit=crop&crop=face",
        },
    },
    {
        slug: "wedding-photography-guide",
        title: "تصوير حفلات الزفاف: دليل المصور المحترف",
        excerpt: "تعلم أساسيات تصوير حفلات الزفاف من التحضير إلى تسليم الصور النهائية.",
        category: "بورتريه",
        readTime: "11 دقائق للقراءة",
        date: "١٠ ديسمبر ٢٠٢٥",
        image: "https://images.unsplash.com/photo-1519741497674-611481863552?w=800&h=400&fit=crop",
        author: {
            name: "منصور الزهراني",
            role: "مصور زفاف",
            avatar: "https://images.unsplash.com/photo-1564564321837-a57b7070ac4f?w=100&h=100&fit=crop&crop=face",
        },
    },
    {
        slug: "drone-photography-basics",
        title: "التصوير بالدرون: منظور جديد للعالم",
        excerpt: "اكتشف عالم التصوير الجوي وتعلم أساسيات استخدام الدرون لالتقاط صور من زوايا فريدة.",
        category: "معدات",
        readTime: "9 دقائق للقراءة",
        date: "٨ ديسمبر ٢٠٢٥",
        image: "https://images.unsplash.com/photo-1473968512647-3e447244af8f?w=800&h=400&fit=crop",
        author: {
            name: "فيصل الدوسري",
            role: "مصور جوي",
            avatar: "https://images.unsplash.com/photo-1618077360395-f3068be8e001?w=100&h=100&fit=crop&crop=face",
        },
    },
    {
        slug: "product-photography-essentials",
        title: "تصوير المنتجات: أساسيات التصوير التجاري",
        excerpt: "تعلم كيفية تصوير المنتجات بشكل احترافي لمتجرك الإلكتروني أو عملائك التجاريين.",
        category: "تقنيات",
        readTime: "8 دقائق للقراءة",
        date: "٥ ديسمبر ٢٠٢٥",
        image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800&h=400&fit=crop",
        author: {
            name: "لؤي الصالح",
            role: "مصور تجاري",
            avatar: "https://images.unsplash.com/photo-1633332755192-727a05c4013d?w=100&h=100&fit=crop&crop=face",
        },
    },
    {
        slug: "architecture-photography",
        title: "تصوير العمارة: كيف تلتقط روح المباني",
        excerpt: "اكتشف تقنيات تصوير المباني والهندسة المعمارية بطريقة فنية تبرز جمالها وتفاصيلها.",
        category: "مناظر طبيعية",
        readTime: "9 دقائق للقراءة",
        date: "٢ ديسمبر ٢٠٢٥",
        image: "https://images.unsplash.com/photo-1486325212027-8081e485255e?w=800&h=400&fit=crop",
        author: {
            name: "طارق النعيمي",
            role: "مصور معماري",
            avatar: "https://images.unsplash.com/photo-1607990281513-2c110a25bd8c?w=100&h=100&fit=crop&crop=face",
        },
    },
    {
        slug: "sports-action-photography",
        title: "تصوير الرياضة والحركة: تجميد اللحظة الحاسمة",
        excerpt: "تعلم تقنيات تصوير الأحداث الرياضية والحركة السريعة بوضوح ودقة احترافية.",
        category: "بورتريه",
        readTime: "10 دقائق للقراءة",
        date: "٢٨ نوفمبر ٢٠٢٥",
        image: "https://images.unsplash.com/photo-1461896836934-ffe607ba8211?w=800&h=400&fit=crop",
        author: {
            name: "أحمد الشهري",
            role: "مصور رياضي",
            avatar: "https://images.unsplash.com/photo-1580518324671-c2f0833a3af3?w=100&h=100&fit=crop&crop=face",
        },
    },
    {
        slug: "flash-photography-basics",
        title: "أساسيات التصوير بالفلاش: تحكم كامل في الإضاءة",
        excerpt: "افهم كيفية استخدام الفلاش الخارجي لإنشاء إضاءة احترافية في أي موقف.",
        category: "إضاءة",
        readTime: "8 دقائق للقراءة",
        date: "٢٥ نوفمبر ٢٠٢٥",
        image: "https://images.unsplash.com/photo-1542038784456-1ea8e935640e?w=800&h=400&fit=crop",
        author: {
            name: "ماجد القحطاني",
            role: "مصور استوديو",
            avatar: "https://images.unsplash.com/photo-1543610892-0b1f7e6d8ac1?w=100&h=100&fit=crop&crop=face",
        },
    },
    {
        slug: "travel-photography-tips",
        title: "تصوير السفر: كيف توثق رحلاتك بصور لا تُنسى",
        excerpt: "نصائح عملية لتصوير السفر تساعدك على التقاط جوهر كل مكان تزوره.",
        category: "مناظر طبيعية",
        readTime: "9 دقائق للقراءة",
        date: "٢٢ نوفمبر ٢٠٢٥",
        image: "https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=800&h=400&fit=crop",
        author: {
            name: "ياسر العتيبي",
            role: "مصور رحالة",
            avatar: "https://images.unsplash.com/photo-1590086782957-93c06ef21604?w=100&h=100&fit=crop&crop=face",
        },
    },
    {
        slug: "color-theory-photography",
        title: "نظرية الألوان في التصوير: كيف تستخدم الألوان بذكاء",
        excerpt: "افهم كيف تؤثر الألوان على مشاعر المشاهد وكيف تستخدمها لتعزيز صورك.",
        category: "تقنيات",
        readTime: "7 دقائق للقراءة",
        date: "١٨ نوفمبر ٢٠٢٥",
        image: "https://images.unsplash.com/photo-1502691876148-a84978e59af8?w=800&h=400&fit=crop",
        author: {
            name: "دحام الحسيني",
            role: "فنان بصري",
            avatar: "https://images.unsplash.com/photo-1504257432389-52343af06ae3?w=100&h=100&fit=crop&crop=face",
        },
    },
    {
        slug: "newborn-baby-photography",
        title: "تصوير المواليد: فن التقاط البراءة",
        excerpt: "تعلم تقنيات تصوير الأطفال حديثي الولادة بأمان واحترافية.",
        category: "بورتريه",
        readTime: "10 دقائق للقراءة",
        date: "١٥ نوفمبر ٢٠٢٥",
        image: "https://images.unsplash.com/photo-1519689680058-324335c77eba?w=800&h=400&fit=crop",
        author: {
            name: "نايف المطيري",
            role: "مصور مواليد",
            avatar: "https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?w=100&h=100&fit=crop&crop=face",
        },
    },
    {
        slug: "real-estate-photography",
        title: "تصوير العقارات: كيف تجعل المنزل يبيع نفسه",
        excerpt: "تعلم تقنيات تصوير العقارات التي تجعل المنازل تبدو أفضل ما يمكن.",
        category: "تقنيات",
        readTime: "8 دقائق للقراءة",
        date: "١٢ نوفمبر ٢٠٢٥",
        image: "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=800&h=400&fit=crop",
        author: {
            name: "عبدالله الغامدي",
            role: "مصور عقارات",
            avatar: "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=100&h=100&fit=crop&crop=face",
        },
    },

    {
        slug: "raw-vs-jpeg-explained",
        title: "RAW مقابل JPEG: متى تستخدم كلاً منهما",
        excerpt: "افهم الفرق بين صيغتي الصور الأكثر شيوعاً واختر الأنسب لاحتياجاتك.",
        category: "معدات",
        readTime: "6 دقائق للقراءة",
        date: "٨ نوفمبر ٢٠٢٥",
        image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&h=400&fit=crop",
        author: {
            name: "كريم الفهد",
            role: "خبير تقني",
            avatar: "https://images.unsplash.com/photo-1534030347209-467a5b0ad3e6?w=100&h=100&fit=crop&crop=face",
        },
    },
    {
        slug: "self-portrait-photography",
        title: "تصوير البورتريه الذاتي: كن موضوعك الخاص",
        excerpt: "تعلم كيف تصور نفسك بشكل احترافي وإبداعي دون الحاجة لمساعد.",
        category: "بورتريه",
        readTime: "7 دقائق للقراءة",
        date: "٥ نوفمبر ٢٠٢٥",
        image: "https://images.unsplash.com/photo-1554080353-a576cf803bda?w=800&h=400&fit=crop",
        author: {
            name: "سلطان الراجحي",
            role: "فنان تصوير",
            avatar: "https://images.unsplash.com/photo-1557862921-37829c790f19?w=100&h=100&fit=crop&crop=face",
        },
    },
    {
        slug: "lens-guide-beginners",
        title: "دليل العدسات للمبتدئين: كيف تختار عدستك الأولى",
        excerpt: "افهم أنواع العدسات المختلفة واختر الأنسب لأسلوب تصويرك واحتياجاتك.",
        category: "معدات",
        readTime: "9 دقائق للقراءة",
        date: "٢ نوفمبر ٢٠٢٥",
        image: "https://images.unsplash.com/photo-1617005082133-548c4dd27f35?w=800&h=400&fit=crop",
        author: {
            name: "فهد السبيعي",
            role: "مراجع معدات",
            avatar: "https://images.unsplash.com/photo-1531891437562-4301cf35b7e4?w=100&h=100&fit=crop&crop=face",
        },
    },
    {
        slug: "minimalist-photography",
        title: "التصوير البسيط (Minimalist): قوة الفراغ",
        excerpt: "اكتشف جمال البساطة في التصوير وكيف تخلق صوراً قوية بعناصر قليلة.",
        category: "تقنيات",
        readTime: "6 دقائق للقراءة",
        date: "٢٨ أكتوبر ٢٠٢٥",
        image: "https://images.unsplash.com/photo-1494438639946-1ebd1d20bf85?w=800&h=400&fit=crop",
        author: {
            name: "راشد الجاسر",
            role: "فنان بصري",
            avatar: "https://images.unsplash.com/photo-1545167622-3a6ac756afa4?w=100&h=100&fit=crop&crop=face",
        },
    },
];