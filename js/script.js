document.addEventListener('DOMContentLoaded', function() {
    initNavigation();
    initTypewriter();
    initMenuCategories();
    initModals();
    initReservationForm();
    initEventListeners();
    initGalleryTabs();
});

// Навигация
function initNavigation() {
    const navLinks = document.querySelectorAll('.nav-link');
    const sections = document.querySelectorAll('.section');
    const mobileMenu = document.querySelector('.mobile-menu');
    const navLinksContainer = document.querySelector('.nav-links');
    const logo = document.querySelector('.logo');

    sections[0]?.classList.add('active');

    logo?.addEventListener('click', () => {
        scrollToSection('home');
        closeMobileMenu();
    });

    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const targetId = link.getAttribute('href').substring(1);
            scrollToSection(targetId);
            closeMobileMenu();
        });
    });

    mobileMenu?.addEventListener('click', () => {
        navLinksContainer.classList.toggle('active');
        mobileMenu.classList.toggle('active');
        if (navLinksContainer.classList.contains('active')) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = '';
        }
    });

    function closeMobileMenu() {
        navLinksContainer?.classList.remove('active');
        mobileMenu?.classList.remove('active');
        document.body.style.overflow = '';
    }
    
    // Закрытие меню при клике вне
    document.addEventListener('click', (e) => {
        if (!e.target.closest('nav') && navLinksContainer?.classList.contains('active')) {
            closeMobileMenu();
        }
    });
}

function scrollToSection(sectionId) {
    document.querySelectorAll('.section').forEach(s => s.classList.remove('active'));
    const targetSection = document.getElementById(sectionId);
    if (targetSection) {
        targetSection.classList.add('active');
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }
    
    document.querySelectorAll('.nav-link').forEach(l => {
        l.classList.remove('active');
        if (l.getAttribute('href') === `#${sectionId}`) l.classList.add('active');
    });
}

// Эффект печатной машинки (один раз)
function initTypewriter() {
    const titleElement = document.getElementById('typewriter-title');
    if (!titleElement) return;
    
    const text = "British\nGastropub";
    let i = 0;
    
    function type() {
        if (i < text.length) {
            titleElement.innerHTML = text.substring(0, i + 1).replace('\n', '<br>');
            i++;
            setTimeout(type, 100);
        } else {
            titleElement.classList.remove('typewriter');
        }
    }
    
    titleElement.classList.add('typewriter');
    type();
}

// Категории меню
function initMenuCategories() {
    const btns = document.querySelectorAll('.category-btn');
    const contents = document.querySelectorAll('.category-content');
    
    btns.forEach(btn => {
        btn.addEventListener('click', () => {
            const category = btn.dataset.category;
            btns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            contents.forEach(c => {
                c.classList.remove('active');
                if (c.id === category) c.classList.add('active');
            });
        });
    });
}

// Модальные окна
function initModals() {
    window.addEventListener('click', (e) => {
        if (e.target.classList.contains('modal')) {
            closeReservationForm();
        }
    });
    
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            closeReservationForm();
        }
    });
}

function openReservationForm() {
    const modal = document.getElementById('reservationModal');
    if (modal) {
        modal.style.display = 'block';
        document.body.style.overflow = 'hidden';
        
        // Устанавливаем минимальную дату
        const dateInput = modal.querySelector('input[type="date"]');
        if (dateInput) {
            const today = new Date().toISOString().split('T')[0];
            dateInput.min = today;
        }
    }
}

function closeReservationForm() {
    const modal = document.getElementById('reservationModal');
    if (modal) {
        modal.style.display = 'none';
        document.body.style.overflow = '';
    }
}

// Формы
function initReservationForm() {
    const form = document.getElementById('reservationForm');
    if (!form) return;
    
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        
        // Простая валидация
        const inputs = form.querySelectorAll('input[required], select[required]');
        let isValid = true;
        
        inputs.forEach(input => {
            if (!input.value.trim()) {
                input.style.borderColor = '#ff4444';
                isValid = false;
                input.addEventListener('input', () => input.style.borderColor = '', { once: true });
            }
        });
        
        if (isValid) {
            showNotification('Спасибо! Мы свяжемся с вами для подтверждения.');
            closeReservationForm();
            form.reset();
        } else {
            showNotification('Заполните все обязательные поля', 'error');
        }
    });
}

function initEventListeners() {
    const contactForm = document.getElementById('contactForm');
    contactForm?.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const inputs = contactForm.querySelectorAll('input[required], textarea[required]');
        let isValid = true;
        
        inputs.forEach(input => {
            if (!input.value.trim()) {
                input.style.borderColor = '#ff4444';
                isValid = false;
                input.addEventListener('input', () => input.style.borderColor = '', { once: true });
            }
        });
        
        if (isValid) {
            showNotification('Сообщение отправлено. Спасибо!');
            contactForm.reset();
        } else {
            showNotification('Заполните имя, email и сообщение', 'error');
        }
    });
}

function showNotification(msg, type = 'success') {
    const notif = document.createElement('div');
    notif.textContent = msg;
    notif.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background: ${type === 'success' ? '#2C2B28' : '#8A7F74'};
        color: #FFFFFF;
        padding: 1rem 1.5rem;
        z-index: 3000;
        border: 1px solid #E5E0D9;
        animation: slideInRight 0.3s ease;
        max-width: 350px;
        font-size: 0.9rem;
        box-shadow: 0 4px 15px rgba(0,0,0,0.1);
    `;
    document.body.appendChild(notif);
    
    setTimeout(() => {
        notif.style.animation = 'slideOutRight 0.3s ease';
        setTimeout(() => notif.remove(), 300);
    }, 4000);
}

// Добавляем стили для уведомлений
const notifStyle = document.createElement('style');
notifStyle.textContent = `
    @keyframes slideInRight {
        from { transform: translateX(100%); opacity: 0; }
        to { transform: translateX(0); opacity: 1; }
    }
    @keyframes slideOutRight {
        from { transform: translateX(0); opacity: 1; }
        to { transform: translateX(100%); opacity: 0; }
    }
`;
document.head.appendChild(notifStyle);

// Переключение табов в галерее
function initGalleryTabs() {
    const tabs = document.querySelectorAll('.gallery-tab');
    const interiors = document.querySelector('.gallery-grid.interior');
    const foods = document.querySelector('.gallery-grid.food');
    
    if (!tabs.length || !interiors || !foods) return;
    
    tabs.forEach(tab => {
        tab.addEventListener('click', () => {
            const galleryType = tab.dataset.gallery;
            
            tabs.forEach(t => t.classList.remove('active'));
            tab.classList.add('active');
            
            if (galleryType === 'interior') {
                interiors.classList.add('active');
                foods.classList.remove('active');
            } else {
                foods.classList.add('active');
                interiors.classList.remove('active');
            }
        });
    });
}

// Оптимизация для медленных сетей
if ('connection' in navigator) {
    const connection = navigator.connection;
    if (connection.saveData || connection.effectiveType?.includes('2g')) {
        const images = document.querySelectorAll('img[loading="lazy"]');
        images.forEach(img => {
            img.style.opacity = '0.8';
        });
    }
}