// 本草慧通 - 中医健康服务平台交互功能
// 页面导航功能
function setupNavigation() {
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', function (e) {
            e.preventDefault();
            // 更新导航激活状态
            document.querySelectorAll('.nav-link').forEach(el => {
                el.classList.remove('active');
            });
            this.classList.add('active');

            // 获取目标页面的 URL
            const targetUrl = this.getAttribute('href');
            // 跳转到目标页面
            window.location.href = targetUrl;
        });
    });

    // 汉堡菜单功能
    document.querySelector('.hamburger').addEventListener('click', function () {
        document.querySelector('.nav-links').classList.toggle('active');
    });
}

// 轮播图功能
function setupBannerSlider() {
    let currentSlide = 0;
    const slides = document.querySelectorAll('.banner-slide');
    const dots = document.querySelectorAll('.banner-dot');
    const prevButton = document.querySelector('.banner-prev');
    const nextButton = document.querySelector('.banner-next');

    if (slides.length === 0) return;

    function showSlide(index) {
        // 隐藏所有幻灯片
        slides.forEach(slide => slide.classList.remove('active'));
        dots.forEach(dot => dot.classList.remove('active'));

        // 显示当前幻灯片
        slides[index].classList.add('active');
        dots[index].classList.add('active');
        currentSlide = index;
    }

    // 自动轮播
    function nextSlide() {
        let next = currentSlide + 1;
        if (next >= slides.length) next = 0;
        showSlide(next);
    }

    // 添加点按事件
    dots.forEach((dot, index) => {
        dot.addEventListener('click', () => {
            showSlide(index);
        });
    });

    // 左切换按钮事件
    if (prevButton) {
        prevButton.addEventListener('click', () => {
            let prev = currentSlide - 1;
            if (prev < 0) prev = slides.length - 1;
            showSlide(prev);
        });
    }

    // 右切换按钮事件
    if (nextButton) {
        nextButton.addEventListener('click', () => {
            nextSlide();
        });
    }

    // 启动轮播
    let slideInterval = setInterval(nextSlide, 5000);

    // 鼠标悬停时暂停轮播
    const banner = document.querySelector('.banner');
    banner.addEventListener('mouseenter', () => {
        clearInterval(slideInterval);
    });

    banner.addEventListener('mouseleave', () => {
        slideInterval = setInterval(nextSlide, 5000);
    });
}

// 其他按钮事件
function setupButtonEvents() {
    // 体质测试按钮
    const testButton = document.querySelector('.test-button');
    if (testButton) {
        testButton.addEventListener('click', function () {
            alert('开始中医九型体质测试');
        });
    }

    // 咨询按钮
    document.querySelectorAll('.consult-button').forEach(button => {
        button.addEventListener('click', function () {
            if (!this.disabled) {
                const expertName = this.closest('.expert-card') ? 
                    this.closest('.expert-card').querySelector('h4').textContent : 
                    'AI医生';
                alert(`开始咨询: ${expertName}`);
            }
        });
    });

    // 轮播按钮
    document.querySelectorAll('.banner-button').forEach(button => {
        button.addEventListener('click', function () {
            alert('开始探索本草慧通');
        });
    });
}

// 功能卡片点击效果
function setupFeatureCards() {
    document.querySelectorAll('.feature-card, .feature-item').forEach(card => {
        card.addEventListener('click', function () {
            const title = this.querySelector('h3')?.textContent || '该功能';
            alert(`进入功能: ${title}`);
        });
    });
}

// 个人中心健康图表
function setupHealthChart() {
    const healthChart = document.getElementById('healthChart');
    if (!healthChart) return;
    
    const ctx = healthChart.getContext('2d');
    new Chart(ctx, {
        type: 'line',
        data: {
            labels: ['1月', '2月', '3月', '4月', '5月', '6月'],
            datasets: [{
                label: '体质指数',
                data: [65, 70, 75, 73, 78, 82],
                borderColor: '#4caf50',
                backgroundColor: 'rgba(76, 175, 80, 0.1)',
                tension: 0.3,
                fill: true
            }, {
                label: '睡眠质量',
                data: [60, 65, 70, 75, 78, 85],
                borderColor: '#2196f3',
                backgroundColor: 'rgba(33, 150, 243, 0.1)',
                tension: 0.3,
                fill: true
            }]
        },
        options: {
            responsive: true,
            plugins: {
                legend: {
                    position: 'top',
                },
                title: {
                    display: true,
                    text: '健康趋势分析'
                }
            },
            scales: {
                y: {
                    min: 50,
                    max: 100,
                    ticks: {
                        callback: function(value) {
                            return value + '%';
                        }
                    }
                }
            }
        }
    });
}

