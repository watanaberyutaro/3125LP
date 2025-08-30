// AOS初期化風の独自アニメーション
document.addEventListener('DOMContentLoaded', function() {
    // データ属性でアニメーション制御
    const animateElements = document.querySelectorAll('[data-aos]');
    
    const animateOnScroll = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const element = entry.target;
                const animation = element.dataset.aos;
                const delay = element.dataset.aosDelay || 0;
                
                setTimeout(() => {
                    element.classList.add('aos-animate');
                    element.classList.add(`aos-${animation}`);
                }, delay);
                
                animateOnScroll.unobserve(element);
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });
    
    animateElements.forEach(el => {
        animateOnScroll.observe(el);
    });
});

// カウントダウンタイマー
let countdownValue = 10;
const countdownElement = document.getElementById('countdown');
if (countdownElement) {
    setInterval(() => {
        countdownValue = Math.max(3, countdownValue - Math.floor(Math.random() * 2));
        countdownElement.textContent = countdownValue;
    }, 30000);
}

// 実績数値のカウントアップ
const achievementObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const numbers = entry.target.querySelectorAll('.achievement-number');
            numbers.forEach(num => {
                const target = parseInt(num.dataset.target);
                const duration = 2000;
                const step = target / (duration / 16);
                let current = 0;
                
                const updateNumber = () => {
                    current += step;
                    if (current < target) {
                        num.textContent = Math.floor(current);
                        requestAnimationFrame(updateNumber);
                    } else {
                        num.textContent = target;
                    }
                };
                
                updateNumber();
            });
            achievementObserver.unobserve(entry.target);
        }
    });
});

const achievementBar = document.querySelector('.achievement-bar');
if (achievementBar) {
    achievementObserver.observe(achievementBar);
}

// スムーススクロール
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            const headerOffset = 80;
            const elementPosition = target.getBoundingClientRect().top;
            const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

            window.scrollTo({
                top: offsetPosition,
                behavior: 'smooth'
            });
        }
    });
});

// フォーム送信処理
const contactForm = document.getElementById('contactForm');
if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // ボタンにローディング状態を追加
        const submitBtn = this.querySelector('.btn-submit');
        const originalHTML = submitBtn.innerHTML;
        submitBtn.innerHTML = '<span class="spinner"></span> 送信中...';
        submitBtn.disabled = true;
        
        // フォームデータの取得
        const formData = new FormData(this);
        const data = {};
        formData.forEach((value, key) => {
            data[key] = value;
        });
        
        // バリデーション
        if (!data.company || !data.name || !data.email) {
            alert('必須項目を入力してください。');
            submitBtn.innerHTML = originalHTML;
            submitBtn.disabled = false;
            return;
        }
        
        // メールバリデーション
        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailPattern.test(data.email)) {
            alert('正しいメールアドレスを入力してください。');
            submitBtn.innerHTML = originalHTML;
            submitBtn.disabled = false;
            return;
        }
        
        // 送信アニメーション
        setTimeout(() => {
            // 成功メッセージ
            showSuccessMessage();
            
            // フォームをリセット
            this.reset();
            
            // ボタンを元に戻す
            submitBtn.innerHTML = originalHTML;
            submitBtn.disabled = false;
        }, 1500);
    });
}

// 成功メッセージ表示
function showSuccessMessage() {
    const formContainer = document.querySelector('.contact-form');
    const successMessage = document.createElement('div');
    successMessage.className = 'success-overlay';
    successMessage.innerHTML = `
        <div class="success-modal">
            <div class="success-icon">✅</div>
            <h3>資料請求を受け付けました！</h3>
            <p>担当者より2営業日以内にご連絡いたします。</p>
            <p class="success-note">メールボックスをご確認ください。</p>
            <button class="btn btn-primary" onclick="this.parentElement.parentElement.remove()">閉じる</button>
        </div>
    `;
    
    document.body.appendChild(successMessage);
    
    // 5秒後に自動で閉じる
    setTimeout(() => {
        if (successMessage.parentNode) {
            successMessage.remove();
        }
    }, 5000);
}

// スクロール時のヘッダー処理
let lastScroll = 0;
const header = document.querySelector('.header');

window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;
    
    // スクロール量に応じてヘッダーのスタイルを変更
    if (currentScroll > 100) {
        header.classList.add('scrolled');
    } else {
        header.classList.remove('scrolled');
    }
    
    // パララックス効果
    const hero = document.querySelector('.hero');
    if (hero) {
        const scrolled = window.pageYOffset;
        const parallax = hero.querySelector('.floating-shapes');
        if (parallax) {
            parallax.style.transform = `translateY(${scrolled * 0.5}px)`;
        }
    }
    
    lastScroll = currentScroll;
});

