// Translations object (keep exactly as you provided)
const translations = {
    uz: {
        'nav.home': 'Bosh sahifa',
        'nav.features': 'Imkoniyatlar',
        'nav.courses': 'Elite Kurslar',
        'nav.mentors': 'Mentorlar',
        'nav.pricing': 'Narxlar',
        'nav.login': 'Kirish',
        'nav.join': "Premium a'zo bo'lish",
        'hero.badge': 'PREMIUM EKSKLYUZIV',
        'hero.title1': 'Kelajakni',
        'hero.title2': 'Bugun Yarating',
        'hero.description': "Elite mentorlar bilan shaxsiy ta'lim. Real loyihalar. Premium sertifikatlar. Sizning IT karyerangiz uchun eng yaxshi yo'l.",
        'hero.stat1': "Premium O'quvchilar",
        'hero.stat2': 'Ishga joylashish %',
        'hero.stat3': 'Elite Mentorlar',
        'hero.startBtn': 'Hoziroq Boshlash',
        'hero.videoBtn': "Video Ko'rish",
        'features.label': 'NIMA UCHUN PREMIUM?',
        'features.title1': "Elite Ta'lim",
        'features.title2': 'Platformasi',
        'features.desc': "Eng yuqori sifatli ta'lim va professional o'sish imkoniyatlari",
        'features.feature1.title': 'Shaxsiy Mentor',
        'features.feature1.desc': "Har bir o'quvchiga alohida mentor. Sizning muvaffaqiyatingiz bizning maqsadimiz.",
        'features.feature2.title': 'Real Loyihalar',
        'features.feature2.desc': 'Top kompaniyalar bilan hamkorlikda haqiqiy loyihalar ustida ishlash imkoniyati.',
        'features.feature3.title': 'Premium Sertifikat',
        'features.feature3.desc': 'Xalqaro tan olingan sertifikatlar va kafolatlangan ishga joylashish.',
        'features.feature4.title': 'Global Networking',
        'features.feature4.desc': "Dunyo bo'ylab IT mutaxassislar jamoasiga qo'shiling va o'z tarmoqingizni kengaytiring.",
        'features.feature5.title': '24/7 Support',
        'features.feature5.desc': "Doimo sizning savollaringizga javob berishga tayyor professional jamoa.",
        'features.feature6.title': 'Karyera Markazi',
        'features.feature6.desc': "Resume yozish, intervyu tayyorlash va ish topishda to'liq qo'llab-quvvatlash.",
        'features.btn': 'Batafsil →',
        'courses.label': 'ELITE DASTURLAR',
        'courses.title1': 'Premium',
        'courses.title2': 'Kurslar',
        'courses.desc': "Eng so'nggi texnologiyalar va amaliy tajriba",
        'courses.filter.all': 'Hammasi',
        'courses.course1.badge': 'ПОПУЛЯР',
        'courses.course1.desc': 'React, Node.js, MongoDB va zamonaviy texnologiyalar bilan professional dasturchi bo\'ling.',
        'courses.course2.badge': 'YANGI',
        'courses.course2.desc': "Figma, Adobe XD va zamonaviy dizayn prinsiplari bilan professional dizayner bo'ling.",
        'courses.course2.feat1': 'Portfolio yaratish',
        'courses.course2.feat2': 'Top brands bilan ish',
        'courses.course3.desc': 'React Native va Flutter bilan iOS va Android uchun ilovalar yarating.',
        'courses.course4.desc': 'Python, TensorFlow va AI texnologiyalari bilan kelajak kasbini egallang.',
        'courses.features.mentor': 'Shaxsiy mentor',
        'courses.features.projects': 'Real loyihalar',
        'courses.features.job': 'Ishga joylashish',
        'courses.months': 'oy',
        'courses.enrollBtn': 'Yozilish →',
        'mentors.label': 'BIZNING JAMOA',
        'mentors.title1': 'Elite',
        'mentors.title2': 'Mentorlar',
        'mentors.desc': "Dunyo darajasidagi mutaxassislar sizga o'rgatadi",
        'mentors.topMentor': 'Top Mentor',
        'mentors.experience': 'yil tajriba',
        'mentors.students': "o'quvchi",
        'mentors.profileBtn': 'Profil →',
        'pricing.label': 'NARXLAR',
        'pricing.title1': "O'zingizga Mos",
        'pricing.title2': 'Rejani Tanlang',
        'pricing.desc': "Har qanday budjet uchun flexible to'lov rejalari",
        'pricing.month': '/oy',
        'pricing.plan1.desc': "Boshlang'ich darajadagilar uchun",
        'pricing.plan1.feat1': '1 ta kurs',
        'pricing.plan1.feat2': 'Guruh darslari',
        'pricing.plan1.feat3': 'Videodarslar',
        'pricing.plan1.feat5': 'Shaxsiy mentor',
        'pricing.plan1.feat6': 'Real loyihalar',
        'pricing.plan2.popular': 'ENG MASHHUR',
        'pricing.plan2.desc': 'Professional rivojlanish uchun',
        'pricing.plan2.feat1': '3 ta kurs',
        'pricing.plan2.feat2': 'Shaxsiy mentor',
        'pricing.plan2.feat3': 'Real loyihalar',
        'pricing.plan2.feat5': 'Portfolio yaratish',
        'pricing.plan2.feat6': 'Sertifikat',
        'pricing.plan3.desc': 'Katta jamoalar uchun',
        'pricing.plan3.feat1': 'Cheksiz kurslar',
        'pricing.plan3.feat2': 'Maxsus mentorlar',
        'pricing.plan3.feat3': 'Kompaniya loyihalari',
        'pricing.plan3.feat5': 'Karyera coaching',
        'pricing.plan3.feat6': 'Ishga joylashish kafolati',
        'pricing.selectBtn': 'Tanlash',
        'pricing.contactBtn': 'Aloqa',
        'cta.title': 'Kelajakni Bugun Boshlang',
        'cta.desc': 'Premium IT Academy bilan professional IT mutaxassis bo\'ling',
        'cta.btn': 'Bepul Konsultatsiya',
        'footer.tagline': "Elite ta'lim platformasi. Professional karyera uchun eng yaxshi tanlov.",
        'footer.courses.title': 'Kurslar',
        'footer.company.title': 'Kompaniya',
        'footer.company.about': 'Biz haqimizda',
        'footer.company.mentors': 'Mentorlar',
        'footer.company.career': 'Karyera',
        'footer.company.blog': 'Blog',
        'footer.contact.title': "Bog'lanish",
        'footer.contact.address': "Toshkent, O'zbekiston",
        'footer.copyright': '© 2024 Premium IT Academy. Barcha huquqlar himoyalangan.',
        'footer.privacy': 'Maxfiylik siyosati',
        'footer.terms': 'Foydalanish shartlari',
        'modal.submitBtn': 'Yuborish',
        'notification.success': "Ariza muvaffaqiyatli yuborildi! Tez orada siz bilan bog'lanamiz.",
        'notification.langChanged': "Til O'Zga o'zgartirildi"
    },
    ru: {
        'nav.home': 'Главная',
        'nav.features': 'Возможности',
        'nav.courses': 'Элитные Курсы',
        'nav.mentors': 'Менторы',
        'nav.pricing': 'Цены',
        'nav.login': 'Войти',
        'nav.join': 'Стать Premium',
        'hero.badge': 'ПРЕМИУМ ЭКСКЛЮЗИВ',
        'hero.title1': 'Создавайте',
        'hero.title2': 'Будущее Сегодня',
        'hero.description': 'Персональное обучение с элитными менторами. Реальные проекты. Премиум сертификаты. Лучший путь для вашей IT карьеры.',
        'hero.stat1': 'Премиум Студентов',
        'hero.stat2': 'Трудоустройство %',
        'hero.stat3': 'Элитных Менторов',
        'hero.startBtn': 'Начать Сейчас',
        'hero.videoBtn': 'Смотреть Видео',
        'features.label': 'ПОЧЕМУ ПРЕМИУМ?',
        'features.title1': 'Элитная',
        'features.title2': 'Платформа Обучения',
        'features.desc': 'Образование высочайшего качества и возможности профессионального роста',
        'features.feature1.title': 'Личный Ментор',
        'features.feature1.desc': 'Отдельный ментор для каждого студента. Ваш успех - наша цель.',
        'features.feature2.title': 'Реальные Проекты',
        'features.feature2.desc': 'Возможность работы над реальными проектами в партнерстве с топовыми компаниями.',
        'features.feature3.title': 'Премиум Сертификат',
        'features.feature3.desc': 'Международно признанные сертификаты и гарантированное трудоустройство.',
        'features.feature4.title': 'Глобальный Нетворкинг',
        'features.feature4.desc': 'Присоединяйтесь к сообществу IT специалистов по всему миру и расширяйте свою сеть.',
        'features.feature5.title': 'Поддержка 24/7',
        'features.feature5.desc': 'Профессиональная команда всегда готова ответить на ваши вопросы.',
        'features.feature6.title': 'Карьерный Центр',
        'features.feature6.desc': 'Полная поддержка в написании резюме, подготовке к собеседованиям и поиске работы.',
        'features.btn': 'Подробнее →',
        'courses.label': 'ЭЛИТНЫЕ ПРОГРАММЫ',
        'courses.title1': 'Премиум',
        'courses.title2': 'Курсы',
        'courses.desc': 'Новейшие технологии и практический опыт',
        'courses.filter.all': 'Все',
        'courses.course1.badge': 'ПОПУЛЯРНЫЙ',
        'courses.course1.desc': 'Станьте профессиональным разработчиком с React, Node.js, MongoDB и современными технологиями.',
        'courses.course2.badge': 'НОВЫЙ',
        'courses.course2.desc': 'Станьте профессиональным дизайнером с Figma, Adobe XD и современными принципами дизайна.',
        'courses.course2.feat1': 'Создание портфолио',
        'courses.course2.feat2': 'Работа с топ брендами',
        'courses.course3.desc': 'Создавайте приложения для iOS и Android с React Native и Flutter.',
        'courses.course4.desc': 'Освойте профессию будущего с Python, TensorFlow и технологиями AI.',
        'courses.features.mentor': 'Личный ментор',
        'courses.features.projects': 'Реальные проекты',
        'courses.features.job': 'Трудоустройство',
        'courses.months': 'мес',
        'courses.enrollBtn': 'Записаться →',
        'mentors.label': 'НАША КОМАНДА',
        'mentors.title1': 'Элитные',
        'mentors.title2': 'Менторы',
        'mentors.desc': 'Специалисты мирового уровня обучат вас',
        'mentors.topMentor': 'Топ Ментор',
        'mentors.experience': 'лет опыта',
        'mentors.students': 'студентов',
        'mentors.profileBtn': 'Профиль →',
        'pricing.label': 'ЦЕНЫ',
        'pricing.title1': 'Выберите',
        'pricing.title2': 'Подходящий План',
        'pricing.desc': 'Гибкие планы оплаты для любого бюджета',
        'pricing.month': '/мес',
        'pricing.plan1.desc': 'Для начинающих',
        'pricing.plan1.feat1': '1 курс',
        'pricing.plan1.feat2': 'Групповые занятия',
        'pricing.plan1.feat3': 'Видеоуроки',
        'pricing.plan1.feat5': 'Личный ментор',
        'pricing.plan1.feat6': 'Реальные проекты',
        'pricing.plan2.popular': 'САМЫЙ ПОПУЛЯРНЫЙ',
        'pricing.plan2.desc': 'Для профессионального развития',
        'pricing.plan2.feat1': '3 курса',
        'pricing.plan2.feat2': 'Личный ментор',
        'pricing.plan2.feat3': 'Реальные проекты',
        'pricing.plan2.feat5': 'Создание портфолио',
        'pricing.plan2.feat6': 'Сертификат',
        'pricing.plan3.desc': 'Для больших команд',
        'pricing.plan3.feat1': 'Безлимитные курсы',
        'pricing.plan3.feat2': 'Специальные менторы',
        'pricing.plan3.feat3': 'Корпоративные проекты',
        'pricing.plan3.feat5': 'Карьерный коучинг',
        'pricing.plan3.feat6': 'Гарантия трудоустройства',
        'pricing.selectBtn': 'Выбрать',
        'pricing.contactBtn': 'Связаться',
        'cta.title': 'Начните Будущее Сегодня',
        'cta.desc': 'Станьте профессиональным IT специалистом с Premium IT Academy',
        'cta.btn': 'Бесплатная Консультация',
        'footer.tagline': 'Элитная платформа обучения. Лучший выбор для профессиональной карьеры.',
        'footer.courses.title': 'Курсы',
        'footer.company.title': 'Компания',
        'footer.company.about': 'О нас',
        'footer.company.mentors': 'Менторы',
        'footer.company.career': 'Карьера',
        'footer.company.blog': 'Блог',
        'footer.contact.title': 'Контакты',
        'footer.contact.address': 'Ташкент, Узбекистан',
        'footer.copyright': '© 2024 Premium IT Academy. Все права защищены.',
        'footer.privacy': 'Политика конфиденциальности',
        'footer.terms': 'Условия использования',
        'modal.submitBtn': 'Отправить',
        'notification.success': 'Заявка успешно отправлена! Мы свяжемся с вами в ближайшее время.',
        'notification.langChanged': 'Язык изменён на РУ'
    },
    en: {
        'nav.home': 'Home',
        'nav.features': 'Features',
        'nav.courses': 'Elite Courses',
        'nav.mentors': 'Mentors',
        'nav.pricing': 'Pricing',
        'nav.login': 'Login',
        'nav.join': 'Join Premium',
        'hero.badge': 'PREMIUM EXCLUSIVE',
        'hero.title1': 'Create',
        'hero.title2': 'The Future Today',
        'hero.description': 'Personal training with elite mentors. Real projects. Premium certificates. The best path for your IT career.',
        'hero.stat1': 'Premium Students',
        'hero.stat2': 'Employment Rate %',
        'hero.stat3': 'Elite Mentors',
        'hero.startBtn': 'Start Now',
        'hero.videoBtn': 'Watch Video',
        'features.label': 'WHY PREMIUM?',
        'features.title1': 'Elite Learning',
        'features.title2': 'Platform',
        'features.desc': 'Highest quality education and professional growth opportunities',
        'features.feature1.title': 'Personal Mentor',
        'features.feature1.desc': 'Individual mentor for each student. Your success is our goal.',
        'features.feature2.title': 'Real Projects',
        'features.feature2.desc': 'Opportunity to work on real projects in partnership with top companies.',
        'features.feature3.title': 'Premium Certificate',
        'features.feature3.desc': 'Internationally recognized certificates and guaranteed employment.',
        'features.feature4.title': 'Global Networking',
        'features.feature4.desc': 'Join the IT professionals community worldwide and expand your network.',
        'features.feature5.title': '24/7 Support',
        'features.feature5.desc': 'Professional team always ready to answer your questions.',
        'features.feature6.title': 'Career Center',
        'features.feature6.desc': 'Full support in resume writing, interview preparation and job search.',
        'features.btn': 'Learn More →',
        'courses.label': 'ELITE PROGRAMS',
        'courses.title1': 'Premium',
        'courses.title2': 'Courses',
        'courses.desc': 'Latest technologies and practical experience',
        'courses.filter.all': 'All',
        'courses.course1.badge': 'POPULAR',
        'courses.course1.desc': 'Become a professional developer with React, Node.js, MongoDB and modern technologies.',
        'courses.course2.badge': 'NEW',
        'courses.course2.desc': 'Become a professional designer with Figma, Adobe XD and modern design principles.',
        'courses.course2.feat1': 'Portfolio creation',
        'courses.course2.feat2': 'Work with top brands',
        'courses.course3.desc': 'Create apps for iOS and Android with React Native and Flutter.',
        'courses.course4.desc': 'Master the career of the future with Python, TensorFlow and AI technologies.',
        'courses.features.mentor': 'Personal mentor',
        'courses.features.projects': 'Real projects',
        'courses.features.job': 'Job placement',
        'courses.months': 'months',
        'courses.enrollBtn': 'Enroll →',
        'mentors.label': 'OUR TEAM',
        'mentors.title1': 'Elite',
        'mentors.title2': 'Mentors',
        'mentors.desc': 'World-class experts will teach you',
        'mentors.topMentor': 'Top Mentor',
        'mentors.experience': 'years experience',
        'mentors.students': 'students',
        'mentors.profileBtn': 'Profile →',
        'pricing.label': 'PRICING',
        'pricing.title1': 'Choose Your',
        'pricing.title2': 'Perfect Plan',
        'pricing.desc': 'Flexible payment plans for any budget',
        'pricing.month': '/month',
        'pricing.plan1.desc': 'For beginners',
        'pricing.plan1.feat1': '1 course',
        'pricing.plan1.feat2': 'Group classes',
        'pricing.plan1.feat3': 'Video lessons',
        'pricing.plan1.feat5': 'Personal mentor',
        'pricing.plan1.feat6': 'Real projects',
        'pricing.plan2.popular': 'MOST POPULAR',
        'pricing.plan2.desc': 'For professional development',
        'pricing.plan2.feat1': '3 courses',
        'pricing.plan2.feat2': 'Personal mentor',
        'pricing.plan2.feat3': 'Real projects',
        'pricing.plan2.feat5': 'Portfolio creation',
        'pricing.plan2.feat6': 'Certificate',
        'pricing.plan3.desc': 'For large teams',
        'pricing.plan3.feat1': 'Unlimited courses',
        'pricing.plan3.feat2': 'Special mentors',
        'pricing.plan3.feat3': 'Corporate projects',
        'pricing.plan3.feat5': 'Career coaching',
        'pricing.plan3.feat6': 'Employment guarantee',
        'pricing.selectBtn': 'Select',
        'pricing.contactBtn': 'Contact',
        'cta.title': 'Start The Future Today',
        'cta.desc': 'Become a professional IT specialist with Premium IT Academy',
        'cta.btn': 'Free Consultation',
        'footer.tagline': 'Elite learning platform. The best choice for a professional career.',
        'footer.courses.title': 'Courses',
        'footer.company.title': 'Company',
        'footer.company.about': 'About Us',
        'footer.company.mentors': 'Mentors',
        'footer.company.career': 'Career',
        'footer.company.blog': 'Blog',
        'footer.contact.title': 'Contact',
        'footer.contact.address': 'Tashkent, Uzbekistan',
        'footer.copyright': '© 2024 Premium IT Academy. All rights reserved.',
        'footer.privacy': 'Privacy Policy',
        'footer.terms': 'Terms of Use',
        'modal.submitBtn': 'Submit',
        'notification.success': 'Application sent successfully! We will contact you soon.',
        'notification.langChanged': 'Language changed to EN'
    }
};