// 分类标签切换
function setupCategoryTabs() {
    document.querySelectorAll('.category-tab').forEach(tab => {
        tab.addEventListener('click', function() {
            this.parentNode.querySelectorAll('.category-tab').forEach(t => {
                t.classList.remove('active');
            });
            this.classList.add('active');
        });
    });
}

// 诊断标签切换
function setupDiagnoseTabs() {
    document.querySelectorAll('.diagnose-tab').forEach(tab => {
        tab.addEventListener('click', function() {
            const tabId = this.getAttribute('data-tab');
            
            // 更新标签激活状态
            this.parentNode.querySelectorAll('.diagnose-tab').forEach(t => {
                t.classList.remove('active');
            });
            this.classList.add('active');
            
            // 显示对应内容
            document.querySelectorAll('.diagnose-content').forEach(content => {
                content.classList.remove('active');
            });
            document.getElementById(tabId).classList.add('active');
        });
    });
}

// 添加到购物车
function setupCartFunctionality() {
    document.querySelectorAll('.add-to-cart').forEach(button => {
        button.addEventListener('click', function() {
            const badge = document.querySelector('.badge');
            if (!badge) return;
            
            let count = parseInt(badge.textContent);
            badge.textContent = count + 1;
            
            // 添加动画效果
            badge.style.transform = 'scale(1.5)';
            setTimeout(() => {
                badge.style.transform = 'scale(1)';
            }, 300);
            
            alert('商品已添加到购物车');
        });
    });
}

// 文件上传区域效果
function setupFileUpload() {
    const uploadArea = document.querySelector('.upload-area');
    if (!uploadArea) return;
    
    uploadArea.addEventListener('dragover', function(e) {
        e.preventDefault();
        this.style.borderColor = '#4CAF50';
        this.style.backgroundColor = 'rgba(76, 175, 80, 0.1)';
    });
    
    uploadArea.addEventListener('dragleave', function() {
        this.style.borderColor = '#e0e0e0';
        this.style.backgroundColor = '';
    });
    
    uploadArea.addEventListener('drop', function(e) {
        e.preventDefault();
        this.style.borderColor = '#4CAF50';
        this.style.backgroundColor = 'rgba(76, 175, 80, 0.1)';
        alert('文件已上传');
    });
}

// 商品分类筛选功能
function setupProductFilter() {
    const tabs = document.querySelectorAll('.category-tab');
    const products = document.querySelectorAll('.product-card');
    
    // 筛选函数：只显示选中分类的商品
    function filterProducts(category) {
        products.forEach(product => {
            // 统一逻辑：所有分类都只显示对应分类的商品
            product.style.display = product.dataset.category === category ? 'block' : 'none';
        });
    }
    
    // 获取当前激活的标签
    const activeTab = document.querySelector('.category-tab.active');
    // 初始筛选：只显示激活分类的商品
    if (activeTab) {
        filterProducts(activeTab.dataset.category);
    }
    
    // 为每个标签添加点击事件
    tabs.forEach(tab => {
        tab.addEventListener('click', function() {
            // 更新标签激活状态
            tabs.forEach(t => t.classList.remove('active'));
            this.classList.add('active');
            // 获取当前选择的分类
            const category = this.dataset.category;
            // 筛选并显示对应分类的商品
            filterProducts(category);
        });
    });
}

