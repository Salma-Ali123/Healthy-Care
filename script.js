// DOM Elements
const menuToggle = document.querySelector('.menu-toggle');
const navMenu = document.querySelector('.nav-menu');
const backToTopBtn = document.getElementById('back-to-top');
const navbar = document.querySelector('.navbar');
const mainContent = document.querySelector('main');

// Toggle mobile menu
menuToggle.addEventListener('click', () => {
    navMenu.classList.toggle('active');
    menuToggle.classList.toggle('active');
});

// Close mobile menu when clicking a nav link
document.querySelectorAll('.nav-menu a').forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
        menuToggle.classList.remove('active');
    });
});

// Show/hide back to top button
window.addEventListener('scroll', () => {
    // Toggle navbar shadow on scroll
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
    
    // Show/hide back to top button
    if (window.pageYOffset > 300) {
        backToTopBtn.style.display = 'flex';
        backToTopBtn.classList.add('fade-in-up');
    } else {
        backToTopBtn.style.display = 'none';
        backToTopBtn.classList.remove('fade-in-up');
    }
});

// Smooth scrolling for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const targetId = this.getAttribute('href');
        if (targetId === '#') return;
        
        const targetElement = document.querySelector(targetId);
        if (targetElement) {
            window.scrollTo({
                top: targetElement.offsetTop - 80,
                behavior: 'smooth'
            });
        }
    });
});

// Back to top functionality
backToTopBtn.addEventListener('click', () => {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});