// Current language (mutable)
let currentLang = 'uz';

// Translate function
function translatePage(lang) {
    currentLang = lang;
    const elements = document.querySelectorAll('[data-i18n]');
    
    elements.forEach(element => {
        const key = element.getAttribute('data-i18n');
        if (translations[lang] && translations[lang][key]) {
            element.textContent = translations[lang][key];
        }
    });
}

// Theme Toggle
const themeToggle = document.getElementById('themeToggle');
const html = document.documentElement;
const themeIcon = document.querySelector('.theme-icon');

async function loadTheme() {
    try {
        const result = await window.storage.get('theme');
        const savedTheme = result ? result.value : 'dark';
        html.setAttribute('data-theme', savedTheme);
        updateThemeIcon(savedTheme);
    } catch (error) {
        html.setAttribute('data-theme', 'dark');
        updateThemeIcon('dark');
    }
}

loadTheme();

themeToggle.addEventListener('click', async () => {
    const currentTheme = html.getAttribute('data-theme');
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
    html.setAttribute('data-theme', newTheme);
    try {
        await window.storage.set('theme', newTheme);
    } catch (error) {
        console.error('Failed to save theme:', error);
    }
    updateThemeIcon(newTheme);
});

function updateThemeIcon(theme) {
    themeIcon.textContent = theme === 'dark' ? '🌙' : '☀️';
}