// 养生课堂页面专属功能
function setupHealthClassPage() {
    // 添加页面检测
    if (!document.getElementById('health-class')) return;
    
    // 获取DOM元素
    const dropdownTab = document.querySelector('.category-tab.dropdown');
    const dropdownMenu = document.querySelector('.dropdown-menu');
    const dropdownItems = document.querySelectorAll('.dropdown-item');
    const categoryTabs = document.querySelectorAll('.category-tab');
    const courseCards = document.querySelectorAll('.course-card');
    const mobileMenuButton = document.querySelector('.hamburger');
    const mobileMenu = document.querySelector('.nav-links');

    // 移动菜单切换
    if (mobileMenuButton && mobileMenu) {
        mobileMenuButton.addEventListener('click', function() {
            mobileMenu.classList.toggle('active');
        });
    }

    // 专题系列下拉菜单交互
    if (dropdownTab) {
        dropdownTab.addEventListener('click', function(e) {
            e.stopPropagation();
            dropdownMenu.classList.toggle('active');
            dropdownTab.classList.toggle('active');

            const icon = dropdownTab.querySelector('.dropdown-icon');
            if (dropdownMenu.classList.contains('active')) {
                icon.classList.add('fa-chevron-up');
                icon.classList.remove('fa-chevron-down');
            } else {
                icon.classList.add('fa-chevron-down');
                icon.classList.remove('fa-chevron-up');
            }
        });

        // 点击页面其他地方关闭下拉菜单
        document.addEventListener('click', function() {
            if (dropdownMenu.classList.contains('active')) {
                dropdownMenu.classList.remove('active');
                dropdownTab.classList.remove('active');

                const icon = dropdownTab.querySelector('.dropdown-icon');
                icon.classList.add('fa-chevron-down');
                icon.classList.remove('fa-chevron-up');
            }
        });
    }

    // 下拉菜单项点击事件
    if (dropdownItems.length) {
        dropdownItems.forEach(item => {
            item.addEventListener('click', function(e) {
                e.stopPropagation();

                // 移除其他菜单项的选中状态
                dropdownItems.forEach(i => {
                    i.classList.remove('active');
                });

                // 设置当前菜单项为选中状态
                this.classList.add('active');

                // 移除所有分类标签的选中状态
                categoryTabs.forEach(t => {
                    t.classList.remove('active');
                });

                // 激活下拉菜单的父标签
                dropdownTab.classList.add('active');

                // 显示对应分类的课程
                const category = this.dataset.category;
                showCoursesByCategory(category);
            });
        });
    }

    // 分类标签点击事件
    if (categoryTabs.length) {
        categoryTabs.forEach(tab => {
            if (!tab.classList.contains('dropdown')) {
                tab.addEventListener('click', function() {
                    // 移除其他分类标签的选中状态
                    categoryTabs.forEach(t => {
                        t.classList.remove('active');
                    });

                    // 设置当前分类标签为选中状态
                    this.classList.add('active');

                    // 移除所有下拉菜单项的选中状态
                    dropdownItems.forEach(item => {
                        item.classList.remove('active');
                    });

                    // 关闭下拉菜单
                    if (dropdownMenu.classList.contains('active')) {
                        dropdownMenu.classList.remove('active');

                        const icon = dropdownTab.querySelector('.dropdown-icon');
                        icon.classList.add('fa-chevron-down');
                        icon.classList.remove('fa-chevron-up');
                    }

                    // 显示对应分类的课程
                    const category = this.dataset.category;
                    showCoursesByCategory(category);
                });
            }
        });
    }

    // 根据分类显示课程
    function showCoursesByCategory(selectedCategory) {
        courseCards.forEach(card => {
            const categories = card.dataset.category.split(' ');
            
            if (selectedCategory === '全部课程') {
                card.style.display = 'block';
            } else if (selectedCategory === '专题系列') {
                card.style.display = (
                    categories.includes('职场人群') || 
                    categories.includes('孕产妇') || 
                    categories.includes('中老年')
                ) ? 'block' : 'none';
            } else {
                card.style.display = categories.includes(selectedCategory) 
                    ? 'block' : 'none';
            }
        });
    }

    // 初始化显示全部课程
    showCoursesByCategory('全部课程');
}

// 页面加载完成后初始化所有功能
document.addEventListener('DOMContentLoaded', function() {
    setupNavigation();
    setupBannerSlider();
    setupHealthChart();
    setupFeatureCards();
    setupCategoryTabs();
    setupDiagnoseTabs();
    setupCartFunctionality();
    setupFileUpload();
    setupButtonEvents();
    setupProductFilter(); // 添加商品分类筛选功能
    setupHealthClassPage();
});