/**
 * Page copy, per locale.
 *
 * The Arabic here is Smart Land's own — lifted from the Arabic pages of the
 * legacy site, not machine-translated. Where the old Arabic site had no
 * equivalent (the new headline, the products page), the wording follows the
 * register of their existing copy.
 *
 * UI chrome (buttons, labels, form fields) lives in `ui.ts`. This file is only
 * the editorial copy that changes page to page.
 */
import type { Locale } from './ui';

export interface Lab {
  name: string;
  focus: string;
  work: string[];
}

export interface ServiceGroup {
  audience: string;
  title: string;
  items: string[];
}

export interface PageCopy {
  home: {
    eyebrow: string;
    headline: string[];
    lede: string;
    stats: string[];
    /** The four flagships: a heading, and one line on each, keyed by slug. */
    flagEyebrow: string;
    flagHeading: string;
    flagCta: string;
    flagships: Record<string, string>;
    rangeEyebrow: string;
    rangeHeading: string;
    rangeLede: string;
    rdEyebrow: string;
    rdHeading: string;
    rdLede: string;
    servicesEyebrow: string;
    servicesHeading: string;
    servicesLede: string;
    servicesShort: string[];
    notesEyebrow: string;
    notesHeading: string;
    closerHeading: string;
    closerLede: string;
  };
  products: { title: string; lede: string; categories: Record<string, string> };
  blog: { title: string; lede: string };
  about: {
    eyebrow: string;
    title: string;
    lede: string;
    ambitionHeading: string;
    ambitionLede: string;
    ambitionBody: string;
    roadmapEyebrow: string;
    roadmapHeading: string;
    roadmap: { span: string; title: string; body: string; future?: boolean }[];
    roadmapFoot: string;
    pillars: { label: string; body: string }[];
    principlesEyebrow: string;
    principlesHeading: string;
    principles: string[];
    closerHeading: string;
  };
  services: { eyebrow: string; title: string; lede: string; groups: ServiceGroup[]; closerHeading: string; closerLede: string };
  research: {
    eyebrow: string;
    title: string;
    lede: string;
    whyEyebrow: string;
    whyBody: string;
    labs: Lab[];
    papersEyebrow: string;
    papersHeading: string;
    papersLede: string;
    papers: string[];
    teamEyebrow: string;
    teamHeading: string;
    teamBody: string;
    directorName: string;
    directorRole: string;
    hiringNote: string;
    hiringLink: string;
  };
  careers: {
    eyebrow: string;
    title: string;
    lede: string;
    areasEyebrow: string;
    areasHeading: string;
    areasBody: string;
    areas: { name: string; note: string }[];
    applyEyebrow: string;
    applyHeading: string;
    applyBody: string;
    applyCta: string;
  };
  contact: { eyebrow: string; title: string; lede: string };
}

