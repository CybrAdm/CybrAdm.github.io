// All text is [English, Arabic]. Facts come from Adam's CV and public GitHub repos.
const GH = 'https://github.com/CybrAdm/';
const EMAIL = 'adam.egy6@gmail.com';
const LINKEDIN = 'https://linkedin.com/in/adamahmed6';
const TODO = ['Needs one line from you', 'يحتاج سطرًا منك'];
const CODE = ['Code', 'الكود'];

const PROJECTS = [
  {id: 'cyber', name: 'CyberAware', lang: 'Python', date: ['Jul to Oct 2026', 'يوليو إلى أكتوبر 2026'], badge: ['live demo', 'تجربة حية'],
   sum: ['A web app for reporting cyber incidents and reviewing them in a sensible order.', 'تطبيق ويب للإبلاغ عن الحوادث الإلكترونية ومراجعتها بترتيب منطقي.'],
   more: ['The queue, stack, hash table and Quick Sort behind the review page are written from scratch.', 'الـ queue والـ stack والـ hash table والـ Quick Sort خلف صفحة المراجعة مكتوبة من الصفر.'],
   part: ['Team leader + the algorithms', 'قائد الفريق + الخوارزميات'],
   team: ['team of six', 'فريق من ستة'], stack: ['Python', 'Streamlit', 'pandas'], img: ['cyber-dashboard', 'cyber-review', 'cyber-home'],
   links: [[['Open the live demo', 'افتح التجربة الحية'], 'https://cyberaware.streamlit.app'], [CODE, GH + 'CyberAware']]},
  {id: 'college', name: 'College Management', lang: 'C++', date: ['Apr to Jul 2026', 'أبريل إلى يوليو 2026'], badge: ['released', 'متاح للتحميل'],
   sum: ['A Windows app for running a college: courses, grades, schedules and appointments.', 'تطبيق ويندوز لإدارة كلية: المقررات والدرجات والجداول والمواعيد.'],
   more: ['Students, staff and admins each get their own dashboard, and the app catches schedule conflicts.', 'لكل من الطلاب والموظفين والمديرين لوحة خاصة، والتطبيق يكتشف تعارض الجداول.'],
   part: ['Team leader + joining everyone’s code + a few of the parts', 'قائد الفريق + ربط كود الجميع + بعض الأجزاء'],
   team: ['team of seven', 'فريق من سبعة'], stack: ['C++', 'Qt'], img: ['college-grades', 'college-courses', 'college-login'],
   links: [[['Download for Windows', 'حمّل نسخة ويندوز'], GH + 'College-Management-System-GUI/releases/latest'], [CODE, GH + 'College-Management-System-GUI']]},
  {id: 'coursera', name: 'Coursera DB', lang: 'Java', date: ['Nov to Dec 2026', 'نوفمبر إلى ديسمبر 2026'], badge: ['20 tables', '20 جدولًا'],
   sum: ['The database behind a learning platform, from ER diagram to working Java code.', 'قاعدة بيانات لمنصة تعليمية، من مخطط ER إلى كود Java يعمل.'],
   more: ['20 tables with versioned SQL migrations, a stored procedure, a function and two kinds of view.', '20 جدولًا مع SQL migrations مرقّمة وstored procedure ودالة ونوعين من الـ views.'],
   part: ['Team leader + Flyway, update and delete, some of the ERD and schema', 'قائد الفريق + Flyway والتعديل والحذف وجزء من الـ ERD والـ schema'],
   team: ['team of eight', 'فريق من ثمانية'], stack: ['Java', 'PostgreSQL', 'Hibernate', 'Flyway'], img: ['coursera-erd'],
   links: [[CODE, GH + 'Coursera-DB']]},
  {id: 'floosy', name: 'Floosy', lang: 'Flutter', date: ['Aug to Sep 2026', 'أغسطس إلى سبتمبر 2026'], badge: ['ar + en', 'عربي + إنجليزي'],
   sum: ['A personal finance app with budgets, spending reports and cloud sync.', 'تطبيق لإدارة المصروفات الشخصية، بميزانيات وتقارير إنفاق ومزامنة سحابية.'],
   more: ['It works fully in Arabic and English, and warns you at 80% of your budget.', 'يعمل بالكامل بالعربية والإنجليزية، وينبهك عند 80% من ميزانيتك.'],
   part: ['Team leader', 'قائد الفريق'],
   team: ['training team', 'فريق تدريب'], stack: ['Flutter', 'Dart', 'Firebase'], img: ['floosy-home', 'floosy-reports', 'floosy-arabic'], tall: 1, tint: '#f2b522',
   links: [[CODE, GH + 'Floosy']]},
  {id: 'life', name: 'Life Expectancy', lang: 'Python', date: ['Dec 2026', 'ديسمبر 2026'], badge: ['R² 0.75', 'R² 0.75'],
   sum: ['What tracks a longer life? A statistical study of WHO data for 133 countries.', 'ما الذي يرتبط بعمر أطول؟ دراسة إحصائية لبيانات منظمة الصحة العالمية عن 133 دولة.'],
   more: ['Schooling came out as the strongest single variable. The final model reached a test R² of 0.75.', 'كانت سنوات الدراسة أقوى متغير منفرد، ووصل النموذج النهائي إلى R² قدره 0.75 على بيانات الاختبار.'],
   team: ['team of four', 'فريق من أربعة'], stack: ['Python', 'pandas', 'SciPy', 'scikit-learn'], img: ['life-regression', 'life-sampling'],
   part: ['Team leader + sampling distribution and confidence interval', 'قائد الفريق + توزيع العينات وفترة الثقة'],
   links: [[CODE, GH + 'Life-Expectancy-Analysis']]},
  {id: 'hub', name: 'Freelance Hub', lang: 'Python', date: ['Sep 2026', 'سبتمبر 2026'], badge: ['capstone', 'مشروع ختامي'],
   sum: ['A command-line marketplace: clients post projects and freelancers pick up matching work.', 'سوق عمل حر من سطر الأوامر: العميل ينشر مشروعًا والمستقل يختار ما يناسب مهاراته.'],
   more: ['It handles milestones, invoices with commission and partial payments. Samsung Innovation Campus capstone.', 'يدير المراحل والفواتير بالعمولة والدفعات الجزئية. مشروع ختامي في Samsung Innovation Campus.'],
   part: ['Team leader + core classes, project flow, invoices and payments', 'قائد الفريق + الكلاسات الأساسية ودورة المشروع والفواتير والدفعات'],
   team: ['SIC project', 'مشروع SIC'], stack: ['Python'], img: ['hub-invoice', 'hub-match'],
   links: [[CODE, GH + 'SIC-Freelance-Project-Hub']]},
  {id: 'bank', name: 'Smart Bank', lang: 'Python', date: ['Aug 2026', 'أغسطس 2026'], badge: ['cli', 'سطر أوامر'],
   sum: ['A command-line bank with accounts, transfers in three currencies and admin reports.', 'بنك من سطر الأوامر بحسابات وتحويلات بثلاث عملات وتقارير للمدير.'],
   more: ['It uses only the Python standard library. Samsung Innovation Campus team project.', 'يستخدم مكتبة Python القياسية فقط. مشروع جماعي في Samsung Innovation Campus.'],
   part: ['Team leader + deposit, withdraw, transfer', 'قائد الفريق + الإيداع والسحب والتحويل'],
   team: ['SIC team', 'فريق SIC'], stack: ['Python'], img: ['bank-deposit', 'bank-admin'],
   links: [[CODE, GH + 'SIC-Smart-Bank-System']]},
  {id: 'coffee', name: 'Coffee Shop', lang: 'Flutter', date: ['Aug 2026', 'أغسطس 2026'], badge: ['ui only', 'واجهة فقط'],
   sum: ['A coffee shop app interface built in Flutter from a Figma design.', 'واجهة تطبيق مقهى مبنية بـ Flutter من تصميم على Figma.'],
   more: ['Splash, login and home screens. Sign-in and ordering are not connected to a backend.', 'شاشات البداية والدخول والرئيسية. الدخول والطلب غير متصلين بخادم.'],
   team: ['solo', 'فردي'], stack: ['Flutter', 'Dart', 'Figma'], img: ['coffee-home', 'coffee-splash'], tall: 1, tint: '#c67c4e', framed: 1, solo: 1,
   links: [[CODE, GH + 'Coffee-Shop-Flutter']]},
  {id: 'quiz', name: 'Football Quiz', lang: 'Flutter', date: ['Aug 2026', 'أغسطس 2026'], badge: ['practice', 'تدريب'],
   sum: ['A ten-question football quiz, built to practise state management with Cubit.', 'اختبار كرة قدم من عشرة أسئلة، للتدرب على إدارة الحالة باستخدام Cubit.'],
   more: ['All the quiz logic lives in the Cubit, and the widgets only react to state.', 'منطق الاختبار كله داخل الـ Cubit، والـ widgets تستجيب للحالة فقط.'],
   team: ['solo', 'فردي'], stack: ['Flutter', 'Dart'], img: ['quiz-answer', 'quiz-question'], tall: 1, tint: '#6750a4', solo: 1,
   links: [[CODE, GH + 'Simple-Quiz-Flutter']]}
];