// Language Selector
const langSelector = document.querySelector('.lang-selector');

async function loadLanguage() {
    try {
        const result = await window.storage.get('language');
        const savedLang = result ? result.value : 'uz';
        langSelector.value = savedLang;
        translatePage(savedLang);
    } catch (error) {
        langSelector.value = 'uz';
        translatePage('uz');
    }
}

loadLanguage();

langSelector.addEventListener('change', async (e) => {
    const selectedLang = e.target.value;
    try {
        await window.storage.set('language', selectedLang);
        translatePage(selectedLang);
        
        const langNames = { uz: "O'Z", ru: 'RU', en: 'EN' };
        showNotification(translations[selectedLang]['notification.langChanged'] || `Til ${langNames[selectedLang]}ga o'zgartirildi`);
    } catch (error) {
        console.error('Failed to save language:', error);
    }
});

// Allow clicking the same option to re-trigger translations/notification
langSelector.addEventListener('click', (e) => {
    const selectedLang = langSelector.value || 'uz';
    translatePage(selectedLang);
});

// Particles Background
function createParticles() {
    const particlesContainer = document.getElementById('particles');
    const particleCount = 50;
    
    for (let i = 0; i < particleCount; i++) {
        const particle = document.createElement('div');
        particle.className = 'particle';
        particle.style.left = Math.random() * 100 + '%';
        particle.style.top = Math.random() * 100 + '%';
        particle.style.animationDelay = Math.random() * 20 + 's';
        particle.style.animationDuration = (15 + Math.random() * 10) + 's';
        particlesContainer.appendChild(particle);
    }
}

