// 等待DOM加载完成
document.addEventListener('DOMContentLoaded', function() {
    // 获取DOM元素
    const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
    const closeBtn = document.querySelector('.close-btn');
    const mobileMenu = document.querySelector('.mobile-menu');
    const navbar = document.querySelector('.navbar');
    const backToTop = document.querySelector('#back-to-top');
    const navLinks = document.querySelectorAll('.nav-link, .mobile-nav-link');
    const contactForm = document.querySelector('#contact-form');
    const scrollRevealElements = document.querySelectorAll('.scroll-reveal');

    // 移动端菜单控制
    function toggleMobileMenu() {
        mobileMenu.classList.toggle('open');
        document.body.classList.toggle('overflow-hidden');
    }

    mobileMenuBtn.addEventListener('click', toggleMobileMenu);
    closeBtn.addEventListener('click', toggleMobileMenu);

    // 点击移动端导航链接关闭菜单
    document.querySelectorAll('.mobile-nav-link').forEach(link => {
        link.addEventListener('click', toggleMobileMenu);
    });

    // 导航栏滚动效果
    function handleNavbarScroll() {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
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
    backToTop.addEventListener('click', function() {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });

    // 平滑滚动到锚点
    function setupSmoothScroll() {
        navLinks.forEach(link => {
            link.addEventListener('click', function(e) {
                const targetId = this.getAttribute('href');
                if (targetId.startsWith('#')) {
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
        
        // 获取表单数据
        const name = document.querySelector('#name').value;
        const phone = document.querySelector('#phone').value;
        const email = document.querySelector('#email').value;
        const message = document.querySelector('#message').value;

        // 简单的表单验证
        if (!name || !phone || !email || !message) {
            alert('请填写所有必填字段');
            return;
        }

        // 在实际项目中，这里会发送AJAX请求到服务器
        // 模拟提交成功
        alert('感谢您的留言，我们会尽快与您联系！');
        contactForm.reset();
    }

    // 滚动显示动画
    function handleScrollReveal() {
        scrollRevealElements.forEach(element => {
            const elementTop = element.getBoundingClientRect().top;
            const elementVisible = 150;
            
            if (elementTop < window.innerHeight - elementVisible) {
                element.classList.add('active');
            }
        });
    }

    // 初始设置所有区块为可滚动显示
    function initializeScrollReveal() {
        document.querySelectorAll('section').forEach(section => {
            if (!section.classList.contains('banner')) {
                section.classList.add('scroll-reveal');
            }
        });
    }

    // 初始化函数
    function init() {
        // 设置初始滚动事件处理
        window.addEventListener('scroll', function() {
            handleNavbarScroll();
            handleBackToTop();
            handleScrollReveal();
        });

        // 表单提交事件
        if (contactForm) {
            contactForm.addEventListener('submit', handleFormSubmit);
        }

        // 平滑滚动设置
        setupSmoothScroll();

        // 初始化滚动显示
        initializeScrollReveal();

        // 初始调用一次滚动显示处理
        handleScrollReveal();
        handleNavbarScroll();
        handleBackToTop();

        // 导航链接高亮处理
        function updateActiveNavLink() {
            const sections = document.querySelectorAll('section');
            let current = '';

            sections.forEach(section => {
                const sectionTop = section.offsetTop;
                const sectionHeight = section.clientHeight;
                if (window.pageYOffset >= (sectionTop - 100)) {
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

        // 添加滚动时更新活动导航链接
        window.addEventListener('scroll', updateActiveNavLink);
        updateActiveNavLink(); // 初始调用一次

        // 添加窗口大小改变时的响应式处理
        window.addEventListener('resize', function() {
            if (window.innerWidth > 992 && mobileMenu.classList.contains('open')) {
                mobileMenu.classList.remove('open');
                document.body.classList.remove('overflow-hidden');
            }
        });

        // 为产品和优势项目添加动画效果
        const hoverElements = document.querySelectorAll('.product-item, .advantage-item, .mission-item');
        hoverElements.forEach(element => {
            element.addEventListener('mouseenter', function() {
                this.style.transform = 'translateY(-10px)';
                this.style.boxShadow = '0 15px 30px rgba(0, 0, 0, 0.1)';
            });
            
            element.addEventListener('mouseleave', function() {
                this.style.transform = 'translateY(0)';
                this.style.boxShadow = 'none';
            });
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
    }

    // 启动初始化
    init();
});

// 添加一些额外的辅助函数，增强用户体验
window.addEventListener('load', function() {
    // 页面加载完成后的淡入效果
    document.body.classList.add('loaded');

    // 为SVG图标添加动画
    const animateSVG = function() {
        const svgElements = document.querySelectorAll('svg');
        svgElements.forEach(svg => {
            svg.style.opacity = '0';
            svg.style.transition = 'opacity 0.5s ease';
            setTimeout(() => {
                svg.style.opacity = '1';
            }, 300);
        });
    };

    animateSVG();

    // 为按钮添加微交互
    const buttons = document.querySelectorAll('button, .submit-btn');
    buttons.forEach(button => {
        button.addEventListener('mousedown', function() {
            this.style.transform = 'scale(0.98)';
        });
        
        button.addEventListener('mouseup', function() {
            this.style.transform = 'scale(1)';
        });
        
        button.addEventListener('mouseleave', function() {
            this.style.transform = 'scale(1)';
        });
    });
});

// 防止右键菜单（可选功能）
document.addEventListener('contextmenu', function(e) {
    e.preventDefault();
});