const SKILLS = [
  [['Programming Languages', 'لغات البرمجة'], [
    ['Python', ['A general-purpose language I use for web apps, command-line tools and data analysis.', 'لغة عامة أستخدمها لتطبيقات الويب وأدوات سطر الأوامر وتحليل البيانات.']],
    ['C++', ['A fast compiled language. I use it with Qt for desktop apps.', 'لغة سريعة أستخدمها مع Qt لتطبيقات سطح المكتب.']],
    ['Dart', ['The language behind Flutter, for mobile apps.', 'لغة Flutter لتطبيقات الموبايل.']],
    ['Java', ['A typed, object-oriented language. I use it with Hibernate.', 'لغة كائنية التوجه أستخدمها مع Hibernate.']]]],
  [['Frameworks', 'أطر العمل'], [
    ['Flutter', ['Builds one app for Android and iOS from the same code.', 'يبني تطبيقًا واحدًا لأندرويد وiOS من نفس الكود.']],
    ['Qt', ['A toolkit for desktop windows, forms and tables.', 'أدوات لبناء نوافذ سطح المكتب والنماذج والجداول.']],
    ['Streamlit', ['Turns Python scripts into web apps.', 'يحوّل سكربتات Python إلى تطبيقات ويب.']]]],
  [['Databases', 'قواعد البيانات'], [
    ['PostgreSQL', ['A relational database, with SQL migrations, functions and views.', 'قاعدة بيانات علائقية، مع SQL migrations ودوال وviews.']],
    ['Hibernate', ['Maps Java classes to database tables.', 'يربط أصناف Java بجداول قاعدة البيانات.']],
    ['Firebase', ['Cloud data and sync for mobile apps.', 'بيانات سحابية ومزامنة لتطبيقات الموبايل.']]]],
  [['Data Analysis', 'تحليل البيانات'], [
    ['pandas', ['Cleans, joins and summarises tables of data.', 'ينظف جداول البيانات ويدمجها ويلخصها.']],
    ['SciPy', ['Statistical tests and confidence intervals.', 'اختبارات إحصائية وفترات ثقة.']],
    ['scikit-learn', ['Trains and tests machine learning models.', 'يدرّب نماذج تعلم الآلة ويختبرها.']]]]
];