// بيانات الحالات الطبية باللغة العربية
const conditionsData = [
    {
        id: 'neck',
        title: 'ألم الرقبة (الألم العنقي)',
        icon: 'fas fa-head-side-virus',
        image: 'images/Image_fx (5).png',
        description: 'ألم أو شدّ في عضلات الرقبة، غالبًا بيظهر مع الجلوس الطويل، استخدام الموبايل، أو التوتر. أحيانًا يمتد للكتف أو يسبب صداع خفيف.',
        causes: [
            'جلوس غلط أمام الكمبيوتر أو الموبايل',
            'شدّ عضلي بسبب القلق أو النوم على مخدة غير مناسبة',
            'تقلص في عضلات الرقبة العميقة',
            'حمل أوزان غلط',
            'أحيانًا من "تيبّس" الفقرات أو ضعف العضلات الداعمة'
        ],
        warningSigns: [
            'ألم نازل للذراع مع تنميل أو ضعف',
            'دوخة شديدة',
            'ألم بعد خبطة / حادث',
            'ألم مستمر أكتر من 3 أسابيع بدون تحسّن'
        ],
        exercises: [
            {
                name: 'إطالة الجهة الجانبية للرقبة',
                description: 'اجلس مستقيم. امِل رأسك ناحية كتفك ببطء. حافظ على الوضع 20–30 ثانية. كرر على الجهة التانية.'
            },
            {
                name: 'Double Chin (تقوية الرقبة العميقة)',
                description: 'اجلس أو قف مستقيم. اسحب الذقن للجوة كإنك بتعمل "دقن مزدوجة". حافظ 5 ثواني. ارجع للوضع الطبيعي.'
            },
            {
                name: 'إطالة عضلات التراپيز العليا',
                description: 'ضع يدك وراء ظهرك. امِل رأسك للجانب المخالف. اسحب رأسك قليلاً بإيدك التانية. حافظ 20 ثانية.'
            }
        ],
        tips: [
            'حافظ على وضعية جيدة عند الجلوس والوقوف',
            'خذ فترات راحة متكررة من العمل على الكمبيوتر',
            'استخدم وسادة داعمة أثناء النوم',
            'ضع كمادات دافئة أو باردة لتخفيف الألم',
            'مارس تقنيات تخفيف التوتر'
        ],
        schedule: {
            headers: ['اليوم', 'الصباح', 'بعد الظهر', 'المساء'],
            rows: [
                ['الاثنين', 'تمارين تمدد الرقبة', 'تعديل وضعية الجلوس', 'تمارين استرخاء'],
                ['الثلاثاء', 'تمارين يوغا خفيفة', 'استراحة مشي', 'تمارين تقوية الرقبة'],
                ['الأربعاء', 'تمارين تمدد الرقبة', 'تعديل وضعية الجلوس', 'كمادات دافئة'],
                ['الخميس', 'يوم راحة', 'حركة خفيفة', 'تمارين تمدد الرقبة'],
                ['الجمعة', 'تمارين يوغا', 'تعديل وضعية الجلوس', 'استرخاء'],
                ['السبت', 'نشاط خارجي', 'تمارين تمدد خفيفة', 'راحة'],
                ['الأحد', 'يوم راحة', 'نشاط خفيف', 'الاستعداد للأسبوع']
            ]
        }
    },
    {
        id: 'back',
        title: 'ألم الظهر (المنطقة القطنية والوسطى)',
        icon: 'fas fa-bone',
        image: 'images/Image_fx (4).png',
        description: 'ألم أو شدّ في أسفل أو منتصف الظهر، ممكن يظهر بعد الجلوس الطويل، المجهود، حمل أوزان غلط، أو بسبب ضعف عضلات الظهر والبطن.',
        causes: [
            'الجلوس لفترات طويلة بشكل خاطئ',
            'حمل أغراض تقيلة بطريقة غلط',
            'ضعف في عضلات الظهر والبطن',
            'النوم على مرتبة غير مناسبة',
            'إجهاد عضلات الظهر بسبب التمارين أو الشغل',
            'أحيانًا يكون من تيبّس الفقرات أو التهابات بسيطة'
        ],
        warningSigns: [
            'ألم نازل للرجل مع تنميل أو ضعف',
            'عدم القدرة على الوقوف أو المشي بشكل طبيعي',
            'ألم بعد سقوط أو حادث',
            'ألم مستمر أكتر من 3 أسابيع بدون تحسّن'
        ],
        exercises: [
            {
                name: 'إطالة عضلات أسفل الظهر (Knee to Chest)',
                description: 'استلقِ على ظهرك. ارفع ركبة واحدة تجاه صدرك. اسحبها بإيدك بلطف. حافظ 20–30 ثانية.'
            },
            {
                name: 'Cat–Cow (لتحريك الفقرات)',
                description: 'اقف على إيديك وركبك. انزل بظهرك لتحت (Cow). ارفع ظهرك لفوق (Cat). الحركة تكون ببطء مع نفس هادي.'
            },
            {
                name: 'تقوية الجذع (Bridging)',
                description: 'استلق على ظهرك وثني الركبتين. ارفع الحوض لأعلى. حافظ 3–5 ثواني. انزل ببطء.'
            }
        ],
        tips: [
            'تجنب الجلوس الطويل… قوم كل 45–60 دقيقة',
            'استخدم كرسي يدعم أسفل ظهرك',
            'نام على مرتبة متوسطة الصلابة',
            'ارفع الأشياء من الأرض بثني الركبتين مش بالانحناء',
            'امشِ يوميًا 20–30 دقيقة',
            'قلّل الوزن الزائد لأنه بيزود الضغط على الظهر',
            'تجنب الحركات المفاجئة والالتفاف بعنف'
        ],
        schedule: {
            headers: ['اليوم', 'التمارين'],
            rows: [
                ['السبت – الاثنين – الأربعاء', 'التمرين 1 + التمرين 2'],
                ['الأحد – الثلاثاء – الخميس', 'التمرين 2 + التمرين 3'],
                ['الجمعة', 'راحة أو إطالات خفيفة']
            ]
        }
    },
    {
        id: 'knee',
        title: 'ألم الركبة',
        icon: 'fas fa-running',
        image: 'images/Image_fx (3).png',
        description: 'ألم في الركبة، ممكن يكون في الأمام، الخلف، أو الجوانب. بيتفاقم مع صعود السلم، الجلوس الطويل، أو المشي.',
        causes: [
            'التهاب في مفصل الركبة (خشونة)',
            'إصابة في الأربطة أو الغضاريف',
            'ضعف في عضلات الفخذين',
            'زيادة الوزن',
            'التهاب الأوتار',
            'الإفراط في استخدام الركبة (مثل الجري لمسافات طويلة)'
        ],
        warningSigns: [
            'تورم واحمرار في الركبة مع سخونة',
            'عدم القدرة على تحميل أي وزن على الرجل',
            'تغيّر شكل الركبة (تشوّه)',
            'ألم شديد مع أي حركة',
            'ألم مستمر بالليل أو مع الراحة'
        ],
        exercises: [
            {
                name: 'تقوية العضلة الرباعية (Straight Leg Raise)',
                description: 'استلقِ على ظهرك. ارفع رجلك المستقيمة بزاوية 45 درجة. حافظ 5–10 ثوانٍ. اخفضها ببطء.'
            },
            {
                name: 'تقوية عضلات الفخذ الخلفية (Hamstring Curl)',
                description: 'قف خلف كرسي. اثني ركبتك للخلف. حافظ 3 ثوانٍ. اخفضها ببطء.'
            },
            {
                name: 'تمديد الركبة (Heel Slide)',
                description: 'اجلس على كرسي. حرك كعبك للخلف ببطء. حافظ 5 ثوانٍ. ارجع للوضع الأولي.'
            }
        ],
        tips: [
            'تجنب صعود ونزول السلم بكثرة',
            'تجنب الجلوس في وضعية القرفصاء',
            'استخدم أحذية رياضية مريحة',
            'حافظ على وزن صحي',
            'استخدم كمادات باردة عند التورم',
            'تجنب الجلوس مع ثني الركبة أكثر من 90 درجة',
            'قوّي عضلات الفخذين لتقليل الحمل على الركبة'
        ],
        schedule: {
            headers: ['اليوم', 'التمارين'],
            rows: [
                ['السبت – الثلاثاء – الخميس', 'التمرين 1 + التمرين 2'],
                ['الأحد – الأربعاء', 'التمرين 2 + التمرين 3'],
                ['الجمعة', 'راحة أو مشي خفيف']
            ]
        }
    },
    {
        id: 'migraine',
        title: 'الصداع النصفي (الشقيقة)',
        icon: 'fas fa-head-side-virus',
        image: 'images/Image_fx (2).png',
        description: 'ألم نابض في جانب واحد من الرأس، بيحصل معاه غثيان، قيء، وحساسية للضوء والصوت. ممكن يستمر من ساعات لـ 3 أيام.',
        causes: [
            'التغيرات الهرمونية',
            'بعض الأطعمة (الشوكولاتة، الجبن، الموالح، المعلبات، المحليات الصناعية)',
            'التوتر والقلق',
            'قلة النوم أو النوم الزايد',
            'التعرض للضوء الساطع أو الأصوات العالية',
            'تغيرات الطقس والضغط الجوي'
        ],
        warningSigns: [
            'صداع مفاجئ جدًا وقوي (زي قصف الرعد)',
            'ارتفاع في درجة الحرارة مع تصلب الرقبة',
            'تشنجات أو فقدان للوعي',
            'ضعف مفاجئ في الوجه أو الأطراف',
            'تغير في مستوى الوعي أو الارتباك',
            'ازدواجية في الرؤية أو فقدان البصر المفاجئ'
        ],
        exercises: [
            {
                name: 'تمارين التنفس العميق',
                description: 'اجلس في وضع مريح. خد نفس عميق من الأنف لمدة 4 ثواني، امسكه 7 ثواني، اخرجه من الفم ببطء على 8 ثواني. كرر 5 مرات.'
            },
            {
                name: 'تدليك منطقة الجبين والصدغين',
                description: 'بأطراف أصابعك، دلكي منطقة الجبين والصدغين بحركات دائرية خفيفة. ركزي على الأماكن اللي فيها ألم.'
            },
            {
                name: 'إطالة عضلات الرقبة والكتفين',
                description: 'أمل رأسك لليمين مع سحب الكتف الأيسر لأسفل. استمر 30 ثانية. كرر للجهة الأخرى.'
            }
        ],
        tips: [
            'سجل نوبات الصداع في مذكرة (التوقيت، المدة، الأعراض، الأكل قبل النوبة)',
            'نام ساعات كافية ومنتظمة',
            'اشرب مية كتير طوال اليوم',
            'تجنب الجوع (كل وجبات صغيرة على مدار اليوم)',
            'خفف من الكافيين (القهوة، الشاي، المشروبات الغازية)',
            'ابتعد عن الأضواء الساطعة والأصوات العالية وقت النوبة',
            'جرب الكمادات الباردة على الجبهة'
        ],
        schedule: {
            headers: ['اليوم', 'الروتين اليومي'],
            rows: [
                ['السبت – الأربعاء', 'تمارين تنفس + تدليك خفيف (10 دقائق)'],
                ['الأحد – الخميس', 'إطالة الرقبة والكتفين (5 دقائق)'],
                ['الجمعة', 'يوم راحة أو تمارين خفيفة جدًا']
            ]
        }
    },
    {
        id: 'jaw',
        title: 'ألم الفك (اضطراب المفصل الفكي الصدغي)',
        icon: 'fas fa-teeth-open',
        image: 'images/Image_fx (1).png',
        description: 'ألم أو تيبس في مفصل الفك، قد يصاحبه صوت طقطقة أو صعوبة في فتح الفم أو المضغ.',
        causes: [
            'صرير الأسنان (الجز على الأسنان)',
            'التوتر والقلق',
            'إصابة في الفك',
            'التهاب المفاصل',
            'عدم انتظام الأسنان أو العضة',
            'عض الأظافر أو مضغ العلكة بكثرة'
        ],
        warningSigns: [
            'ألم شديد لا يتحسن مع العلاج',
            'صعوبة في فتح الفم أو إغلاقه',
            'تورم في الوجه أو الفك',
            'ألم في الأذن أو طنين',
            'صداع مستمر'
        ],
        exercises: [
            {
                name: 'فتح الفم ببطء',
                description: 'افتح فمك ببطء قدر الإمكان دون ألم، واستمر لمدة 5-10 ثوانٍ، ثم أغلقه ببطء. كرر 5-10 مرات.'
            },
            {
                name: 'الحركات الجانبية للفك',
                description: 'حرك فكك السفلي ببطء من جانب لآخر. كرر 10 مرات لكل جانب.'
            },
            {
                name: 'الضغط الخفيف على الذقن',
                description: 'اضغط بلطف على ذقنك بإصبعين وافتح فمك ضد هذه المقاومة. كرر 5-10 مرات.'
            }
        ],
        tips: [
            'تجنب مضغ العلكة أو قضم الأظافر',
            'تناول الأطعمة اللينة',
            'تجنب فتح الفم بشدة عند التثاؤب',
            'استخدم كمادات دافئة على منطقة الألم',
            'مارس تقنيات تخفيف التوتر'
        ],
        schedule: {
            headers: ['اليوم', 'الصباح', 'بعد الظهر', 'المساء'],
            rows: [
                ['الاثنين', 'تمارين الفك', 'كمادات دافئة', 'استرخاء'],
                ['الثلاثاء', 'تمارين خفيفة', 'راحة', 'كمادات دافئة'],
                ['الأربعاء', 'تمارين الفك', 'راحة', 'استرخاء'],
                ['الخميس', 'يوم راحة', 'تمارين خفيفة', 'كمادات دافئة'],
                ['الجمعة', 'تمارين الفك', 'راحة', 'استرخاء'],
                ['السبت', 'نشاط خفيف', 'راحة', 'تمارين استرخاء'],
                ['الأحد', 'يوم راحة', 'استعداد للأسبوع', 'النوم مبكرًا']
            ]
        }
    },
    {
        id: 'wrist',
        title: 'ألم المعصم واليد',
        icon: 'fas fa-hand-paper',
        image: 'images/Image_fx.png',
        description: 'ألم أو تيبس في المعصم أو اليد، قد يزداد مع الحركات المتكررة مثل الكتابة أو استخدام الفأرة.',
        causes: [
            'متلازمة النفق الرسغي',
            'التهاب الأوتار',
            'التهاب المفاصل',
            'الإصابات المتكررة',
            'الكتابة أو استخدام الفأرة لفترات طويلة',
            'الأنشطة الرياضية المتكررة'
        ],
        warningSigns: [
            'خدر أو تنميل مستمر في الأصابع',
            'ضعف في قبضة اليد',
            'تورم أو احمرار في المعصم',
            'ألم شديد يوقظك من النوم',
            'فقدان الإحساس في الأصابع'
        ],
        exercises: [
            {
                name: 'فتح وإغلاق اليد',
                description: 'افتح يدك على أوسع نطاق ممكن، ثم اغلقها ببطء. كرر 10 مرات لكل يد.'
            },
            {
                name: 'تمديد المعصم',
                description: 'اسحب أصابعك للخلف بلطف بيدك الأخرى. استمر لمدة 15-30 ثانية، ثم كرر مع اليد الأخرى.'
            },
            {
                name: 'دوران المعصم',
                description: 'قم بتدوير معصمك ببطء في حركات دائرية. 10 مرات في كل اتجاه لكل معصم.'
            }
        ],
        tips: [
            'خذ فترات راحة متكررة من استخدام الكمبيوتر',
            'استخدم لوحة مفاتيح وفأرة مريحة',
            'حافظ على معصميك في وضع محايد عند الكتابة',
            'استخدم دعامة للمعصم إذا لزم الأمر',
            'مارس تمارين التمدد بانتظام'
        ],
        schedule: {
            headers: ['اليوم', 'الصباح', 'بعد الظهر', 'المساء'],
            rows: [
                ['الاثنين', 'تمارين التمدد', 'فترات راحة', 'كمادات دافئة'],
                ['الثلاثاء', 'تمارين خفيفة', 'راحة', 'تمارين استرخاء'],
                ['الأربعاء', 'تمارين التمدد', 'فترات راحة', 'راحة'],
                ['الخميس', 'يوم راحة', 'تمارين خفيفة', 'كمادات دافئة'],
                ['الجمعة', 'تمارين التمدد', 'فترات راحة', 'استرخاء'],
                ['السبت', 'نشاط خفيف', 'راحة', 'تمارين استرخاء'],
                ['الأحد', 'يوم راحة', 'استعداد للأسبوع', 'راحة']
            ]
        }
    }
];

