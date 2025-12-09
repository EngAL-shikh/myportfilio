// ===================================
// Portfolio Data
// ===================================
const portfolioData = [
    {
        id: 1,
        title: "موقع تجارة إلكترونية",
        description: "متجر إلكتروني متكامل مع نظام دفع آمن وإدارة المنتجات",
        image: "assets/imgaes/img1.jpg",
        category: "web",
        tags: ["React", "Node.js", "MongoDB"],
        link: "#"
    },
    {
        id: 2,
        title: "تطبيق إدارة المهام",
        description: "تطبيق ويب لإدارة المهام والمشاريع مع واجهة سهلة الاستخدام",
        image: "https://images.unsplash.com/photo-1484480974693-6ca0a78fb36b?w=800&h=600&fit=crop",
        category: "app",
        tags: ["Vue.js", "Firebase", "Tailwind"],
        link: "#"
    },
    {
        id: 3,
        title: "تصميم هوية بصرية",
        description: "تصميم هوية بصرية متكاملة لشركة ناشئة في مجال التقنية",
        image: "https://images.unsplash.com/photo-1561070791-2526d30994b5?w=800&h=600&fit=crop",
        category: "design",
        tags: ["Figma", "Illustrator", "Branding"],
        link: "#"
    },
    {
        id: 4,
        title: "لوحة تحكم تحليلية",
        description: "لوحة تحكم تفاعلية لعرض البيانات والإحصائيات",
        image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&h=600&fit=crop",
        category: "web",
        tags: ["React", "D3.js", "API"],
        link: "#"
    },
    {
        id: 5,
        title: "تطبيق جوال للياقة",
        description: "تطبيق جوال لتتبع التمارين الرياضية والتغذية",
        image: "https://images.unsplash.com/photo-1461896836934-ffe607ba8211?w=800&h=600&fit=crop",
        category: "app",
        tags: ["React Native", "Redux", "Health"],
        link: "#"
    },
    {
        id: 6,
        title: "موقع شخصي للمصور",
        description: "موقع بورتفوليو أنيق لعرض أعمال التصوير الفوتوغرافي",
        image: "https://images.unsplash.com/photo-1542831371-29b0f74f9713?w=800&h=600&fit=crop",
        category: "web",
        tags: ["HTML", "CSS", "JavaScript"],
        link: "#"
    }
];

// ===================================
// DOM Elements
// ===================================
const navbar = document.getElementById('navbar');
const navMenu = document.getElementById('navMenu');
const navLinks = document.querySelectorAll('.nav-link');
const mobileToggle = document.getElementById('mobileToggle');
const themeToggle = document.getElementById('themeToggle');
const portfolioGrid = document.getElementById('portfolioGrid');
const filterBtns = document.querySelectorAll('.filter-btn');
const contactForm = document.getElementById('contactForm');
const profileImage = document.getElementById('profileImage');

// ===================================
// Navigation Scroll Effect
// ===================================
window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }

    // Update active nav link based on scroll position
    updateActiveNavLink();
});

// ===================================
// Update Active Navigation Link
// ===================================
function updateActiveNavLink() {
    const sections = document.querySelectorAll('section[id]');
    const scrollY = window.pageYOffset;

    sections.forEach(section => {
        const sectionHeight = section.offsetHeight;
        const sectionTop = section.offsetTop - 100;
        const sectionId = section.getAttribute('id');

        if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
            navLinks.forEach(link => {
                link.classList.remove('active');
                if (link.getAttribute('href') === `#${sectionId}`) {
                    link.classList.add('active');
                }
            });
        }
    });
}

// ===================================
// Mobile Menu Toggle
// ===================================
mobileToggle.addEventListener('click', () => {
    navMenu.classList.toggle('active');
    mobileToggle.classList.toggle('active');
});

// Close mobile menu when clicking on a link
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
        mobileToggle.classList.remove('active');
    });
});

// Close mobile menu when clicking outside
document.addEventListener('click', (e) => {
    if (!navMenu.contains(e.target) && !mobileToggle.contains(e.target)) {
        navMenu.classList.remove('active');
        mobileToggle.classList.remove('active');
    }
});

