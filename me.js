// Adam's roles, certificates and activity, from his LinkedIn and GitHub profiles on 25 Dec 2026.
const STATE = {cyber: 'done', college: 'done', coursera: 'done', floosy: 'done', life: 'done', hub: 'done', bank: 'done', coffee: 'done', quiz: 'done'};
const FLOW = {
  cyber: [['Report', 'بلاغ'], ['Queue', 'Queue'], ['Quick Sort', 'Quick Sort'], ['Review', 'مراجعة'], ['Dashboard', 'لوحة المتابعة']],
  college: [['Log in', 'دخول'], ['Own dashboard', 'لوحة خاصة'], ['Courses, grades', 'مقررات ودرجات'], ['Schedule', 'جدول'], ['Conflict check', 'كشف التعارض']],
  coursera: [['ER diagram', 'مخطط ER'], ['SQL migrations', 'SQL migrations'], ['PostgreSQL', 'PostgreSQL'], ['Hibernate', 'Hibernate'], ['Java code', 'كود Java']],
  floosy: [['Add spending', 'تسجيل مصروف'], ['Budget', 'ميزانية'], ['Alert at 80%', 'تنبيه عند 80%'], ['Report', 'تقرير'], ['Cloud sync', 'مزامنة سحابية']],
  life: [['WHO data', 'بيانات WHO'], ['133 countries', '133 دولة'], ['Statistical tests', 'اختبارات إحصائية'], ['Model', 'نموذج'], ['R² 0.75', 'R² 0.75']],
  hub: [['Client posts', 'عميل ينشر'], ['Freelancer matches', 'مستقل مناسب'], ['Milestones', 'مراحل'], ['Invoice', 'فاتورة'], ['Payments', 'دفعات']],
  bank: [['Register', 'تسجيل'], ['Wallet', 'محفظة'], ['Transfer', 'تحويل'], ['History', 'سجل'], ['Admin report', 'تقرير المدير']],
  coffee: [['Figma design', 'تصميم Figma'], ['Splash', 'شاشة البداية'], ['Login', 'الدخول'], ['Home', 'الرئيسية']],
  quiz: [['Question', 'سؤال'], ['Cubit', 'Cubit'], ['New state', 'حالة جديدة'], ['Score', 'النتيجة']]
};