createParticles();

// Smooth Scroll
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    });
});

// Active Nav Link
const navLinks = document.querySelectorAll('.nav-link');
const sections = document.querySelectorAll('section[id]');

window.addEventListener('scroll', () => {
    let current = '';
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (pageYOffset >= sectionTop - 200) {
            current = section.getAttribute('id');
        }
    });
    
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${current}`) {
            link.classList.add('active');
        }
    });
});

// Navbar Scroll Effect
const nav = document.querySelector('.premium-nav');
window.addEventListener('scroll', () => {
    if (window.scrollY > 100) {
        nav.classList.add('scrolled');
    } else {
        nav.classList.remove('scrolled');
    }
});

// Counter Animation
function animateCounter(element) {
    const target = parseInt(element.getAttribute('data-target'));
    const duration = 2000;
    const increment = target / (duration / 16);
    let current = 0;

    const updateCounter = () => {
        current += increment;
        if (current < target) {
            element.textContent = Math.floor(current).toLocaleString();
            requestAnimationFrame(updateCounter);
        } else {
            element.textContent = target.toLocaleString() + (target >= 10 ? '+' : '%');
        }
    };
    updateCounter();
}

// Intersection Observer for Animations
const observerOptions = {
    threshold: 0.2,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            if (entry.target.classList.contains('stat-number')) {
                animateCounter(entry.target);
            }
            entry.target.classList.add('visible');
        }
    });
}, observerOptions);

// Observe all animated elements
document.querySelectorAll('.card-animate, .stat-number').forEach(el => {
    observer.observe(el);
});

// Course Filter
const filterBtns = document.querySelectorAll('.filter-btn');
const courseCards = document.querySelectorAll('.course-card');

filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        const filter = btn.getAttribute('data-filter');
        
        filterBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        
        courseCards.forEach(card => {
            const category = card.getAttribute('data-category');
            
            if (filter === 'all' || category === filter) {
                card.style.display = 'block';
                card.style.animation = 'fade-in 0.5s ease-out';
            } else {
                card.style.display = 'none';
            }
        });
    });
});

// Modal Functions
const modal = document.getElementById('modal');
const modalTitle = document.getElementById('modalTitle');
const modalText = document.getElementById('modalText');
const modalBtn = document.getElementById('modalBtn');
const modalClose = document.getElementById('modalClose');

function openModal(title, text, buttonText) {
    modalTitle.textContent = title;
    modalText.textContent = text;
    modalBtn.textContent = buttonText || translations[currentLang]['modal.submitBtn'];
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
    modal.setAttribute('aria-hidden', 'false');
}

function closeModal() {
    modal.classList.remove('active');
    document.body.style.overflow = 'auto';
    modal.setAttribute('aria-hidden', 'true');
}

modalClose.addEventListener('click', closeModal);
document.querySelector('.modal-overlay').addEventListener('click', closeModal);

// Button Actions - Login
document.getElementById('loginBtn').addEventListener('click', () => {
    const titles = {
        uz: 'Tizimga Kirish',
        ru: 'Вход в Систему',
        en: 'Login'
    };
    const texts = {
        uz: 'Premium IT Academy platformasiga kirish uchun elektron pochta va parolingizni kiriting.',
        ru: 'Введите свой email и пароль для входа на платформу Premium IT Academy.',
        en: 'Enter your email and password to login to Premium IT Academy platform.'
    };
    const buttons = {
        uz: 'Kirish',
        ru: 'Войти',
        en: 'Login'
    };
    openModal(titles[currentLang], texts[currentLang], buttons[currentLang]);
});

// Button Actions - Join Premium
document.getElementById('joinBtn').addEventListener('click', () => {
    const titles = {
        uz: "👑 Premium A'zo Bo'lish",
        ru: '👑 Стать Premium Членом',
        en: '👑 Join Premium'
    };
    const texts = {
        uz: "Premium a'zolik bilan barcha elite kurslarga, shaxsiy mentorlarga va eksklyuziv imkoniyatlarga ega bo'ling. Bizning menejerlarimiz siz bilan bog'lanadi.",
        ru: 'С премиум членством получите доступ ко всем элитным курсам, личным менторам и эксклюзивным возможностям. Наши менеджеры свяжутся с вами.',
        en: 'With premium membership get access to all elite courses, personal mentors and exclusive opportunities. Our managers will contact you.'
    };
    openModal(titles[currentLang], texts[currentLang]);
});

// Button Actions - Start Now
document.getElementById('startBtn').addEventListener('click', () => {
    const titles = {
        uz: '🚀 Hoziroq Boshlash',
        ru: '🚀 Начать Сейчас',
        en: '🚀 Start Now'
    };
    const texts = {
        uz: "Karyerangizni bugundan boshlang! O'zingizga mos kursni tanlang va professional IT mutaxassis bo'ling.",
        ru: 'Начните свою карьеру сегодня! Выберите подходящий курс и станьте профессиональным IT специалистом.',
        en: 'Start your career today! Choose the right course and become a professional IT specialist.'
    };
    openModal(titles[currentLang], texts[currentLang]);
});

// Button Actions - Video
document.getElementById('videoBtn').addEventListener('click', () => {
    const titles = {
        uz: '📹 Premium IT Academy',
        ru: '📹 Premium IT Academy',
        en: '📹 Premium IT Academy'
    };
    const texts = {
        uz: "Platformamiz haqida batafsil video ko'ring va bizning o'quvchilarimizning muvaffaqiyat hikoyalari bilan tanishing.",
        ru: 'Посмотрите подробное видео о нашей платформе и познакомьтесь с историями успеха наших студентов.',
        en: 'Watch a detailed video about our platform and get acquainted with the success stories of our students.'
    };
    const buttons = {
        uz: "Videoni Ko'rish",
        ru: 'Смотреть Видео',
        en: 'Watch Video'
    };
    openModal(titles[currentLang], texts[currentLang], buttons[currentLang]);
});

// Button Actions - CTA
document.getElementById('ctaBtn').addEventListener('click', () => {
    const titles = {
        uz: '💬 Bepul Konsultatsiya',
        ru: '💬 Бесплатная Консультация',
        en: '💬 Free Consultation'
    };
    const texts = {
        uz: "Bizning mutaxassislarimiz sizga bepul konsultatsiya berishadi. O'zingizga mos kursni tanlashda yordam beramiz.",
        ru: 'Наши специалисты предоставят вам бесплатную консультацию. Поможем выбрать подходящий курс.',
        en: 'Our specialists will provide you with a free consultation. We will help you choose the right course.'
    };
    const buttons = {
        uz: 'Konsultatsiya Olish',
        ru: 'Получить Консультацию',
        en: 'Get Consultation'
    };
    openModal(titles[currentLang], texts[currentLang], buttons[currentLang]);
});

// Feature Buttons
document.querySelectorAll('.feature-btn').forEach(btn => {
    btn.addEventListener('click', () => {
        const titles = {
            uz: '✨ Premium Xizmat',
            ru: '✨ Премиум Услуга',
            en: '✨ Premium Service'
        };
        const texts = {
            uz: "Ushbu xizmat haqida batafsil ma'lumot olish uchun bizning menejerlarimiz bilan bog'laning.",
            ru: 'Для получения подробной информации об этой услуге свяжитесь с нашими менеджерами.',
            en: 'For detailed information about this service, contact our managers.'
        };
        const buttons = {
            uz: "Bog'lanish",
            ru: 'Связаться',
            en: 'Contact'
        };
        openModal(titles[currentLang], texts[currentLang], buttons[currentLang]);
    });
});

// Course Enrollment Buttons
document.querySelectorAll('.course-card .btn-premium').forEach(btn => {
    btn.addEventListener('click', () => {
        const titles = {
            uz: '📚 Kursga Yozilish',
            ru: '📚 Записаться на Курс',
            en: '📚 Course Enrollment'
        };
        const texts = {
            uz: "Ushbu kursga yozilish uchun ariza qoldiring. Bizning menejerlarimiz tez orada siz bilan bog'lanadi va barcha ma'lumotlarni taqdim etadi.",
            ru: 'Оставьте заявку для записи на этот курс. Наши менеджеры скоро свяжутся с вами и предоставят всю информацию.',
            en: 'Submit an application to enroll in this course. Our managers will contact you soon and provide all the information.'
        };
        openModal(titles[currentLang], texts[currentLang]);
    });
});

// Mentor Profile Buttons
document.querySelectorAll('.mentor-card .btn-outline').forEach(btn => {
    btn.addEventListener('click', () => {
        const titles = {
            uz: '👨‍💼 Mentor Profili',
            ru: '👨‍💼 Профиль Ментора',
            en: '👨‍💼 Mentor Profile'
        };
        const texts = {
            uz: 'Mentor bilan tanishish va shaxsiy konsultatsiya olish uchun ariza qoldiring.',
            ru: 'Оставьте заявку для знакомства с ментором и получения личной консультации.',
            en: 'Submit an application to meet the mentor and get a personal consultation.'
        };
        const buttons = {
            uz: 'Uchrashuv Belgilash',
            ru: 'Назначить Встречу',
            en: 'Schedule Meeting'
        };
        openModal(titles[currentLang], texts[currentLang], buttons[currentLang]);
    });
});

// Pricing Plan Buttons
document.querySelectorAll('.pricing-card .btn-premium, .pricing-card .btn-outline').forEach(btn => {
    btn.addEventListener('click', () => {
        const plan = btn.getAttribute('data-plan');
        const planNames = {
            starter: 'Starter',
            premium: 'Premium',
            enterprise: 'Enterprise'
        };
        
        const titles = {
            uz: `💎 ${planNames[plan]} Rejasi`,
            ru: `💎 План ${planNames[plan]}`,
            en: `💎 ${planNames[plan]} Plan`
        };
        const texts = {
            uz: `${planNames[plan]} rejasini tanlash uchun ariza qoldiring. Bizning menejerlarimiz barcha to'lov variantlarini tushuntirib berishadi.`,
            ru: `Оставьте заявку для выбора плана ${planNames[plan]}. Наши менеджеры объяснят все варианты оплаты.`,
            en: `Submit an application to choose the ${planNames[plan]} plan. Our managers will explain all payment options.`
        };
        openModal(titles[currentLang], texts[currentLang]);
    });
});