// ===================================
// Theme Toggle (Dark/Light Mode)
// ===================================
const currentTheme = localStorage.getItem('theme') || 'light';
document.documentElement.setAttribute('data-theme', currentTheme);
updateThemeIcon(currentTheme);

themeToggle.addEventListener('click', () => {
    const theme = document.documentElement.getAttribute('data-theme');
    const newTheme = theme === 'light' ? 'dark' : 'light';

    document.documentElement.setAttribute('data-theme', newTheme);
    localStorage.setItem('theme', newTheme);
    updateThemeIcon(newTheme);
});

function updateThemeIcon(theme) {
    const icon = themeToggle.querySelector('i');
    if (theme === 'dark') {
        icon.classList.remove('fa-moon');
        icon.classList.add('fa-sun');
    } else {
        icon.classList.remove('fa-sun');
        icon.classList.add('fa-moon');
    }
}

// ===================================
// Portfolio Grid Rendering
// ===================================
function renderPortfolio(filter = 'all') {
    portfolioGrid.innerHTML = '';

    const filteredData = filter === 'all'
        ? portfolioData
        : portfolioData.filter(item => item.category === filter);

    filteredData.forEach((item, index) => {
        const card = createPortfolioCard(item);
        portfolioGrid.appendChild(card);

        // Animate cards on load
        setTimeout(() => {
            card.style.opacity = '1';
            card.style.transform = 'translateY(0)';
        }, index * 100);
    });
}

function createPortfolioCard(item) {
    const card = document.createElement('div');
    card.className = 'portfolio-card';
    card.style.opacity = '0';
    card.style.transform = 'translateY(30px)';
    card.style.transition = 'all 0.5s ease-out';
    card.setAttribute('data-category', item.category);

    card.innerHTML = `
        <div class="portfolio-image">
            <img src="${item.image}" alt="${item.title}" onerror="this.src='https://via.placeholder.com/400x300/667eea/ffffff?text=${encodeURIComponent(item.title)}'">
            <div class="portfolio-overlay">
                <div class="portfolio-tags">
                    ${item.tags.map(tag => `<span class="portfolio-tag">${tag}</span>`).join('')}
                </div>
            </div>
        </div>
        <div class="portfolio-content">
            <h3 class="portfolio-title">${item.title}</h3>
            <p class="portfolio-description">${item.description}</p>
        </div>
    `;

    card.addEventListener('click', () => {
        window.open(item.link, '_blank');
    });

    return card;
}

// ===================================
// Portfolio Filters
// ===================================
filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        // Update active button
        filterBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');

        // Filter portfolio
        const filter = btn.getAttribute('data-filter');
        renderPortfolio(filter);
    });
});

// Initial render
renderPortfolio();

// ===================================
// Contact Form Handling
// ===================================
contactForm.addEventListener('submit', async (e) => {
    e.preventDefault();

    const formData = {
        name: document.getElementById('name').value,
        email: document.getElementById('email').value,
        subject: document.getElementById('subject').value,
        message: document.getElementById('message').value
    };

    // Show loading state
    const submitBtn = contactForm.querySelector('button[type="submit"]');
    const originalText = submitBtn.innerHTML;
    submitBtn.innerHTML = '<span>جاري الإرسال...</span><i class="fas fa-spinner fa-spin"></i>';
    submitBtn.disabled = true;

    // Simulate form submission (replace with actual API call)
    setTimeout(() => {
        // Success message
        alert('تم إرسال رسالتك بنجاح! سأتواصل معك قريباً.');

        // Reset form
        contactForm.reset();

        // Restore button
        submitBtn.innerHTML = originalText;
        submitBtn.disabled = false;
    }, 2000);

    // Example of actual form submission to a service like Formspree:
    /*
    try {
        const response = await fetch('https://formspree.io/f/YOUR_FORM_ID', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(formData)
        });
        
        if (response.ok) {
            alert('تم إرسال رسالتك بنجاح!');
            contactForm.reset();
        } else {
            throw new Error('فشل الإرسال');
        }
    } catch (error) {
        alert('حدث خطأ أثناء إرسال الرسالة. يرجى المحاولة مرة أخرى.');
    } finally {
        submitBtn.innerHTML = originalText;
        submitBtn.disabled = false;
    }
    */
});