const KIND = {study: ['Study', 'دراسة', '#00baff'], work: ['Work', 'عمل', '#ffa23e'], train: ['Training', 'تدريب', '#a78bfa'], vol: ['Volunteering', 'تطوع', '#34d399']};
// from / to are [year, month]
const ROLES = [
  {id: 'school', kind: 'study', name: 'Future Language School', role: ['High school, Helwan', 'ثانوية، حلوان'], from: [2013, 9], to: [2025, 7], when: ['2013 – 2025', '2013 – 2025'], text: ['My school in Helwan, from the first year to the last.', 'مدرستي في حلوان من أول سنة إلى آخرها.']},
  {id: 'gamesmix', kind: 'vol', logo: 'gamesmix', name: 'Games Mix', role: ['Content writer and graphic designer', 'كاتب محتوى ومصمم جرافيك'], from: [2022, 9], to: [2023, 9], text: ['Wrote posts and designed graphics for the MobileMix page, about technology and digital content.', 'كتبت منشورات وصممت رسومات لصفحة MobileMix عن التكنولوجيا والمحتوى الرقمي.']},
  {id: 'gdsc', kind: 'vol', logo: 'gdg', name: 'Google DSC MTI', role: ['Public relations and web content', 'علاقات عامة ومحتوى الويب'], from: [2022, 11], to: [2024, 11], text: ['Wrote articles, posts and updates for the student club, and planned its online presence.', 'كتبت مقالات ومنشورات وأخبار النادي الطلابي، وخططت لحضوره على الإنترنت.']},
  {id: 'obm', kind: 'vol', logo: 'obm', name: 'OBM Education', role: ['Ambassador', 'سفير'], from: [2023, 3], to: [2024, 3], text: ['Ran information sessions and guided prospective students through the programs.', 'نظمت جلسات تعريفية وساعدت الطلاب الجدد على اختيار البرامج.']},
  {id: 'lochere', kind: 'work', logo: 'lochere', name: 'LocHere', role: ['Business development intern', 'متدرب تطوير أعمال'], from: [2023, 7], to: [2023, 10], text: ['Researched the market, tracked B2B leads in HubSpot and booked meetings with decision-makers. Remote.', 'بحثت في السوق وتابعت العملاء المحتملين على HubSpot ورتبت اجتماعات مع أصحاب القرار. عن بُعد.']},
  {id: 'zignition', kind: 'vol', logo: 'zignition', name: 'Z-ignition', role: ['Organization and logistics', 'تنظيم ولوجستيات'], from: [2023, 9], to: [2024, 9], text: ['Organization committee of a non-profit that promotes STEM among young people in Egypt.', 'لجنة التنظيم في مبادرة غير ربحية تنشر علوم STEM بين الشباب في مصر.']},
  {id: 'resala', kind: 'vol', logo: 'ruwad', name: 'Resala STEM', role: ['Volunteer', 'متطوع'], from: [2024, 6], to: [2025, 6], text: ['Charity and community work with Resala’s first branch for STEM high school students.', 'عمل خيري ومجتمعي مع أول فرع لرسالة لطلاب مدارس STEM الثانوية.']},
  {id: 'edrak', kind: 'vol', logo: 'edrak', name: 'Edrak Initiative', role: ['Public relations', 'علاقات عامة'], from: [2024, 7], to: [2025, 7], text: ['Helped shape the message, built media relationships and managed events.', 'شاركت في صياغة رسالة المبادرة وبناء علاقات إعلامية وإدارة الفعاليات.']},
  {id: 'asu', kind: 'study', logo: 'fcis', name: 'Ain Shams University', role: ['BSc in Software Engineering', 'بكالوريوس هندسة البرمجيات'], sub: ['Faculty of Computer and Information Sciences', 'كلية الحاسبات والمعلومات'], from: [2025, 8], to: [2029, 7], text: ['Faculty of Computer and Information Sciences. CGPA 3.65, with a team project in programming, databases and statistics.', 'كلية الحاسبات والمعلومات. معدل تراكمي 3.65، ومشروع جماعي في كل من البرمجة وقواعد البيانات والإحصاء.']},
  {id: 'uel', kind: 'study', logo: 'uel', name: 'University of East London', role: ['BSc in Software Engineering', 'بكالوريوس هندسة البرمجيات'], from: [2025, 8], to: [2029, 7], text: ['The British side of my degree, alongside Ain Shams.', 'الجانب البريطاني من دراستي، إلى جانب جامعة عين شمس.']},
  {id: 'sic', kind: 'train', logo: 'sic', name: 'Samsung Innovation Campus', role: ['Coding and Programming, Python', 'برمجة بلغة Python'], from: [2026, 7], to: [2026, 10], text: ['Accepted after an assessment and an interview. Built Smart Bank and Freelance Hub, then CyberAware as the graduation project.', 'قُبلت بعد اختبار ومقابلة. بنينا Smart Bank وFreelance Hub، ثم CyberAware كمشروع تخرج.']},
  {id: 'robotech', kind: 'train', logo: 'robotech', name: 'RoboTech ASU', role: ['Mobile development, Flutter', 'تطوير موبايل بـ Flutter'], from: [2026, 7], to: [2026, 8], text: ['Built Floosy with a team, and the Coffee Shop interface from a Figma design.', 'بنينا Floosy كفريق، وبنيت واجهة Coffee Shop من تصميم Figma.']},
  {id: 'techverse', kind: 'vol', logo: 'nextera', name: 'TechVerse IoT Challenge', role: ['Organizing team, NextEra Education', 'فريق التنظيم، NextEra Education'], from: [2026, 8], to: [2026, 8], text: ['Ran check-in, guided teams to their stations and the judging room, and helped with the closing ceremony.', 'توليت التسجيل وإرشاد الفرق إلى أماكنها وقاعة التحكيم، وساعدت في حفل الختام.']}
];
const CERTS = [
  {img: 'robotech', t: ['Mobile Development using Flutter', 'تطوير الموبايل باستخدام Flutter'], by: 'RoboTech ASU, 2026'},
  {card: 1, t: ['IELTS Academic', 'IELTS Academic'], by: 'IELTS, Sep 2026'},
  {img: 'zignition', t: ['Certificate of Appreciation', 'شهادة تقدير'], by: 'Z-ignition, Jul 2024'},
  {img: 'gdsc', t: ['Certificate of Appreciation', 'شهادة تقدير'], by: 'Google DSC MTI'}
];
// Adam's birth date as [year, month, day]. The age counter in the header runs from it.
const BORN = [2006, 6, 25];
const STORY = [
  [['The', 'البداية'], ['Beginning', ''], '💡', ['When I was 8 my dad was learning Visual Basic. I used to watch him, so I learned it with him. Then a bit of Python, a bit of C++.', 'وأنا عندي 8 سنين كنت بشوف والدي بيتعلم Visual Basic، فاتعلمتها معاه. وبعدها بدأت أتعلم شوية Python وشوية C++‎ وكده.']],
  [['Before', 'قبل'], ['College', 'الجامعة'], '🎒', ['At school I wrote posts and made graphics for Games Mix, and two months later I was in the Google student club at MTI as well. It ended up being six volunteer teams, three of them at the same time at one point. I didn’t do any programming in those.', 'في المدرسة كنت بكتب بوستات وبعمل تصميمات لـ Games Mix، وبعدها بشهرين دخلت نادي Google في MTI كمان. وفي الآخر بقوا ست فرق تطوع، وفي وقت كنت في تلاتة مع بعض. مكنتش ببرمج في ولا واحد فيهم.']]
];

