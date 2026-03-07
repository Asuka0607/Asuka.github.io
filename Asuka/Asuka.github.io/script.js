// 工具函数：防抖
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

// 工具函数：节流
function throttle(func, limit) {
    let inThrottle;
    return function(...args) {
        if (!inThrottle) {
            func.apply(this, args);
            inThrottle = true;
            setTimeout(() => inThrottle = false, limit);
        }
    };
}

// 产品卡片折叠/展开功能
function toggleProductCard(header) {
    const card = header.parentElement;
    card.classList.toggle('active');
}

// 等待DOM加载完成
document.addEventListener('DOMContentLoaded', function() {
    // 缓存DOM元素，避免重复查询
    const firstCard = document.querySelector('.product-card');
    const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
    const closeBtn = document.querySelector('.close-btn');
    const mobileMenu = document.querySelector('.mobile-menu');
    const navbar = document.querySelector('.navbar');
    const backToTop = document.querySelector('#back-to-top');
    const navLinks = document.querySelectorAll('.nav-link, .mobile-nav-link');
    const contactForm = document.querySelector('#contact-form');
    const sections = document.querySelectorAll('section');
    const scrollRevealElements = document.querySelectorAll('.scroll-reveal');

    // 默认展开第一个产品卡片
    if (firstCard) {
        firstCard.classList.add('active');
    }

    // 移动端菜单控制
    function toggleMobileMenu() {
        mobileMenu.classList.toggle('open');
        document.body.classList.toggle('overflow-hidden');
    }

    if (mobileMenuBtn) mobileMenuBtn.addEventListener('click', toggleMobileMenu);
    if (closeBtn) closeBtn.addEventListener('click', toggleMobileMenu);

    // 点击移动端导航链接关闭菜单
    document.querySelectorAll('.mobile-nav-link').forEach(link => {
        link.addEventListener('click', toggleMobileMenu);
    });

    // 导航栏滚动效果
    let lastScrollY = window.scrollY;
    function handleNavbarScroll() {
        const currentScrollY = window.scrollY;
        if (currentScrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
        lastScrollY = currentScrollY;
    }

    // 返回顶部按钮控制
    function handleBackToTop() {
        if (window.scrollY > 300) {
            backToTop.classList.add('show');
        } else {
            backToTop.classList.remove('show');
        }
    }

    // 点击返回顶部
    if (backToTop) {
        backToTop.addEventListener('click', function() {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }

    // 平滑滚动到锚点
    function setupSmoothScroll() {
        navLinks.forEach(link => {
            link.addEventListener('click', function(e) {
                const targetId = this.getAttribute('href');
                if (targetId && targetId.startsWith('#')) {
                    e.preventDefault();
                    const targetElement = document.querySelector(targetId);
                    if (targetElement) {
                        const navbarHeight = navbar.offsetHeight;
                        const targetPosition = targetElement.getBoundingClientRect().top + window.pageYOffset - navbarHeight;
                        
                        window.scrollTo({
                            top: targetPosition,
                            behavior: 'smooth'
                        });

                        // 更新活动链接样式
                        navLinks.forEach(navLink => navLink.classList.remove('active'));
                        this.classList.add('active');
                    }
                }
            });
        });
    }

    // 表单提交处理
    function handleFormSubmit(e) {
        e.preventDefault();
        
        const name = document.querySelector('#name').value;
        const phone = document.querySelector('#phone').value;
        const email = document.querySelector('#email').value;
        const message = document.querySelector('#message').value;

        if (!name || !phone || !email || !message) {
            alert('请填写所有必填字段');
            return;
        }

        alert('感谢您的留言，我们会尽快与您联系！');
        contactForm.reset();
    }

    // 滚动显示动画
    function handleScrollReveal() {
        const windowHeight = window.innerHeight;
        scrollRevealElements.forEach(element => {
            const elementTop = element.getBoundingClientRect().top;
            const elementVisible = 150;
            
            if (elementTop < windowHeight - elementVisible) {
                element.classList.add('active');
            }
        });
    }

    // 初始化滚动显示
    function initializeScrollReveal() {
        sections.forEach(section => {
            if (!section.classList.contains('banner') && !section.classList.contains('scroll-reveal')) {
                section.classList.add('scroll-reveal');
            }
        });
    }

    // 导航链接高亮处理
    function updateActiveNavLink() {
        let current = '';
        const scrollPos = window.pageYOffset;

        sections.forEach(section => {
            const sectionTop = section.offsetTop - 150;
            const sectionHeight = section.clientHeight;
            if (scrollPos >= sectionTop && scrollPos < sectionTop + sectionHeight) {
                current = '#' + section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === current) {
                link.classList.add('active');
            }
        });
    }

    // 滚动事件处理（使用节流优化）
    const handleScroll = throttle(function() {
        handleNavbarScroll();
        handleBackToTop();
        handleScrollReveal();
        updateActiveNavLink();
    }, 16);

    window.addEventListener('scroll', handleScroll, { passive: true });

    // 表单提交事件
    if (contactForm) {
        contactForm.addEventListener('submit', handleFormSubmit);
    }

    // 平滑滚动设置
    setupSmoothScroll();

    // 初始化
    initializeScrollReveal();
    handleScrollReveal();
    handleNavbarScroll();
    handleBackToTop();
    updateActiveNavLink();

    // 窗口大小改变时的响应式处理（使用防抖优化）
    const handleResize = debounce(function() {
        if (window.innerWidth > 992 && mobileMenu.classList.contains('open')) {
            mobileMenu.classList.remove('open');
            document.body.classList.remove('overflow-hidden');
        }
    }, 250);

    window.addEventListener('resize', handleResize, { passive: true });

    // 为交互元素添加触摸优化
    const interactiveElements = document.querySelectorAll('.product-card-header, .highlight-item, .mission-item');
    interactiveElements.forEach(element => {
        element.addEventListener('touchstart', function() {
            this.style.transform = 'scale(0.98)';
        }, { passive: true });
        
        element.addEventListener('touchend', function() {
            this.style.transform = 'scale(1)';
        }, { passive: true });
    });

    // 为表单输入添加焦点效果
    const formInputs = document.querySelectorAll('input, textarea');
    formInputs.forEach(input => {
        input.addEventListener('focus', function() {
            this.parentElement.classList.add('focused');
        });
        
        input.addEventListener('blur', function() {
            this.parentElement.classList.remove('focused');
        });
    });
});

// 页面加载完成
window.addEventListener('load', function() {
    document.body.classList.add('loaded');
    
    // 隐藏加载指示器
    const loadingOverlay = document.getElementById('loading-overlay');
    if (loadingOverlay) {
        setTimeout(() => {
            loadingOverlay.classList.add('hidden');
        }, 500);
    }
    
    // 移除不必要的右键菜单禁止
    // document.addEventListener('contextmenu', function(e) {
    //     e.preventDefault();
    // });
});