// マウス追従エフェクト
document.addEventListener('mousemove', (e) => {
    const cards = document.querySelectorAll('.service-card, .pricing-card, .benefit-card');
    const x = e.clientX;
    const y = e.clientY;
    
    cards.forEach(card => {
        const rect = card.getBoundingClientRect();
        const cardX = rect.left + rect.width / 2;
        const cardY = rect.top + rect.height / 2;
        
        const angleX = (y - cardY) / 30;
        const angleY = (cardX - x) / 30;
        
        if (Math.abs(x - cardX) < 200 && Math.abs(y - cardY) < 200) {
            card.style.transform = `perspective(1000px) rotateX(${angleX}deg) rotateY(${angleY}deg) translateZ(10px)`;
        } else {
            card.style.transform = '';
        }
    });
});

// タイピングアニメーション
function typeWriter(element, text, speed = 50) {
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

// ページロード時のアニメーション
window.addEventListener('load', () => {
    document.body.classList.add('loaded');
    
    // ヒーローテキストのアニメーション
    const heroTitle = document.querySelector('.hero-title');
    if (heroTitle) {
        heroTitle.classList.add('animate-in');
    }
});

// モバイルメニュー
function createMobileMenu() {
    const header = document.querySelector('.header-content');
    const navMenu = document.querySelector('.nav-menu');
    
    if (window.innerWidth <= 768 && !document.querySelector('.mobile-menu-btn')) {
        const mobileMenuBtn = document.createElement('button');
        mobileMenuBtn.className = 'mobile-menu-btn';
        mobileMenuBtn.innerHTML = `
            <span></span>
            <span></span>
            <span></span>
        `;
        
        header.appendChild(mobileMenuBtn);
        
        mobileMenuBtn.addEventListener('click', () => {
            navMenu.classList.toggle('mobile-menu-active');
            mobileMenuBtn.classList.toggle('active');
            document.body.classList.toggle('menu-open');
        });
    }
}

// リサイズ時の処理
window.addEventListener('resize', () => {
    if (window.innerWidth > 768) {
        const mobileBtn = document.querySelector('.mobile-menu-btn');
        if (mobileBtn) {
            mobileBtn.remove();
        }
        document.querySelector('.nav-menu').classList.remove('mobile-menu-active');
        document.body.classList.remove('menu-open');
    } else {
        createMobileMenu();
    }
});

// 初期化
document.addEventListener('DOMContentLoaded', () => {
    createMobileMenu();
    
    // スクロールトリガーアニメーション
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -100px 0px'
    };
    
    const fadeInObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('fade-in-up');
                fadeInObserver.unobserve(entry.target);
            }
        });
    }, observerOptions);
    
    document.querySelectorAll('.service-card, .problem-card, .case-card, .testimonial-card').forEach(el => {
        fadeInObserver.observe(el);
    });
});

// フォーム入力時のリアルタイムバリデーション
const formInputs = document.querySelectorAll('.contact-form input[required], .contact-form select[required]');
formInputs.forEach(input => {
    input.addEventListener('blur', function() {
        validateInput(this);
    });
    
    input.addEventListener('input', function() {
        if (this.value.trim() !== '') {
            this.classList.add('has-value');
        } else {
            this.classList.remove('has-value');
        }
    });
});

function validateInput(input) {
    const parent = input.parentNode;
    
    if (input.value.trim() === '') {
        input.classList.add('error');
        input.classList.remove('success');
        showError(input, '必須項目です');
    } else if (input.type === 'email' && !isValidEmail(input.value)) {
        input.classList.add('error');
        input.classList.remove('success');
        showError(input, '正しいメールアドレスを入力してください');
    } else {
        input.classList.remove('error');
        input.classList.add('success');
        removeError(input);
    }
}

function isValidEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function showError(input, message) {
    removeError(input);
    const error = document.createElement('span');
    error.className = 'error-message';
    error.textContent = message;
    input.parentNode.appendChild(error);
}

function removeError(input) {
    const error = input.parentNode.querySelector('.error-message');
    if (error) {
        error.remove();
    }
}