// Each person read their line and agreed to it. If a line changes, set `ok: false` until they agree again; the card is then marked as a draft.
// `more` = how many other projects on this site they worked on with Adam.
const QUOTES = [
  {id: 'cyber', name: ['Noura Khaled', 'نورة خالد'], she: 1, ok: true, text: ['There were six of us on CyberAware and Adam was the leader. On the review page the admin can sort the reports by priority or by date. That part is his, the sorting, the search, all of it.', 'كنا ستة في CyberAware وآدم كان الليدر. في صفحة المراجعة الأدمن يقدر يرتب البلاغات بالأهم أو بالتاريخ، والجزء ده كله بتاعه، الترتيب والبحث وكل حاجة.']},
  {id: 'cyber', name: ['Habiba El-Gohary', 'حبيبة الجوهري'], she: 1, ok: true, text: ['I worked with Adam on CyberAware. He was the leader but he had his own part of the code too, the queue, the stack and the hash table. He wrote those from scratch.', 'اشتغلت مع آدم في CyberAware. هو كان الليدر بس كان ماسك جزء في الكود كمان، الـ queue والـ stack والـ hash table، وكتبهم من الصفر.']},
  {id: 'college', name: ['Yousef Allam', 'يوسف علام'], ok: true, text: ['I’ve done four projects with Adam and he was the leader in all of them. In the college one we were seven, and everyone’s code went to him. He put the pieces together until it was one app.', 'عملت مع آدم أربع مشاريع وكان الليدر فيهم كلهم. في مشروع الكلية كنا سبعة، وكود كل واحد كان بيروحله وهو يركبه على الباقي لحد ما بقى برنامج واحد.']},
  {id: 'coursera', name: ['Yousef Ehab', 'يوسف إيهاب'], more: 3, ok: true, text: ['We were eight on Coursera DB. Adam was the leader and he’s the one who added Flyway. On Life Expectancy I had the charts and the correlation, and he had the sampling and the confidence interval.', 'في Coursera DB كنا تمانية، وآدم كان الليدر وهو اللي ركب Flyway. وفي Life Expectancy أنا كنت ماسك الرسومات والـ correlation، وهو ماسك الـ sampling والـ confidence interval.']}
];