const en: PageCopy = {
  home: {
    eyebrow: 'Est. 2018 · 6th of October City, Giza',
    headline: ['Fertilizer built', 'for Egyptian soil.'],
    lede: '{products} specialty fertilizers and crop-protection products, formulated and manufactured in Egypt — developed by a {researchers}-person research team across {labs} in-house laboratories.',
    stats: ['Products in the range', 'In-house laboratories', 'Scientists and researchers', 'Years in the Egyptian market'],
    flagEyebrow: 'Our flagships',
    flagHeading: 'The four that lead the range.',
    flagCta: 'Explore the product',
    flagships: {
      etrowaj: 'Chelated iron, zinc, manganese and copper with algae — it feeds the soil as well as the crop.',
      jewel: 'A natural growth regulator: stronger vegetative growth, more chlorophyll, better fruit set.',
      amans: 'Seaweed extract with 18% potassium, for roots that hold through heat, cold and salinity.',
      'aeris-super': '20% copper as gluconate — easy for the plant to take up, and hard on fungal disease.',
    },
    rangeEyebrow: 'The range',
    rangeHeading: 'Nine product lines, one analysis on every label.',
    rangeLede:
      'Foliar and soil-applied nutrition, suspensions, gels and super phosphate — plus crop protection. Every product states what is in it.',
    rdEyebrow: 'Research & development',
    rdHeading: 'We start where the last researcher stopped.',
    rdLede:
      'Starting from scratch wastes time, so Smart Land builds on published work — with a research team drawn from Egyptian scientists holding degrees from universities in Germany and France.',
    servicesEyebrow: 'What we do',
    servicesHeading: 'Beyond the sack.',
    servicesLede:
      'Smart Land supplies product, but the work around it — soil-matched formulation, season-long supervision, contract manufacturing — is where most of the value sits.',
    servicesShort: [
      'Supplying fertilizers, soil amendments and agricultural pesticides',
      'Fertilization and pest-control programmes for each crop, supervised through the season',
      'Products manufactured for large farms against their own soil analysis',
      'Contract production, packaging and own-brand development',
      'Laboratory analysis and field-trial design for third parties',
      'Joint research with Egyptian universities and international institutions',
    ],
    notesEyebrow: 'Field notes',
    notesHeading: 'Agronomy, written for the farm.',
    closerHeading: 'Send us your soil analysis.',
    closerLede:
      'We will put a fertilization programme against it — crop by crop, stage by stage — and manufacture to it if the range does not already cover you.',
  },

  products: {
    title: 'The range',
    lede: 'Foliar and soil-applied nutrition, suspensions, gels, super phosphate and crop protection. Filter by category, or search by name or nutrient.',
    categories: {},
  },

  blog: {
    title: 'Field notes',
    lede: 'Fertilization programmes, pest and disease management, and soil science — written by our agronomists for Egyptian conditions.',
  },

  about: {
    eyebrow: 'Established 2018 · 6th of October City, Giza',
    title: 'Fertile land, prosperous harvests',
    lede: 'Smart Land was built on the expertise of a technical team with over {years} years in the agricultural market, to develop advanced agricultural compounds that rival global products in quality while keeping costs and prices competitive.',
    ambitionHeading: 'To turn dreams into reality',
    ambitionLede:
      'It was never just about securing an exclusive product or a partnership with a global company. The vision has always been far greater — a dream of building a pioneering Egyptian agricultural technology that competes with the world’s most advanced nations.',
    ambitionBody:
      'For us, the truth lies in our team: {researchers} scientific and research minds specialising across agricultural fields, holding the highest academic degrees from universities in Germany and France. Together, with your trust, we will present not just products to the world, but innovative solutions rooted in research and development tailored to the Egyptian environment.',
    roadmapEyebrow: 'The roadmap',
    roadmapHeading: 'Precise planning, within clear timeframes.',
    roadmap: [
      {
        span: '2018 – 2021',
        title: 'The traditional range',
        body: 'The first three years went into producing the best traditional fertilizers available in Egypt, and into the manufacturing base to make them consistently.',
      },
      {
        span: '2021 – 2025',
        title: 'Specialised formulation',
        body: 'The focus moved to developing and innovating new types of fertilizer and pesticide — the foliar, suspension and gel lines that make up most of the range today.',
      },
      {
        span: 'By 2030',
        title: 'Global competition',
        body: 'To stand among the largest producers of specialized fertilizers and pesticides, competing with the leading global companies in the field.',
        future: true,
      },
    ],
    roadmapFoot: 'Today: {products} products in the range · {labs} laboratories · target of 100% sales growth every five years',
    pillars: [
      {
        label: 'Our vision',
        body: 'To become the best producer of fertilizers and pesticides in Egypt, and a significant player in global competition.',
      },
      {
        label: 'Our mission',
        body: 'To provide the highest quality fertilizers and pesticides to Egyptian farmers, while attracting the best people in the sector, achieving the highest value for our stakeholders, and contributing to the growth of Egypt’s agricultural sector.',
      },
      {
        label: 'Our goals',
        body: 'Increasing sales by 100% every five years; innovating, producing and developing a 100% purely Egyptian product; and ensuring safe food for humanity.',
      },
    ],
    principlesEyebrow: 'Company principles',
    principlesHeading: 'Together, we grow for a better tomorrow.',
    principles: [
      'Research and development drive progress, and provide the resources and expertise needed to achieve excellence.',
      'Employees are partners, working in a safe, supportive environment where teamwork and equality thrive.',
      'Competence is valued, with limitless opportunities for growth — leadership is a trust, not a privilege.',
      'A decent livelihood for employees, and fair profits for shareholders.',
      'Training, social responsibility and sustainable practices, so that suppliers and distributors gain fairly too.',
    ],
    closerHeading: 'Want to see how we work before you buy?',
  },

  services: {
    eyebrow: 'What we do',
    title: 'Growing innovation, sustaining agriculture',
    lede: 'Smart Land stands out for its diverse expertise and a strong, highly skilled team — delivering services efficiently, professionally, and on scientific foundations.',
    groups: [
      {
        audience: 'For growers',
        title: 'Product and the agronomy around it',
        items: [
          'Supplying fertilizers, soil amendments and agricultural pesticides',
          'Specialized technical support for farms and farmers',
          'Developing fertilization and pest-control programmes for each crop, and supervising their implementation through the season',
          'Manufacturing specialized products for large farms, formulated against that farm’s own soil conditions',
        ],
      },
      {
        audience: 'For brand owners and distributors',
        title: 'Contract manufacturing',
        items: [
          'Producing and packaging fertilizers for third parties',
          'Designing and creating own-brand products, including packaging design and production',
          'Producing plant extracts for third parties',
        ],
      },
      {
        audience: 'For research partners',
        title: 'Laboratory and field work',
        items: [
          'Conducting laboratory analyses and tests for third parties',
          'Designing and developing field experiments',
          'Participating in scientific research with Egyptian universities',
          'Collaborating in scientific research with international institutions',
          'Funding innovative ideas and research in the agricultural field',
        ],
      },
    ],
    closerHeading: 'Tell us what you grow.',
    closerLede:
      'Send a soil analysis and the crop, and we will come back with a programme — or manufacture to your specification if the range does not already cover it.',
  },

  research: {
    eyebrow: '{labs} laboratories · {researchers} researchers',
    title: 'We start where the last researcher stopped.',
    lede: 'Starting from scratch is an illogical waste of time. So we adopted the strategy of beginning where others have left off — relying on Egypt and its scientists, who hold the highest academic degrees from international universities.',
    whyEyebrow: 'Why it matters',
    whyBody:
      'Agriculture and planting are essential to human life. The goal is to help Egypt reach a respected position among developed countries, and to be a real factor in improving its economy — and there is no way to ensure that except through science, knowledge, and the use of exclusively Egyptian technology.',
    labs: [
      {
        name: 'Chemistry',
        focus: 'The chemistry of fertilizers and pesticides.',
        work: [
          'Stable, well-preserved natural biostimulants',
          'Chemically created biostimulants',
          'High-quality liquid fertilizer mixtures for foliar fertilization',
          'Basic soil fertilizer mixtures',
          'High-quality natural pesticides',
          'Conducting and interpreting the chemical analysis needed for experiments',
          'Products for specific problems — soil salinity, nematode elimination and similar',
          'Special analysis, consultation and mixtures for major farms',
        ],
      },
      {
        name: 'Physiology',
        focus: 'The physiology of economic crops.',
        work: [
          'Guiding the chemistry department on which elements a plant needs, and in what ratios, at each stage',
          'Explaining the physiological effect of treatment with a given compound',
          'Physiological experiments to verify effect and to develop non-traditional solutions',
          'The physiological testing required for laboratory and field experiments',
          'Analysis and consultation for major farms, jointly with chemistry',
        ],
      },
      {
        name: 'Plant extracts',
        focus: 'Extraction at laboratory and industrial scale.',
        work: [
          'Preparing high-quality plant extracts using laboratory and industrial equipment',
          'Separating active substances from plant extracts, and concentrating them for a specific purpose',
        ],
      },
      {
        name: 'Microbiology',
        focus: 'Organisms, both as input and as target.',
        work: [
          'Microbiological testing across sample types',
          'Preparing microorganisms for inclusion in growth fertilizer mixtures',
          'Preparing microorganisms to extract substances effective against specific diseases',
        ],
      },
    ],
    papersEyebrow: 'Published research',
    papersHeading: 'Work we have put our name to.',
    papersLede:
      'Smart Land takes part in scientific research with Egyptian universities, collaborates with international institutions, and funds innovative ideas in the agricultural field.',
    papers: [
      'Evaluating the chemical composition and antioxidant activity of three Egyptian seaweeds: Dictyota dichotoma, Turbinaria decurrens, and Laurencia obtusa',
      'Effects of some plant extracts, bioagents and organic compounds on Botrytis and Sclerotinia molds',
      'Impact of foliar application of chitosan dissolved in different organic acids on isozymes, protein patterns and physio-biochemical characteristics of tomato grown under salinity stress',
    ],
    teamEyebrow: 'The team',
    teamHeading: 'Expertise, innovation, commitment.',
    teamBody:
      'Our team combines extensive experience with continuous innovation: agricultural engineers, researchers and consultants delivering solutions backed by current technology and scientific research.',
    directorName: 'Dr. Mohamed Ghobara',
    directorRole: 'Director, Research & Development',
    hiringNote: 'We are always looking for research talent.',
    hiringLink: 'See open roles',
  },

  careers: {
    eyebrow: 'Join us',
    title: 'Recruitment is an investment in the future.',
    lede: 'We believe highly skilled talent is the cornerstone of building a global brand. If you are looking for a dynamic environment working on agricultural solutions that raise productivity and sustainability, Smart Land is the place.',
    areasEyebrow: 'Where we hire',
    areasHeading: 'Four places to build a career.',
    areasBody:
      'Employees are partners here — leadership is a trust, not a privilege, and competence carries you. We invest in training, and we mean it.',
    areas: [
      { name: 'Research & development', note: 'Chemistry, plant physiology, extraction and microbiology.' },
      { name: 'Agronomy & technical support', note: 'Field engineers building and supervising crop programmes.' },
      { name: 'Production & quality', note: 'Formulation, packaging and quality control at the 6th of October plant.' },
      { name: 'Sales & distribution', note: 'Territory sales across Egypt’s growing regions.' },
    ],
    applyEyebrow: 'How to apply',
    applyHeading: 'Send us your CV.',
    applyBody:
      'We do not always have a role posted, but we do always read what arrives. Send your CV with a short note about the work you want to do.',
    applyCta: 'Email your CV',
  },

  contact: {
    eyebrow: 'Get in touch',
    title: 'Tell us what you grow.',
    lede: 'Send a soil analysis and the crop, and an agronomist will come back to you with a fertilization and pest-control programme — usually within one working day.',
  },
};

