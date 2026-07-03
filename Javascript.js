document.addEventListener('DOMContentLoaded', () => {

    // 1. القائمة المستجيبة للهواتف (Hamburger Menu)
    const hamburgerBtn = document.getElementById('hamburgerBtn');
    const navMenu = document.getElementById('navMenu');
    const navLinks = document.querySelectorAll('.nav-link');

    if (hamburgerBtn && navMenu) {
        hamburgerBtn.addEventListener('click', () => {
            hamburgerBtn.classList.toggle('active');
            navMenu.classList.toggle('active');
        });

        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                hamburgerBtn.classList.remove('active');
                navMenu.classList.remove('active');
            });
        });
    }

    // 2. زر العودة إلى الأعلى (Scroll to Top)
    const scrollToTopBtn = document.getElementById('scrollToTop');

    window.addEventListener('scroll', () => {
        if (scrollToTopBtn) {
            if (window.scrollY > 300) {
                scrollToTopBtn.classList.add('visible');
            } else {
                scrollToTopBtn.classList.remove('visible');
            }
        }
        spyScroll();
    });

    if (scrollToTopBtn) {
        scrollToTopBtn.addEventListener('click', () => {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }

    // 3. تتبع وتحديث الروابط النشطة أثناء تصفح الأقسام (Spy Scroll)
    const sections = document.querySelectorAll('section');
    
    function spyScroll() {
        let currentSectionId = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop - 80;
            if (window.scrollY >= sectionTop) {
                currentSectionId = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${currentSectionId}`) {
                link.classList.add('active');
            }
        });
    }

    // 4. استمارة الاتصال التفاعلية
    const consultationForm = document.getElementById('consultationForm');

    if (consultationForm) {
        consultationForm.addEventListener('submit', (e) => {
            e.preventDefault();

            const clientName = document.getElementById('name').value;
            const clientPhone = document.getElementById('phone').value;

            alert(`Merci ${clientName}, votre message a été envoyé avec succès au secrétariat de Maître Abbas Taous. Nous vous recontacterons au numéro ${clientPhone} dans les plus brefs délais.`);

            consultationForm.reset();
        });
    }
});