const MONTHS = [['Jan', 'يناير'], ['Feb', 'فبراير'], ['Mar', 'مارس'], ['Apr', 'أبريل'], ['May', 'مايو'], ['Jun', 'يونيو'], ['Jul', 'يوليو'], ['Aug', 'أغسطس'], ['Sep', 'سبتمبر'], ['Oct', 'أكتوبر'], ['Nov', 'نوفمبر'], ['Dec', 'ديسمبر']];
const FULL = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
// Milestones outside GitHub, by year and month
const MILES = {
  202610: [['Finished Samsung Innovation Campus with CyberAware', 'أنهيت Samsung Innovation Campus بمشروع CyberAware', 'sic']],
  202609: [['IELTS Academic, overall band 6.5', 'IELTS Academic بدرجة 6.5', 'ielts']],
  202608: [['Finished the RoboTech Flutter training', 'أنهيت تدريب Flutter مع RoboTech', 'robotech'], ['Helped run the TechVerse IoT challenge', 'شاركت في تنظيم تحدي TechVerse', 'nextera']],
  202607: [['Started at Samsung Innovation Campus', 'بدأت في Samsung Innovation Campus', 'sic'], ['Started the RoboTech Flutter training', 'بدأت تدريب Flutter مع RoboTech', 'robotech']]
};
// One real function from each repo, copied as it is: [file on GitHub, what it does, code]
const CODES = {
  cyber: ['CyberAware/blob/main/algorithms/search_and_sort.py', ["Sorts the incident reports. It recurses into the smaller half, so the call stack stays short.", "يرتب البلاغات، ويستدعي نفسه على النصف الأصغر ليبقى الـ call stack قصيرًا."], `def _quick_sort(pairs, low, high, stats):
    stats["recursive_calls"] += 1
    while low < high:
        pivot_index = _partition(pairs, low, high, stats)

        if pivot_index - low < high - pivot_index:
            _quick_sort(pairs, low, pivot_index - 1, stats)
            low = pivot_index + 1
        else:
            _quick_sort(pairs, pivot_index + 1, high, stats)
            high = pivot_index - 1`],
  college: ['College-Management-System-GUI/blob/master/Logic.cpp', ["Works out a student’s GPA, weighted by credit hours.", "يحسب المعدل التراكمي للطالب حسب الساعات المعتمدة."], `void calculateGPA(int stuIndex, AppData& d, bool showOutput) {
    float totalPoints = 0, totalCredits = 0;
    for (int i = 0; i < d.numOfCou; i++) {
        for (int j = 0; j < d.cou[i].studentCount; j++) {
            if (d.cou[i].enr.studentIndex[j] == stuIndex) {
                if (d.cou[i].enr.g[j].letter.isEmpty()) break;
                totalPoints  += getGradePoint(d.cou[i].enr.g[j].letter) * d.cou[i].creditHours;
                totalCredits += d.cou[i].creditHours;
            }
        }
    }
    if (totalCredits == 0) { d.stu[stuIndex].GPA = 0; return; }
    d.stu[stuIndex].GPA = totalPoints / totalCredits;
    getTotalMarks(stuIndex, d);
    getGPAletter(stuIndex, d);
    (void)showOutput;
}`],
  coursera: ['Coursera-DB/blob/main/src/main/resources/db/migration/V2__advanced_db_objects.sql', ["Applies a coupon to a course price, if the coupon hasn’t expired.", "يطبق كوبون الخصم على سعر الدورة إذا لم تنتهِ صلاحيته."], `IF p_coupon_code IS NOT NULL THEN
    SELECT discount_percent INTO v_discount
    FROM coupon
    WHERE code = p_coupon_code
      AND expiry_date >= CURRENT_DATE;

    IF v_discount IS NULL THEN
        v_discount := 0;
    END IF;
END IF;

RETURN ROUND(v_base_price * (1 - v_discount / 100.0), 2);`],
  floosy: ['Floosy/blob/main/lib/settings_page/cubit/settings_cubit.dart', ["Decides when to warn you: at 80% of the budget, and again when you pass it.", "يقرر متى ينبهك: عند 80% من الميزانية، ثم عند تجاوزها."], `void _emitState(double limit, double spent) {
  if (limit <= 0) {
    emit(BudgetNormal(budgetLimit: limit, spent: spent));
    return;
  }
  final ratio = spent / limit;
  if (ratio >= 1.0) {
    emit(BudgetExceeded(budgetLimit: limit, spent: spent));
  } else if (ratio >= warningThreshold) {
    emit(BudgetWarning(budgetLimit: limit, spent: spent));
  } else {
    emit(BudgetNormal(budgetLimit: limit, spent: spent));
  }
}`],
  life: ['Life-Expectancy-Analysis/blob/main/statistical_analysis.py', ["My part: a 95% confidence interval from a sample of 50 rows.", "الجزء الخاص بي: فترة ثقة 95% من عينة من 50 صفًا."], `sample_50 = df["Life expectancy"].sample(n=50, random_state=42)
n_est = len(sample_50)
x_bar = sample_50.mean()
s_est = sample_50.std(ddof=1)
se_est = s_est / np.sqrt(n_est)
t_crit = stats.t.ppf(0.975, df=n_est - 1)
margin_error = t_crit * se_est
ci_lower = x_bar - margin_error
ci_upper = x_bar + margin_error`],
  hub: ['SIC-Freelance-Project-Hub/blob/main/manager.py', ["Matches a freelancer to a project when they share at least one skill.", "يطابق المستقل مع المشروع إذا اشتركا في مهارة واحدة على الأقل."], `def freelancer_matches_project(freelancer, project):
    """A freelancer matches a project if the project has no specific
    skill requirements, or the freelancer has at least one of the
    required skills (case-insensitive)."""

    if not project.required_skills:
        return True

    freelancer_skills = {skill.lower() for skill in freelancer.skills}

    return any(
        required_skill.lower() in freelancer_skills
        for required_skill in project.required_skills
    )`],
  bank: ['SIC-Smart-Bank-System/blob/main/main.py', ["Upgrades an account to VIP when the balance is high enough.", "يرقّي الحساب إلى VIP عندما يكفي الرصيد."], `def checkVIPUpgrade(user):
    if (
        user["Account"]["Type"] == "Regular"
        and user["Wallet"]["Balance"] >= VIP_MIN_BALANCE
    ):
        user["Account"]["Type"] = "VIP"
        return True
    return False`],
  coffee: ['Coffee-Shop-Flutter/blob/main/lib/assest/screens/splashScreen.dart', ["The splash screen waits three seconds, then opens the login page.", "تنتظر شاشة البداية ثلاث ثوانٍ ثم تفتح صفحة الدخول."], `void initState() {
  super.initState();

  Timer(const Duration(seconds: 3), () {
    Navigator.pushReplacement(
      context,
      MaterialPageRoute(builder: (context) => const Login()),
    );
  });
}`],
  quiz: ['Simple-Quiz-Flutter/blob/main/lib/text_cubit/text_cubit.dart', ["Moves to the next question, or ends the quiz after the last one.", "ينتقل إلى السؤال التالي، أو ينهي الاختبار بعد آخر سؤال."], `nextQuestion()
{
  if(state.questionIndex < questions.length - 1)
  {
    emit(QuestionState(answerIndex: null, questionIndex: state.questionIndex + 1, score: state.score, status: state.status, isFinished: state.isFinished));
  }
  else
  {
    emit(QuestionState(answerIndex: null, questionIndex: state.questionIndex, score: state.score, status: state.status, isFinished: true));
  }
}`]
};