// Modal Submit Button
modalBtn.addEventListener('click', () => {
    const loadingTexts = {
        uz: 'Yuborilmoqda...',
        ru: 'Отправка...',
        en: 'Sending...'
    };
    const successTexts = {
        uz: '✓ Yuborildi!',
        ru: '✓ Отправлено!',
        en: '✓ Sent!'
    };
    
    modalBtn.textContent = loadingTexts[currentLang];
    modalBtn.disabled = true;
    
    setTimeout(() => {
        modalBtn.textContent = successTexts[currentLang];
        setTimeout(() => {
            closeModal();
            modalBtn.textContent = translations[currentLang]['modal.submitBtn'];
            modalBtn.disabled = false;
            
            showNotification(translations[currentLang]['notification.success']);
        }, 1000);
    }, 1500);
});

// Notification System
function showNotification(message) {
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed;
        bottom: 30px;
        right: 30px;
        background: linear-gradient(135deg, #8b5cf6 0%, #ec4899 100%);
        color: white;
        padding: 20px 30px;
        border-radius: 12px;
        box-shadow: 0 10px 40px rgba(139, 92, 246, 0.4);
        z-index: 10000;
        animation: slide-in-right 0.3s ease-out;
        max-width: 400px;
        font-weight: 600;
    `;
    notification.textContent = message;
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.animation = 'slide-out-right 0.3s ease-out';
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

// Add notification animations
const notifStyle = document.createElement('style');
notifStyle.textContent = `
    @keyframes slide-in-right {
        from {
            transform: translateX(400px);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    @keyframes slide-out-right {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(400px);
            opacity: 0;
        }
    }
`;
document.head.appendChild(notifStyle);

// Parallax Effect
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const parallaxElements = document.querySelectorAll('.floating-element');
    
    parallaxElements.forEach((el, index) => {
        const speed = (index + 1) * 0.1;
        el.style.transform = `translateY(${scrolled * speed}px)`;
    });
});

// Ripple Effect on Buttons
document.querySelectorAll('.btn-premium, .btn-outline').forEach(button => {
    button.addEventListener('click', function(e) {
        const rect = this.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        
        const ripple = document.createElement('span');
        ripple.style.cssText = `
            position: absolute;
            left: ${x}px;
            top: ${y}px;
            width: 0;
            height: 0;
            border-radius: 50%;
            background: rgba(255, 255, 255, 0.5);
            transform: translate(-50%, -50%);
            animation: ripple 0.6s ease-out;
        `;
        
        this.style.position = 'relative';
        this.style.overflow = 'hidden';
        this.appendChild(ripple);
        
        setTimeout(() => ripple.remove(), 600);
    });
});

// Add ripple animation
const rippleStyle = document.createElement('style');
rippleStyle.textContent = `
    @keyframes ripple {
        to {
            width: 300px;
            height: 300px;
            opacity: 0;
        }
    }
`;
document.head.appendChild(rippleStyle);

// Lazy Loading Images
const imageObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('loaded');
            imageObserver.unobserve(entry.target);
        }
    });
});

document.querySelectorAll('.course-image, .mentor-photo').forEach(img => {
    imageObserver.observe(img);
});

// Performance Optimization - Debounce
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

const debouncedScroll = debounce(() => {
    // Expensive scroll operations here
}, 100);

window.addEventListener('scroll', debouncedScroll);

// Initialize on Load
window.addEventListener('load', () => {
    document.body.classList.add('loaded');
    
    // Animate hero stats
    setTimeout(() => {
        document.querySelectorAll('.stat-number').forEach(stat => {
            observer.observe(stat);
        });
    }, 500);
});

// Keyboard Navigation
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.classList.contains('active')) {
        closeModal();
    }
});

// Console Art
console.log('%c👑 PREMIUM IT ACADEMY', 'color: #8b5cf6; font-size: 32px; font-weight: bold; text-shadow: 2px 2px 4px rgba(139, 92, 246, 0.3);');
console.log('%cElite Ta\'lim Platformasi', 'color: #ec4899; font-size: 16px; font-weight: 600;');
console.log('%cWebsite: https://premium.itacademy.uz', 'color: #3b82f6; font-size: 14px;');
console.log('%c\nBiz bilan bog\'laning: premium@itacademy.uz', 'color: #a1a1aa; font-size: 12px;');

// Error Handling
window.addEventListener('error', (e) => {
    console.error('An error occurred:', e.error);
});

// Performance Monitoring
if ('performance' in window) {
    window.addEventListener('load', () => {
        const perfData = performance.timing;
        const pageLoadTime = perfData.loadEventEnd - perfData.navigationStart;
        console.log(`⚡ Page loaded in ${pageLoadTime}ms`);
    });
}