// Render conditions to the DOM
function renderConditions() {
    const container = document.querySelector('main');
    
    conditionsData.forEach(condition => {
        const conditionElement = document.createElement('section');
        conditionElement.id = condition.id;
        conditionElement.className = 'condition-card fade-in-up';
        
        conditionElement.innerHTML = `
            <div class="condition-header" onclick="toggleCondition('${condition.id}')">
                <i class="${condition.icon}"></i>
                <h2>${condition.title} <span class="toggle-icon">+</span></h2>
            </div>
            <div class="condition-content" id="content-${condition.id}">
                <div class="condition-image" onclick="event.stopPropagation();">
                    <img src="${condition.image}" alt="${condition.title}" class="condition-img">
                </div>
                <div class="condition-details">
                    <h3>Description</h3>
                <p>${condition.description}</p>
                
                <h3>Possible Causes</h3>
                <ul>
                    ${condition.causes.map(cause => `<li>${cause}</li>`).join('')}
                </ul>
                
                <h3>Warning Signs (When to See a Doctor)</h3>
                <ul>
                    ${condition.warningSigns.map(sign => `<li>${sign}</li>`).join('')}
                </ul>
                
                <h3>Recommended Exercises</h3>
                <div class="exercise-list">
                    ${condition.exercises.map(ex => `
                        <div class="exercise-item">
                            <h4>${ex.name}</h4>
                            <p>${ex.description}</p>
                        </div>
                    `).join('')}
                </div>
                
                <h3>Daily Tips</h3>
                <ul>
                    ${condition.tips.map(tip => `<li>${tip}</li>`).join('')}
                </ul>
                
                <h3>Weekly Schedule</h3>
                <div class="table-responsive">
                    <table class="schedule-table">
                        <thead>
                            <tr>
                                ${condition.schedule.headers.map(header => `<th>${header}</th>`).join('')}
                            </tr>
                        </thead>
                        <tbody>
                            ${condition.schedule.rows.map(row => `
                                <tr>
                                    ${row.map(cell => `<td>${cell}</td>`).join('')}
                                </tr>
                            `).join('')}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        `;
        
        container.appendChild(conditionElement);
    });
    
    // Initialize animations with GSAP
    gsap.registerPlugin(ScrollTrigger);
    
    // Animate condition cards on scroll
    gsap.utils.toArray('.condition-card').forEach((card, i) => {
        gsap.from(card, {
            scrollTrigger: {
                trigger: card,
                start: 'top 80%',
                toggleActions: 'play none none none'
            },
            opacity: 0,
            y: 50,
            duration: 0.8,
            delay: i * 0.1
        });
    });
}