// カスタムCSS追加
const style = document.createElement('style');
style.textContent = `
    /* モバイルメニュー */
    .mobile-menu-btn {
        display: none;
        flex-direction: column;
        justify-content: space-between;
        width: 30px;
        height: 24px;
        background: transparent;
        border: none;
        cursor: pointer;
        z-index: 1001;
        position: relative;
    }
    
    .mobile-menu-btn span {
        display: block;
        width: 100%;
        height: 3px;
        background: var(--dark-color);
        transition: all 0.3s;
        border-radius: 3px;
    }
    
    .mobile-menu-btn.active span:nth-child(1) {
        transform: rotate(45deg) translate(8px, 8px);
    }
    
    .mobile-menu-btn.active span:nth-child(2) {
        opacity: 0;
    }
    
    .mobile-menu-btn.active span:nth-child(3) {
        transform: rotate(-45deg) translate(8px, -8px);
    }
    
    @media (max-width: 768px) {
        .mobile-menu-btn {
            display: flex;
        }
        
        .nav-menu {
            display: none;
            position: fixed;
            top: 70px;
            left: 0;
            right: 0;
            background: white;
            flex-direction: column;
            padding: 2rem;
            box-shadow: 0 10px 30px rgba(0, 0, 0, 0.1);
            z-index: 999;
        }
        
        .nav-menu.mobile-menu-active {
            display: flex;
        }
        
        body.menu-open {
            overflow: hidden;
        }
    }
    
    /* スクロール時のヘッダー */
    .header.scrolled {
        box-shadow: 0 5px 30px rgba(0, 0, 0, 0.1);
        background: rgba(255, 255, 255, 0.95);
    }
    
    /* フェードインアニメーション */
    .fade-in-up {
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
    
    /* AOSアニメーション */
    [data-aos] {
        opacity: 0;
        transition: all 0.8s ease-out;
    }
    
    .aos-animate {
        opacity: 1;
    }
    
    .aos-fade-up {
        transform: translateY(0) !important;
    }
    
    [data-aos="fade-up"] {
        transform: translateY(30px);
    }
    
    .aos-fade-right {
        transform: translateX(0) !important;
    }
    
    [data-aos="fade-right"] {
        transform: translateX(-30px);
    }
    
    .aos-fade-left {
        transform: translateX(0) !important;
    }
    
    [data-aos="fade-left"] {
        transform: translateX(30px);
    }
    
    .aos-zoom-in {
        transform: scale(1) !important;
    }
    
    [data-aos="zoom-in"] {
        transform: scale(0.9);
    }
    
    .aos-zoom-in-up {
        transform: scale(1) translateY(0) !important;
    }
    
    [data-aos="zoom-in-up"] {
        transform: scale(0.9) translateY(30px);
    }
    
    .aos-flip-left {
        transform: perspective(2000px) rotateY(0) !important;
    }
    
    [data-aos="flip-left"] {
        transform: perspective(2000px) rotateY(-90deg);
    }
    
    .aos-flip-up {
        transform: perspective(2000px) rotateX(0) !important;
    }
    
    [data-aos="flip-up"] {
        transform: perspective(2000px) rotateX(-90deg);
    }
    
    .aos-flip-right {
        transform: perspective(2000px) rotateY(0) !important;
    }
    
    [data-aos="flip-right"] {
        transform: perspective(2000px) rotateY(90deg);
    }
    
    /* フォームバリデーション */
    .form-group input.error,
    .form-group select.error,
    .form-group textarea.error {
        border-color: var(--danger-color);
        animation: shake 0.5s;
    }
    
    .form-group input.success,
    .form-group select.success,
    .form-group textarea.success {
        border-color: var(--secondary-color);
    }
    
    @keyframes shake {
        0%, 100% { transform: translateX(0); }
        25% { transform: translateX(-10px); }
        75% { transform: translateX(10px); }
    }
    
    .error-message {
        color: var(--danger-color);
        font-size: 0.85rem;
        margin-top: 0.25rem;
        display: block;
        animation: slideDown 0.3s ease-out;
    }
    
    @keyframes slideDown {
        from {
            opacity: 0;
            transform: translateY(-10px);
        }
        to {
            opacity: 1;
            transform: translateY(0);
        }
    }
    
    /* ローディングスピナー */
    .spinner {
        display: inline-block;
        width: 20px;
        height: 20px;
        border: 3px solid rgba(255, 255, 255, 0.3);
        border-top-color: white;
        border-radius: 50%;
        animation: spin 0.8s linear infinite;
    }
    
    @keyframes spin {
        to { transform: rotate(360deg); }
    }
    
    /* 成功メッセージ */
    .success-overlay {
        position: fixed;
        top: 0;
        left: 0;
        right: 0;
        bottom: 0;
        background: rgba(0, 0, 0, 0.8);
        display: flex;
        align-items: center;
        justify-content: center;
        z-index: 10000;
        animation: fadeIn 0.3s ease-out;
    }
    
    .success-modal {
        background: white;
        padding: 3rem;
        border-radius: 20px;
        text-align: center;
        max-width: 400px;
        animation: slideUp 0.5s ease-out;
    }
    
    @keyframes slideUp {
        from {
            opacity: 0;
            transform: translateY(50px);
        }
        to {
            opacity: 1;
            transform: translateY(0);
        }
    }
    
    .success-icon {
        font-size: 4rem;
        margin-bottom: 1rem;
        animation: bounceIn 0.8s ease-out;
    }
    
    @keyframes bounceIn {
        0% {
            transform: scale(0);
        }
        50% {
            transform: scale(1.2);
        }
        100% {
            transform: scale(1);
        }
    }
    
    .success-modal h3 {
        color: var(--dark-color);
        margin-bottom: 1rem;
        font-size: 1.5rem;
    }
    
    .success-modal p {
        color: var(--text-color);
        margin-bottom: 0.5rem;
    }
    
    .success-note {
        font-size: 0.9rem;
        opacity: 0.8;
        margin-bottom: 1.5rem !important;
    }
    
    /* ホバーエフェクト強化 */
    .service-card,
    .pricing-card,
    .benefit-card {
        transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
        transform-style: preserve-3d;
    }
    
    /* パフォーマンス最適化 */
    .floating-shapes {
        will-change: transform;
    }
    
    .hero-content * {
        will-change: opacity, transform;
    }
`;
document.head.appendChild(style);