// ===================================
// Smooth Scrolling for Navigation Links
// ===================================
navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        const targetId = link.getAttribute('href');
        const targetSection = document.querySelector(targetId);

        if (targetSection) {
            const offsetTop = targetSection.offsetTop - 80;
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
        }
    });
});

// ===================================
// Animate Elements on Scroll
// ===================================
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('animate-in');

            // Animate skill progress bars
            if (entry.target.classList.contains('skill-card')) {
                const progressBar = entry.target.querySelector('.skill-progress');
                if (progressBar) {
                    const width = progressBar.style.width;
                    progressBar.style.width = '0';
                    setTimeout(() => {
                        progressBar.style.width = width;
                    }, 100);
                }
            }
        }
    });
}, observerOptions);

// Observe sections and cards
document.querySelectorAll('.section-header, .skill-card, .info-card').forEach(el => {
    observer.observe(el);
});

// ===================================
// Add Animation Class to CSS
// ===================================
const style = document.createElement('style');
style.textContent = `
    .animate-in {
        animation: fadeInUp 0.8s ease-out forwards;
    }
    
    @keyframes fadeInUp {
        from {
            opacity: 0;
            transform: translateY(30px);
        }
        to {
            opacity: 1;
            transform: translateY(0);
        }
    }
`;
document.head.appendChild(style);

// ===================================
// Parallax Effect for Hero Background
// ===================================
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const orbs = document.querySelectorAll('.gradient-orb');

    orbs.forEach((orb, index) => {
        const speed = 0.5 + (index * 0.2);
        orb.style.transform = `translateY(${scrolled * speed}px)`;
    });
});

// ===================================
// Typing Effect for Hero Title (Optional)
// ===================================
function typeWriter(element, text, speed = 100) {
    let i = 0;
    element.textContent = '';

    function type() {
        if (i < text.length) {
            element.textContent += text.charAt(i);
            i++;
            setTimeout(type, speed);
        }
    }

    type();
}

// Uncomment to enable typing effect
// const heroTitle = document.querySelector('.hero-title');
// const originalText = heroTitle.textContent;
// typeWriter(heroTitle, originalText, 80);

// ===================================
// Cursor Trail Effect (Optional Enhancement)
// ===================================
function createCursorTrail() {
    const trail = document.createElement('div');
    trail.className = 'cursor-trail';
    document.body.appendChild(trail);

    document.addEventListener('mousemove', (e) => {
        const dot = document.createElement('div');
        dot.className = 'trail-dot';
        dot.style.left = e.pageX + 'px';
        dot.style.top = e.pageY + 'px';
        trail.appendChild(dot);

        setTimeout(() => {
            dot.remove();
        }, 1000);
    });
}

// Uncomment to enable cursor trail
// createCursorTrail();

// ===================================
// Performance: Lazy Loading Images
// ===================================
if ('loading' in HTMLImageElement.prototype) {
    const images = document.querySelectorAll('img[loading="lazy"]');
    images.forEach(img => {
        img.src = img.dataset.src || img.src;
    });
} else {
    // Fallback for browsers that don't support lazy loading
    const script = document.createElement('script');
    script.src = 'https://cdnjs.cloudflare.com/ajax/libs/lazysizes/5.3.2/lazysizes.min.js';
    document.body.appendChild(script);
}

// ===================================
// Console Welcome Message
// ===================================
console.log('%c👋 مرحباً بك في موقعي!', 'font-size: 20px; font-weight: bold; color: #6366f1;');
console.log('%c🚀 هل تبحث عن مطور موهوب؟ دعنا نتحدث!', 'font-size: 14px; color: #64748b;');