const QUIZ = [
  [['Which project sorts its reports with a hand-written Quick Sort?', 'أي مشروع يرتب البلاغات بـ Quick Sort مكتوب من الصفر؟'], ['Floosy', 'CyberAware', 'Coffee Shop', 'Coursera DB'], 1],
  [['How many tables does Coursera DB have?', 'كم جدولًا في Coursera DB؟'], ['8', '12', '20', '35'], 2],
  [['At what share of your budget does Floosy warn you?', 'عند أي نسبة من ميزانيتك ينبهك Floosy؟'], ['80%', '50%', '95%', '100%'], 0],
  [['Which app was built from a Figma design?', 'أي تطبيق بُني من تصميم على Figma؟'], ['Smart Bank', 'Life Expectancy', 'CyberAware', 'Coffee Shop'], 3],
  [['How many countries are in the Life Expectancy study?', 'كم دولة في دراسة Life Expectancy؟'], ['54', '133', '27', '193'], 1]
];

const ART_COLOURS = {college: {bg: '#1f5bd8', m: '#6f9cf7', k: '#0c2a74', p: '#eef4ff', x: '#ffb52e', ink: '#ffffff'}, floosy: {bg: '#f2b522', m: '#ffd976', k: '#5b3700', p: '#fffaf0', x: '#d5432c', ink: '#2b1a00'},
  hub: {bg: '#0f6b4f', m: '#5fd0a6', k: '#043525', p: '#eafff7', x: '#ffcf4d'}};