// Toggle condition content
function toggleCondition(conditionId) {
    const content = document.getElementById(`content-${conditionId}`);
    const toggleIcon = document.querySelector(`#${conditionId} .toggle-icon`);
    const header = document.querySelector(`#${conditionId} .condition-header`);
    
    // Toggle active class on header
    header.classList.toggle('active');
    
    // Toggle content visibility
    if (content.classList.contains('active')) {
        content.style.maxHeight = '0';
        content.classList.remove('active');
        toggleIcon.textContent = '+';
    } else {
        // Close other open sections
        document.querySelectorAll('.condition-content').forEach(item => {
            if (item.id !== `content-${conditionId}`) {
                item.style.maxHeight = '0';
                item.classList.remove('active');
                const otherToggle = document.querySelector(`#${item.id.replace('content-', '')} .toggle-icon`);
                if (otherToggle) otherToggle.textContent = '+';
                const otherHeader = document.querySelector(`#${item.id.replace('content-', '')} .condition-header`);
                if (otherHeader) otherHeader.classList.remove('active');
            }
        });
        
        // Open current section
        content.style.maxHeight = content.scrollHeight + 'px';
        content.classList.add('active');
        toggleIcon.textContent = '-';
    }
}

// Initialize the page
document.addEventListener('DOMContentLoaded', function() {
    renderConditions();
    
    // Close all condition details by default
    document.querySelectorAll('.condition-content').forEach(content => {
        content.style.maxHeight = '0';
        content.style.overflow = 'hidden';
        content.style.transition = 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)';
    });
    
    // Open first condition by default
    const firstCondition = document.querySelector('.condition-card');
    if (firstCondition) {
        const firstContent = firstCondition.querySelector('.condition-content');
        const firstToggle = firstCondition.querySelector('.toggle-icon');
        if (firstContent && firstToggle) {
            firstContent.style.maxHeight = firstContent.scrollHeight + 'px';
            firstContent.classList.add('active');
            firstToggle.textContent = '-';
            firstCondition.querySelector('.condition-header').classList.add('active');
        }
    }
    
    // Add smooth scrolling to all links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                window.scrollTo({
                    top: targetElement.offsetTop - 80,
                    behavior: 'smooth'
                });
            }
        });
    });
});