const ar: PageCopy = {
  home: {
    eyebrow: 'تأسست 2018 · مدينة السادس من أكتوبر، الجيزة',
    headline: ['أسمدة مصنوعة', 'للتربة المصرية.'],
    lede: '{products} منتجًا من الأسمدة المتخصصة ومنتجات وقاية النبات، تُطوَّر وتُصنَّع في مصر — بفريق بحثي من {researchers} عالمًا وباحثًا عبر {labs} مختبرات داخلية.',
    stats: ['منتجًا في مجموعتنا', 'مختبرات داخلية', 'عالمًا وباحثًا', 'عامًا في السوق المصري'],
    flagEyebrow: 'أبرز منتجاتنا',
    flagHeading: 'أربعة منتجات تتصدّر المجموعة.',
    flagCta: 'اكتشف المنتج',
    flagships: {
      etrowaj: 'حديد وزنك ومنجنيز ونحاس مخلّبة مع الطحالب — يغذّي التربة كما يغذّي المحصول.',
      jewel: 'منظم نمو طبيعي: نمو خضري أقوى، كلوروفيل أكثر، وعقد أفضل للثمار.',
      amans: 'مستخلص طحالب بحرية مع 18% بوتاسيوم، لجذور تصمد أمام الحرارة والبرودة والملوحة.',
      'aeris-super': 'نحاس 20% في صورة جلوكونات — سهل الامتصاص، وفعّال ضد الأمراض الفطرية.',
    },
    rangeEyebrow: 'منتجاتنا',
    rangeHeading: 'تسعة خطوط إنتاج، وتحليل واضح على كل عبوة.',
    rangeLede:
      'تغذية ورقية وأرضية، ومعلقات، وأسمدة جيل، وسوبر فوسفات — إضافة إلى وقاية النبات. كل منتج يُعلن مكوناته بوضوح.',
    rdEyebrow: 'البحث والتطوير',
    rdHeading: 'نبدأ من حيث انتهى الآخرون.',
    rdLede:
      'البدء من الصفر إهدار غير منطقي للوقت، لذا تبني سمارت لاند على ما تم إنجازه — بفريق بحثي من علماء مصريين حاصلين على أعلى الدرجات الأكاديمية من جامعات ألمانيا وفرنسا.',
    servicesEyebrow: 'ماذا نفعل',
    servicesHeading: 'أبعد من العبوة.',
    servicesLede:
      'نحن نوردّ المنتج، لكن ما يحيط به — التركيب المطابق للتربة، والإشراف طوال الموسم، والتصنيع لدى الغير — هو موضع القيمة الأكبر.',
    servicesShort: [
      'توريد الأسمدة ومحسنات التربة والمبيدات الزراعية',
      'تطوير برامج التسميد ومكافحة الآفات للمحاصيل المختلفة والإشراف على تنفيذها',
      'تصنيع منتجات متخصصة للمزارع الكبرى بناءً على تحليل تربتها',
      'إنتاج وتعبئة الأسمدة وتطوير العلامات التجارية الخاصة',
      'إجراء التحاليل المعملية وتصميم التجارب الحقلية للجهات الخارجية',
      'المشاركة في الأبحاث العلمية مع الجامعات المصرية والمؤسسات الدولية',
    ],
    notesEyebrow: 'المقالات',
    notesHeading: 'إرشاد زراعي مكتوب للمزرعة.',
    closerHeading: 'أرسل لنا تحليل تربتك.',
    closerLede:
      'سنضع لك برنامج تسميد مبنيًا عليه — محصولًا بمحصول، ومرحلةً بمرحلة — وسنصنّع لك خصيصًا إن لم تغطِّ مجموعتنا احتياجك.',
  },

  products: {
    title: 'منتجاتنا',
    lede: 'تغذية ورقية وأرضية، ومعلقات، وأسمدة جيل، وسوبر فوسفات، ومنتجات وقاية النبات. صفِّ حسب الفئة، أو ابحث بالاسم أو بالعنصر.',
    categories: {
      Fertilizers: 'الأسمدة',
      'Foliar Fertilizers': 'المخصبات الورقية',
      'Liquid Fertilizers': 'مخصبات سائلة',
      'Powder Fertilizers': 'مخصبات بودر',
      'Gel Fertilizers': 'أسمدة جيل',
      NPK: 'NPK',
      'Super Phosphate': 'سوبر فوسفات',
      Suspensions: 'المعلقات',
      Pesticides: 'المبيدات',
    },
  },

  blog: {
    title: 'المقالات',
    lede: 'برامج التسميد، وإدارة الآفات والأمراض، وعلوم التربة — بأقلام مهندسينا الزراعيين وللظروف المصرية.',
  },

  about: {
    eyebrow: 'تأسست 2018 · مدينة السادس من أكتوبر، الجيزة',
    title: 'أرضٌ خصبة، ومحاصيلٌ وفيرة',
    lede: 'تأسست سمارت لاند مستندةً إلى خبرات فريق تقني يتمتع بأكثر من {years} عامًا في السوق الزراعي، لتطوير مركبات زراعية متقدمة تضاهي المنتجات العالمية جودةً مع الحفاظ على تكاليف منخفضة وأسعار تنافسية.',
    ambitionHeading: 'لتحويل الأحلام إلى حقيقة',
    ambitionLede:
      'لم يكن الأمر يومًا مجرد تأمين منتج حصري أو شراكة مع شركة عالمية. رؤيتنا كانت دائمًا أعظم من ذلك — حلم ببناء تكنولوجيا زراعية مصرية رائدة تنافس أكثر الدول تقدمًا في العالم.',
    ambitionBody:
      'بالنسبة لنا، تكمن الحقيقة في فريقنا الاستثنائي، المكوّن من {researchers} من نخبة العقول العلمية والبحثية المتخصصة في مختلف المجالات الزراعية، والحاصلين على أعلى الدرجات الأكاديمية من أرقى الجامعات في ألمانيا وفرنسا. معًا، وبثقتكم، لن نقدّم للعالم مجرد منتجات، بل حلولًا مبتكرة قائمة على البحث والتطوير ومصممة خصيصًا للبيئة المصرية.',
    roadmapEyebrow: 'خارطة الطريق',
    roadmapHeading: 'تخطيط دقيق ضمن أطر زمنية واضحة.',
    roadmap: [
      {
        span: '2018 – 2021',
        title: 'المجموعة التقليدية',
        body: 'ركزت السنوات الثلاث الأولى على إنتاج أفضل الأسمدة التقليدية في مصر، وعلى بناء القاعدة الصناعية التي تنتجها بثبات.',
      },
      {
        span: '2021 – 2025',
        title: 'التركيبات المتخصصة',
        body: 'انتقل التركيز إلى تطوير وابتكار أنواع جديدة من الأسمدة والمبيدات — خطوط المخصبات الورقية والمعلقات والجيل التي تشكل معظم مجموعتنا اليوم.',
      },
      {
        span: 'بحلول 2030',
        title: 'المنافسة العالمية',
        body: 'أن نكون واحدًا من أكبر منتجي الأسمدة والمبيدات المتخصصة، ومنافسًا لكبرى الشركات العالمية في هذا المجال.',
        future: true,
      },
    ],
    roadmapFoot: 'اليوم: {products} منتجًا · {labs} مختبرات · هدف مضاعفة المبيعات كل خمس سنوات',
    pillars: [
      {
        label: 'رؤيتنا',
        body: 'أن نكون أفضل منتج للأسمدة والمبيدات في مصر، ولاعبًا رئيسيًا في المنافسة العالمية.',
      },
      {
        label: 'رسالتنا',
        body: 'نحن ملتزمون بتقديم أعلى جودة من الأسمدة والمبيدات للمزارعين المصريين، مع السعي المستمر لجذب أفضل الكفاءات في القطاع الزراعي، وتحقيق أعلى قيمة لمساهمينا، والمساهمة في نمو القطاع الزراعي في مصر.',
      },
      {
        label: 'أهدافنا',
        body: 'زيادة المبيعات بنسبة 100% كل خمس سنوات، والابتكار والإنتاج وتطوير منتج مصري خالص 100%، وضمان غذاء آمن للبشرية.',
      },
    ],
    principlesEyebrow: 'مبادئ الشركة',
    principlesHeading: 'معًا، ننمو من أجل غدٍ أفضل.',
    principles: [
      'نؤمن بأن البحث والتطوير هما المحركان الرئيسيان للتقدم، إذ يوفران الموارد والخبرات اللازمة لتحقيق التميز.',
      'موظفونا هم شركاؤنا، يعملون في بيئة آمنة وداعمة تسودها روح العمل الجماعي والمساواة.',
      'تُقدّر الشركة الكفاءة وتوفر فرصًا غير محدودة للنمو، حيث تُعد القيادة أمانة وليست امتيازًا.',
      'نحن ملتزمون بضمان حياة كريمة للموظفين وتحقيق أرباح عادلة للمساهمين.',
      'نركز على التدريب والمسؤولية الاجتماعية والممارسات المستدامة، ودعم المكاسب العادلة للموردين والموزعين.',
    ],
    closerHeading: 'تريد أن ترى كيف نعمل قبل أن تشتري؟',
  },

  services: {
    eyebrow: 'ماذا نفعل',
    title: 'تنمية الابتكار، واستدامة الزراعة',
    lede: 'تتميز سمارت لاند بتنوع خبراتها وفريقها القوي رفيع الكفاءة، وقدرتها على تقديم خدمات استثنائية بأعلى مستويات الكفاءة والاحترافية والاستناد إلى أسس علمية راسخة.',
    groups: [
      {
        audience: 'للمزارعين',
        title: 'المنتج وما يحيط به من إرشاد زراعي',
        items: [
          'توريد الأسمدة ومحسنات التربة والمبيدات الزراعية',
          'تقديم الدعم الفني المتخصص للمزارع والمزارعين',
          'تطوير برامج التسميد ومكافحة الآفات للمحاصيل المختلفة والإشراف على تنفيذها',
          'تصنيع منتجات متخصصة للمزارع الكبرى بناءً على ظروف التربة',
        ],
      },
      {
        audience: 'لأصحاب العلامات التجارية والموزعين',
        title: 'التصنيع لدى الغير',
        items: [
          'إنتاج وتعبئة الأسمدة للجهات الخارجية',
          'تصميم وإنشاء منتجات بعلامات تجارية مخصصة، بما في ذلك تصميم وإنتاج التعبئة والتغليف',
          'إنتاج مستخلصات نباتية للجهات الخارجية',
        ],
      },
      {
        audience: 'لشركاء البحث العلمي',
        title: 'العمل المعملي والحقلي',
        items: [
          'إجراء التحاليل والاختبارات المعملية للجهات الخارجية',
          'تصميم وتطوير التجارب الحقلية',
          'المشاركة في الأبحاث العلمية مع الجامعات المصرية',
          'التعاون في الأبحاث العلمية مع المؤسسات الدولية',
          'تمويل الأفكار المبتكرة والأبحاث في المجال الزراعي',
        ],
      },
    ],
    closerHeading: 'أخبرنا بما تزرعه.',
    closerLede:
      'أرسل تحليل التربة والمحصول، وسنعود إليك ببرنامج متكامل — أو نصنّع وفق مواصفاتك إن لم تغطِّ مجموعتنا احتياجك.',
  },

  research: {
    eyebrow: '{labs} مختبرات · {researchers} باحثًا',
    title: 'نبدأ من حيث انتهى الآخرون.',
    lede: 'البدء من الصفر يُعد إهدارًا غير منطقي للوقت، لذا اعتمدنا استراتيجية الانطلاق من حيث انتهى الآخرون — معتمدين على مصر وعلمائها الحاصلين على أعلى الدرجات الأكاديمية من الجامعات الدولية.',
    whyEyebrow: 'لماذا يهم هذا',
    whyBody:
      'الزراعة والغرس عنصران أساسيان لحياة الإنسان. تتمثل الأهداف في مساعدة مصر على تحقيق مكانة مرموقة بين الدول المتقدمة وأن تكون عاملًا مؤثرًا في تحسين اقتصادها. ووجدنا أنه لا سبيل لضمان النجاح إلا من خلال العلم والمعرفة واستخدام التكنولوجيا المصرية الحصرية.',
    labs: [
      {
        name: 'المختبر الكيميائي',
        focus: 'كيمياء الأسمدة والمبيدات.',
        work: [
          'منشطات حيوية طبيعية مستقرة ومحفوظة بشكل جيد',
          'منشطات حيوية مصنعة كيميائيًا',
          'خليط أسمدة سائلة عالية الجودة للتسميد الورقي',
          'خليط أسمدة أساسية للتربة',
          'مبيدات طبيعية عالية الجودة',
          'إجراء وتفسير التحاليل الكيميائية اللازمة للتجارب',
          'تحضير منتجات متخصصة لمعالجة مشكلات خاصة مثل ملوحة التربة والقضاء على النيماتودا',
          'توفير تحاليل خاصة واستشارات وخلطات مخصصة للمزارع الكبرى',
        ],
      },
      {
        name: 'المختبر الفسيولوجي',
        focus: 'فسيولوجيا المحاصيل الاقتصادية.',
        work: [
          'تقديم الإرشادات لقسم الكيمياء حول أهم العناصر ونِسَبها في النبات خلال مراحله المختلفة',
          'توضيح التأثير الفسيولوجي على النبات نتيجة المعالجة بالمركبات المختلفة',
          'إجراء تجارب فسيولوجية للتحقق من التأثير وابتكار حلول غير تقليدية',
          'تنفيذ الاختبارات الفسيولوجية المطلوبة للتجارب المعملية والحقلية',
          'تقديم التحاليل والاستشارات للمزارع الكبرى بالتعاون مع قسم الكيمياء',
        ],
      },
      {
        name: 'مختبر مستخلصات النباتات',
        focus: 'الاستخلاص على النطاقين المعملي والصناعي.',
        work: [
          'تحضير مستخلصات نباتية عالية الجودة باستخدام المعدات المعملية والصناعية',
          'فصل المواد الفعالة من المستخلصات النباتية وتركيزها لأغراض محددة',
        ],
      },
      {
        name: 'المختبر الميكروبيولوجي',
        focus: 'الكائنات الدقيقة، مُدخلًا وهدفًا.',
        work: [
          'إجراء الاختبارات الميكروبيولوجية لمختلف العينات',
          'تحضير الكائنات الدقيقة لإدخالها في خلطات الأسمدة المحفزة للنمو',
          'تحضير الكائنات الدقيقة لاستخراج المواد الفعالة للقضاء على أمراض محددة',
        ],
      },
    ],
    papersEyebrow: 'الأبحاث المنشورة',
    papersHeading: 'أعمال وضعنا اسمنا عليها.',
    papersLede:
      'تشارك سمارت لاند في الأبحاث العلمية مع الجامعات المصرية، وتتعاون مع المؤسسات الدولية، وتموّل الأفكار المبتكرة في المجال الزراعي.',
    papers: [
      'تقييم التركيب الكيميائي والنشاط المضاد للأكسدة لثلاثة أنواع من الطحالب البحرية المصرية: Dictyota dichotoma وTurbinaria decurrens وLaurencia obtusa',
      'تأثير بعض المستخلصات النباتية والعوامل الحيوية والمركبات العضوية على أعفان البوتريتس والسكليروتينيا',
      'تأثير الرش الورقي بالشيتوزان المذاب في أحماض عضوية مختلفة على الإنزيمات وأنماط البروتين والخصائص الفسيولوجية والكيميائية الحيوية للطماطم النامية تحت إجهاد الملوحة',
    ],
    teamEyebrow: 'فريقنا',
    teamHeading: 'الخبرة، والابتكار، والالتزام.',
    teamBody:
      'يجمع فريقنا بين الخبرة الواسعة والابتكار المستمر: مهندسون زراعيون وباحثون ومستشارون يقدمون حلولًا مدعومة بأحدث التقنيات والأبحاث العلمية.',
    directorName: 'الدكتور محمد غبارة',
    directorRole: 'مدير قسم البحث والتطوير',
    hiringNote: 'نبحث دائمًا عن كفاءات بحثية.',
    hiringLink: 'اطّلع على الوظائف المتاحة',
  },

  careers: {
    eyebrow: 'انضم إلينا',
    title: 'التوظيف استثمار في المستقبل.',
    lede: 'نؤمن بأن المواهب عالية الكفاءة هي حجر الأساس في بناء علامة تجارية عالمية. إذا كنت تبحث عن بيئة عمل ديناميكية ومبتكرة في قطاع الزراعة تعمل على حلول تعزز الإنتاجية والاستدامة، فإن سمارت لاند هي المكان المثالي لك.',
    areasEyebrow: 'مجالات التوظيف',
    areasHeading: 'أربعة مسارات لبناء مسيرتك المهنية.',
    areasBody:
      'الموظفون هنا شركاء — القيادة أمانة وليست امتيازًا، والكفاءة هي ما يقودك. نستثمر في التدريب فعلًا لا قولًا.',
    areas: [
      { name: 'البحث والتطوير', note: 'الكيمياء، وفسيولوجيا النبات، والاستخلاص، والميكروبيولوجي.' },
      { name: 'الإرشاد الزراعي والدعم الفني', note: 'مهندسون ميدانيون يضعون برامج المحاصيل ويشرفون على تنفيذها.' },
      { name: 'الإنتاج والجودة', note: 'التركيب والتعبئة ومراقبة الجودة في مصنع السادس من أكتوبر.' },
      { name: 'المبيعات والتوزيع', note: 'مبيعات المناطق عبر أنحاء مصر الزراعية.' },
    ],
    applyEyebrow: 'كيف تتقدم',
    applyHeading: 'أرسل لنا سيرتك الذاتية.',
    applyBody:
      'لا تتوفر لدينا وظيفة معلنة دائمًا، لكننا نقرأ كل ما يصلنا. أرسل سيرتك الذاتية مع نبذة قصيرة عن العمل الذي تود القيام به.',
    applyCta: 'أرسل سيرتك الذاتية',
  },

  contact: {
    eyebrow: 'تواصل معنا',
    title: 'أخبرنا بما تزرعه.',
    lede: 'أرسل تحليل التربة والمحصول، وسيعود إليك أحد مهندسينا الزراعيين ببرنامج تسميد ومكافحة آفات — عادةً خلال يوم عمل واحد.',
  },
};