const ART = {
  college: () => `
    <circle cx="306" cy="104" r="70" fill="var(--x)"/>
    <path d="M200 46V8" stroke="var(--k)" stroke-width="6"/><path d="M203 8h44l-12 13 12 13h-44Z" fill="var(--x)"/>
    <rect x="80" y="132" width="240" height="116" fill="var(--k)"/>
    ${[0, 1, 2, 3, 4].map(i => `<rect x="${86 + i * 50}" y="138" width="28" height="108" fill="var(--p)"/><rect x="${104 + i * 50}" y="138" width="10" height="108" fill="var(--m)"/>`).join('')}
    <rect x="66" y="120" width="268" height="20" fill="var(--p)"/><path d="M54 122 200 40l146 82Z" fill="var(--p)"/><path d="M98 110 200 53l102 57Z" fill="var(--m)"/><circle cx="200" cy="90" r="13" fill="var(--k)"/>
    <rect x="66" y="246" width="268" height="18" fill="var(--p)"/><rect x="48" y="264" width="304" height="18" fill="var(--m)"/><rect x="30" y="282" width="340" height="18" fill="var(--k)"/>`,
  floosy: () => `
    ${[[118, 70, 40], [196, 46, 32]].map(([x, y, r]) => `<circle cx="${x + 6}" cy="${y + 6}" r="${r}" fill="var(--k)"/><circle cx="${x}" cy="${y}" r="${r}" fill="var(--p)"/><circle cx="${x}" cy="${y}" r="${r * .68}" fill="none" stroke="var(--x)" stroke-width="6"/>`).join('')}
    <rect x="206" y="64" width="130" height="120" rx="12" transform="rotate(9 270 120)" fill="var(--x)"/><rect x="206" y="88" width="130" height="20" transform="rotate(9 270 120)" fill="var(--k)"/>
    <path d="M52 132q0-24 24-24h232q24 0 24 24v12H52Z" fill="#8a5710"/>
    <rect x="52" y="124" width="296" height="170" rx="26" fill="var(--k)"/><path d="M76 142h248" stroke="var(--m)" stroke-width="4" stroke-dasharray="12 9"/><path d="M76 276h248" stroke="var(--m)" stroke-width="4" stroke-dasharray="12 9"/>
    <path d="M366 180h-78a29 29 0 0 0 0 58h78Z" fill="var(--p)"/><circle cx="292" cy="209" r="12" fill="var(--x)"/>`,
  hub: () => `
    <path d="M104 92h192M296 92v136H104" fill="none" stroke="var(--m)" stroke-width="9" stroke-linejoin="round" stroke-dasharray="4 18" stroke-linecap="round"/>
    ${[[44, 44], [236, 44], [236, 180], [44, 180]].map(([x, y]) => `<rect x="${x + 7}" y="${y + 9}" width="120" height="96" rx="16" fill="var(--k)"/><rect x="${x}" y="${y}" width="120" height="96" rx="16" fill="var(--p)"/>`).join('')}
    <rect x="66" y="68" width="76" height="12" rx="6" fill="var(--k)"/><rect x="66" y="90" width="56" height="9" rx="4.5" fill="var(--m)"/><rect x="66" y="108" width="66" height="9" rx="4.5" fill="var(--m)"/>
    <circle cx="296" cy="78" r="15" fill="var(--k)"/><path d="M268 124a28 24 0 0 1 56 0Z" fill="var(--k)"/>
    <path d="m270 228 18 18 34-38" fill="none" stroke="var(--x)" stroke-width="14" stroke-linecap="round" stroke-linejoin="round"/>
    <circle cx="104" cy="228" r="30" fill="var(--x)"/><path d="M104 210v36M94 236q10 8 20 0t-10-9-10-8 20-2" fill="none" stroke="var(--k)" stroke-width="6" stroke-linecap="round"/>`
};