/**
 * French, translated from the English.
 *
 * Note this is *not* Smart Land's own French. The legacy WordPress site does
 * publish a real French tree — /fr/accueil/, /fr/a-propos-de-lentreprise/ and
 * the rest, with genuinely translated copy — and wp-json exposes French
 * products and posts alongside the Arabic. None of it is imported here: the
 * decision was to keep the site we built rather than pull that content across.
 *
 * So unlike the Arabic, which is Smart Land's own writing, this needs a French
 * speaker's review before it is promoted. If you ever do want their originals,
 * `localeOf` in scripts/import-from-wordpress.mjs already recognises 'fr' — it
 * is only the translation index that is Arabic-only.
 *
 * Product and article bodies are not translated at all: `getProducts`/`getPosts`
 * have no `fr` overlay, so those fall back to English while the chrome and page
 * copy read French.
 */
const fr: PageCopy = {
  home: {
    eyebrow: 'Fondée en 2018 · Ville du 6-Octobre, Gizeh',
    headline: ['Des engrais conçus', 'pour le sol égyptien.'],
    lede: '{products} engrais spécialisés et produits de protection des cultures, formulés et fabriqués en Égypte — développés par une équipe de {researchers} chercheurs répartie sur {labs} laboratoires internes.',
    stats: ['Produits dans la gamme', 'Laboratoires internes', 'Scientifiques et chercheurs', 'Ans sur le marché égyptien'],
    flagEyebrow: 'Nos produits phares',
    flagHeading: 'Les quatre qui mènent la gamme.',
    flagCta: 'Découvrir le produit',
    flagships: {
      etrowaj: 'Fer, zinc, manganèse et cuivre chélatés, avec des algues — il nourrit le sol autant que la culture.',
      jewel: 'Un régulateur de croissance naturel : plus de végétation, plus de chlorophylle, une meilleure nouaison.',
      amans: 'Extrait d’algues marines et 18 % de potassium, pour des racines qui tiennent face à la chaleur, au froid et à la salinité.',
      'aeris-super': '20 % de cuivre sous forme de gluconate — facile à assimiler, redoutable contre les maladies fongiques.',
    },
    rangeEyebrow: 'La gamme',
    rangeHeading: 'Neuf lignes de produits, une analyse sur chaque étiquette.',
    rangeLede:
      'Nutrition foliaire et racinaire, suspensions, gels et super phosphate — sans oublier la protection des cultures. Chaque produit déclare ce qu’il contient.',
    rdEyebrow: 'Recherche et développement',
    rdHeading: 'Nous partons de là où le dernier chercheur s’est arrêté.',
    rdLede:
      'Repartir de zéro fait perdre du temps : Smart Land s’appuie donc sur les travaux publiés, avec une équipe de scientifiques égyptiens diplômés d’universités allemandes et françaises.',
    servicesEyebrow: 'Ce que nous faisons',
    servicesHeading: 'Au-delà du sac.',
    servicesLede:
      'Smart Land fournit le produit, mais c’est autour de lui que se situe l’essentiel de la valeur : formulation adaptée au sol, suivi tout au long de la saison, fabrication à façon.',
    servicesShort: [
      'Fourniture d’engrais, d’amendements et de pesticides agricoles',
      'Programmes de fertilisation et de protection par culture, suivis tout au long de la saison',
      'Produits fabriqués pour les grandes exploitations d’après leur propre analyse de sol',
      'Production à façon, conditionnement et développement de marques propres',
      'Analyses de laboratoire et conception d’essais au champ pour des tiers',
      'Recherche conjointe avec les universités égyptiennes et des institutions internationales',
    ],
    notesEyebrow: 'Notes de terrain',
    notesHeading: 'De l’agronomie, écrite pour l’exploitation.',
    closerHeading: 'Envoyez-nous votre analyse de sol.',
    closerLede:
      'Nous établirons un programme de fertilisation en regard — culture par culture, stade par stade — et nous fabriquerons sur mesure si la gamme ne vous couvre pas déjà.',
  },

  products: {
    title: 'La gamme',
    lede: 'Nutrition foliaire et racinaire, suspensions, gels, super phosphate et protection des cultures. Filtrez par catégorie, ou recherchez par nom ou par élément.',
    categories: {
      Fertilizers: 'Engrais',
      'Foliar Fertilizers': 'Engrais foliaires',
      'Liquid Fertilizers': 'Engrais liquides',
      'Powder Fertilizers': 'Engrais en poudre',
      'Gel Fertilizers': 'Engrais en gel',
      NPK: 'NPK',
      'Super Phosphate': 'Super phosphate',
      Suspensions: 'Suspensions',
      Pesticides: 'Pesticides',
    },
  },

  blog: {
    title: 'Notes de terrain',
    lede: 'Programmes de fertilisation, gestion des ravageurs et des maladies, science du sol — rédigés par nos agronomes pour les conditions égyptiennes.',
  },

  about: {
    eyebrow: 'Fondée en 2018 · Ville du 6-Octobre, Gizeh',
    title: 'Une terre fertile, des récoltes prospères',
    lede: 'Smart Land s’est construite sur l’expertise d’une équipe technique forte de plus de {years} ans sur le marché agricole, pour développer des composés agricoles avancés qui rivalisent en qualité avec les produits mondiaux tout en gardant des coûts et des prix compétitifs.',
    ambitionHeading: 'Transformer les rêves en réalité',
    ambitionLede:
      'Il n’a jamais s’agi simplement d’obtenir un produit exclusif ou un partenariat avec une entreprise internationale. L’ambition a toujours été bien plus grande : bâtir une technologie agricole égyptienne de premier plan, capable de rivaliser avec les nations les plus avancées.',
    ambitionBody:
      'Pour nous, la vérité tient à notre équipe : {researchers} esprits scientifiques spécialisés dans les différents domaines agricoles, titulaires des plus hauts diplômes d’universités allemandes et françaises. Ensemble, et avec votre confiance, nous présenterons au monde non pas de simples produits, mais des solutions innovantes issues de la recherche et pensées pour l’environnement égyptien.',
    roadmapEyebrow: 'La feuille de route',
    roadmapHeading: 'Une planification précise, dans des délais clairs.',
    roadmap: [
      {
        span: '2018 – 2021',
        title: 'La gamme traditionnelle',
        body: 'Les trois premières années ont été consacrées à produire les meilleurs engrais traditionnels disponibles en Égypte, et à bâtir l’outil industriel capable de les produire de façon régulière.',
      },
      {
        span: '2021 – 2025',
        title: 'Les formulations spécialisées',
        body: 'L’effort s’est porté sur le développement de nouveaux types d’engrais et de pesticides — les lignes foliaires, suspensions et gels qui composent aujourd’hui l’essentiel de la gamme.',
      },
      {
        span: 'D’ici 2030',
        title: 'La compétition mondiale',
        body: 'Figurer parmi les plus grands producteurs d’engrais et de pesticides spécialisés, et rivaliser avec les grandes entreprises du secteur à l’échelle mondiale.',
        future: true,
      },
    ],
    roadmapFoot:
      'Aujourd’hui : {products} produits · {labs} laboratoires · objectif de 100 % de croissance des ventes tous les cinq ans',
    pillars: [
      {
        label: 'Notre vision',
        body: 'Devenir le meilleur producteur d’engrais et de pesticides d’Égypte, et un acteur qui compte dans la compétition mondiale.',
      },
      {
        label: 'Notre mission',
        body: 'Offrir aux agriculteurs égyptiens des engrais et des pesticides de la plus haute qualité, attirer les meilleurs profils du secteur, créer la plus grande valeur pour nos partenaires et contribuer à la croissance du secteur agricole égyptien.',
      },
      {
        label: 'Nos objectifs',
        body: 'Augmenter les ventes de 100 % tous les cinq ans ; concevoir, produire et développer un produit 100 % égyptien ; et garantir une alimentation sûre pour tous.',
      },
    ],
    principlesEyebrow: 'Les principes de l’entreprise',
    principlesHeading: 'Ensemble, nous grandissons pour un avenir meilleur.',
    principles: [
      'La recherche et le développement sont les moteurs du progrès : ils apportent les moyens et l’expertise nécessaires à l’excellence.',
      'Nos salariés sont des partenaires, dans un environnement sûr et bienveillant où priment le travail d’équipe et l’égalité.',
      'La compétence est reconnue, avec des perspectives d’évolution sans limite — diriger est une responsabilité, non un privilège.',
      'Une vie décente pour les salariés, et des bénéfices justes pour les actionnaires.',
      'Formation, responsabilité sociale et pratiques durables, pour que fournisseurs et distributeurs y gagnent équitablement aussi.',
    ],
    closerHeading: 'Vous voulez voir comment nous travaillons avant d’acheter ?',
  },

  services: {
    eyebrow: 'Ce que nous faisons',
    title: 'Cultiver l’innovation, soutenir l’agriculture',
    lede: 'Smart Land se distingue par la diversité de son expertise et par une équipe solide et hautement qualifiée — des services rendus avec efficacité, professionnalisme et sur des bases scientifiques.',
    groups: [
      {
        audience: 'Pour les producteurs',
        title: 'Le produit et l’agronomie qui l’accompagne',
        items: [
          'Fourniture d’engrais, d’amendements et de pesticides agricoles',
          'Appui technique spécialisé pour les exploitations et les agriculteurs',
          'Élaboration des programmes de fertilisation et de protection par culture, et suivi de leur mise en œuvre tout au long de la saison',
          'Fabrication de produits spécialisés pour les grandes exploitations, formulés d’après les conditions de sol de l’exploitation',
        ],
      },
      {
        audience: 'Pour les marques et les distributeurs',
        title: 'La fabrication à façon',
        items: [
          'Production et conditionnement d’engrais pour des tiers',
          'Conception et création de produits en marque propre, y compris la conception et la production des emballages',
          'Production d’extraits végétaux pour des tiers',
        ],
      },
      {
        audience: 'Pour les partenaires de recherche',
        title: 'Travaux de laboratoire et de terrain',
        items: [
          'Réalisation d’analyses et d’essais de laboratoire pour des tiers',
          'Conception et développement d’essais au champ',
          'Participation à des recherches scientifiques avec les universités égyptiennes',
          'Collaboration scientifique avec des institutions internationales',
          'Financement d’idées innovantes et de travaux de recherche dans le domaine agricole',
        ],
      },
    ],
    closerHeading: 'Dites-nous ce que vous cultivez.',
    closerLede:
      'Envoyez une analyse de sol et la culture concernée, et nous reviendrons vers vous avec un programme — ou nous fabriquerons selon votre cahier des charges si la gamme ne le couvre pas.',
  },

  research: {
    eyebrow: '{labs} laboratoires · {researchers} chercheurs',
    title: 'Nous partons de là où le dernier chercheur s’est arrêté.',
    lede: 'Repartir de zéro est une perte de temps peu rationnelle. Nous avons donc adopté la stratégie de commencer là où d’autres se sont arrêtés — en nous appuyant sur l’Égypte et sur ses scientifiques, titulaires des plus hauts diplômes d’universités internationales.',
    whyEyebrow: 'Pourquoi cela compte',
    whyBody:
      'L’agriculture est essentielle à la vie humaine. L’objectif est d’aider l’Égypte à occuper une place respectée parmi les pays développés et à peser réellement sur l’amélioration de son économie — et il n’y a pas d’autre voie que la science, la connaissance et le recours à une technologie exclusivement égyptienne.',
    labs: [
      {
        name: 'Chimie',
        focus: 'La chimie des engrais et des pesticides.',
        work: [
          'Biostimulants naturels stables et bien conservés',
          'Biostimulants obtenus par voie chimique',
          'Mélanges d’engrais liquides de haute qualité pour la fertilisation foliaire',
          'Mélanges d’engrais de fond pour le sol',
          'Pesticides naturels de haute qualité',
          'Réalisation et interprétation des analyses chimiques nécessaires aux essais',
          'Produits ciblant des problèmes précis — salinité des sols, élimination des nématodes et cas semblables',
          'Analyses, conseils et mélanges sur mesure pour les grandes exploitations',
        ],
      },
      {
        name: 'Physiologie',
        focus: 'La physiologie des cultures économiques.',
        work: [
          'Orienter le service chimie sur les éléments dont la plante a besoin, et dans quelles proportions, à chaque stade',
          'Expliquer l’effet physiologique d’un traitement par un composé donné',
          'Conduire des essais physiologiques pour vérifier l’effet et mettre au point des solutions non conventionnelles',
          'Réaliser les tests physiologiques requis par les essais de laboratoire et de terrain',
          'Analyses et conseils aux grandes exploitations, conjointement avec la chimie',
        ],
      },
      {
        name: 'Extraits végétaux',
        focus: 'L’extraction à l’échelle du laboratoire et de l’industrie.',
        work: [
          'Préparer des extraits végétaux de haute qualité avec des équipements de laboratoire et industriels',
          'Séparer les substances actives des extraits végétaux et les concentrer en vue d’un usage précis',
        ],
      },
      {
        name: 'Microbiologie',
        focus: 'Les micro-organismes, comme intrant et comme cible.',
        work: [
          'Essais microbiologiques sur différents types d’échantillons',
          'Préparation de micro-organismes destinés aux mélanges d’engrais stimulant la croissance',
          'Préparation de micro-organismes pour extraire des substances actives contre des maladies précises',
        ],
      },
    ],
    papersEyebrow: 'Recherches publiées',
    papersHeading: 'Des travaux que nous avons signés.',
    papersLede:
      'Smart Land participe à des recherches scientifiques avec les universités égyptiennes, collabore avec des institutions internationales et finance des idées innovantes dans le domaine agricole.',
    papers: [
      'Évaluation de la composition chimique et de l’activité antioxydante de trois algues marines égyptiennes : Dictyota dichotoma, Turbinaria decurrens et Laurencia obtusa',
      'Effets de certains extraits végétaux, agents biologiques et composés organiques sur les moisissures Botrytis et Sclerotinia',
      'Effet de l’application foliaire de chitosane dissous dans différents acides organiques sur les isozymes, les profils protéiques et les caractéristiques physio-biochimiques de la tomate cultivée sous stress salin',
    ],
    teamEyebrow: 'L’équipe',
    teamHeading: 'Expertise, innovation, engagement.',
    teamBody:
      'Notre équipe allie une longue expérience à une innovation continue : ingénieurs agronomes, chercheurs et consultants apportent des solutions adossées aux technologies actuelles et à la recherche scientifique.',
    directorName: 'Dr Mohamed Ghobara',
    directorRole: 'Directeur de la recherche et du développement',
    hiringNote: 'Nous cherchons en permanence des talents pour la recherche.',
    hiringLink: 'Voir les postes ouverts',
  },

  careers: {
    eyebrow: 'Nous rejoindre',
    title: 'Recruter, c’est investir dans l’avenir.',
    lede: 'Nous croyons que les talents de haut niveau sont la pierre angulaire d’une marque mondiale. Si vous cherchez un environnement dynamique, consacré à des solutions agricoles qui améliorent la productivité et la durabilité, Smart Land est fait pour vous.',
    areasEyebrow: 'Nos recrutements',
    areasHeading: 'Quatre voies pour construire une carrière.',
    areasBody:
      'Ici, les salariés sont des partenaires — diriger est une responsabilité, non un privilège, et c’est la compétence qui vous porte. Nous investissons dans la formation, et ce n’est pas une formule.',
    areas: [
      { name: 'Recherche et développement', note: 'Chimie, physiologie végétale, extraction et microbiologie.' },
      { name: 'Agronomie et appui technique', note: 'Ingénieurs de terrain qui bâtissent et suivent les programmes de culture.' },
      { name: 'Production et qualité', note: 'Formulation, conditionnement et contrôle qualité à l’usine du 6-Octobre.' },
      { name: 'Ventes et distribution', note: 'Ventes régionales dans les zones agricoles d’Égypte.' },
    ],
    applyEyebrow: 'Comment postuler',
    applyHeading: 'Envoyez-nous votre CV.',
    applyBody:
      'Nous n’avons pas toujours un poste ouvert, mais nous lisons toujours ce qui nous arrive. Envoyez votre CV avec quelques lignes sur le travail que vous souhaitez faire.',
    applyCta: 'Envoyer votre CV',
  },

  contact: {
    eyebrow: 'Nous contacter',
    title: 'Dites-nous ce que vous cultivez.',
    lede: 'Envoyez une analyse de sol et la culture concernée : un agronome vous répondra avec un programme de fertilisation et de protection — généralement sous un jour ouvré.',
  },
};

const copy: Record<Locale, PageCopy> = { en, ar, fr };

export function getCopy(locale: Locale): PageCopy {
  return copy[locale] ?? en;
}

/** Fills `{products}` / `{labs}` style placeholders from a values object. */
export function fill(template: string, values: Record<string, string | number>): string {
  return template.replace(/\{(\w+)\}/g, (match, key) => String(values[key] ?? match));
}
