// ===== NAVBAR =====
const navbar = document.getElementById('navbar');
const navToggle = document.getElementById('navToggle');
const navLinks = document.getElementById('navLinks');

window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 60);
});

navToggle.addEventListener('click', () => {
    navToggle.classList.toggle('active');
    navLinks.classList.toggle('open');
});

document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
        navToggle.classList.remove('active');
        navLinks.classList.remove('open');
    });
});

// ===== SCROLL REVEAL =====
const revealElements = document.querySelectorAll('.reveal');
const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry, index) => {
        if (entry.isIntersecting) {
            setTimeout(() => {
                entry.target.classList.add('visible');
            }, index * 100);
            revealObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

revealElements.forEach(el => revealObserver.observe(el));

// ===== HERO PARTICLES =====
function createParticles() {
    const container = document.getElementById('heroParticles');
    if (!container) return;
    for (let i = 0; i < 20; i++) {
        const p = document.createElement('div');
        p.className = 'particle';
        p.style.left = Math.random() * 100 + '%';
        p.style.animationDelay = Math.random() * 8 + 's';
        p.style.animationDuration = (6 + Math.random() * 6) + 's';
        p.style.width = p.style.height = (2 + Math.random() * 4) + 'px';
        container.appendChild(p);
    }
}
createParticles();

// ===== COUNTER ANIMATION =====
function animateCounters() {
    document.querySelectorAll('.stat-num').forEach(counter => {
        const target = parseInt(counter.dataset.count);
        const duration = 2000;
        const start = performance.now();
        
        function update(now) {
            const elapsed = now - start;
            const progress = Math.min(elapsed / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 3);
            counter.textContent = Math.floor(eased * target);
            if (progress < 1) requestAnimationFrame(update);
        }
        requestAnimationFrame(update);
    });
}

const heroObserver = new IntersectionObserver((entries) => {
    if (entries[0].isIntersecting) {
        animateCounters();
        heroObserver.disconnect();
    }
}, { threshold: 0.3 });

const heroStats = document.querySelector('.hero-stats');
if (heroStats) heroObserver.observe(heroStats);

// ===== MENU FILTER =====
document.querySelectorAll('.filter-btn').forEach(btn => {
    btn.addEventListener('click', () => {
        document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        const filter = btn.dataset.filter;
        
        document.querySelectorAll('.menu-card').forEach(card => {
            if (filter === 'all' || card.dataset.category === filter) {
                card.classList.remove('hidden');
                card.style.animation = 'fadeInUp 0.5s ease-out';
            } else {
                card.classList.add('hidden');
            }
        });
    });
});

// ===== TESTIMONIAL CAROUSEL =====
const track = document.getElementById('testimonialTrack');
const dotsContainer = document.getElementById('carouselDots');
let currentSlide = 0;
let totalSlides = 0;
let autoSlideInterval;

function initCarousel() {
    if (!track) return;
    const cards = track.querySelectorAll('.testimonial-card');
    totalSlides = cards.length;
    
    // Create dots
    for (let i = 0; i < totalSlides; i++) {
        const dot = document.createElement('span');
        dot.className = 'dot' + (i === 0 ? ' active' : '');
        dot.addEventListener('click', () => goToSlide(i));
        dotsContainer.appendChild(dot);
    }
    
    startAutoSlide();
}

function goToSlide(index) {
    currentSlide = index;
    track.style.transform = `translateX(-${currentSlide * 100}%)`;
    dotsContainer.querySelectorAll('.dot').forEach((d, i) => {
        d.classList.toggle('active', i === currentSlide);
    });
}

function nextSlide() {
    goToSlide((currentSlide + 1) % totalSlides);
}

function prevSlide() {
    goToSlide((currentSlide - 1 + totalSlides) % totalSlides);
}

function startAutoSlide() {
    autoSlideInterval = setInterval(nextSlide, 5000);
}

document.getElementById('nextBtn')?.addEventListener('click', () => {
    clearInterval(autoSlideInterval);
    nextSlide();
    startAutoSlide();
});

document.getElementById('prevBtn')?.addEventListener('click', () => {
    clearInterval(autoSlideInterval);
    prevSlide();
    startAutoSlide();
});

initCarousel();

// ===== CONTACT FORM =====
document.getElementById('contactForm')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('formName').value;
    alert(`Cảm ơn ${name}! Huyền Ngân đã nhận được tin nhắn của bạn. Chúng mình sẽ liên hệ lại sớm nhất ❤️`);
    e.target.reset();
});

// ===== CHATBOT =====
const chatWindow = document.getElementById('chatWindow');
const chatFab = document.getElementById('chatFab');
const chatMessages = document.getElementById('chatMessages');
const chatInput = document.getElementById('chatInput');
const quickRepliesEl = document.getElementById('quickReplies');
const fabBadge = document.getElementById('fabBadge');
let chatOpen = false;
let chatInitialized = false;

function toggleChat() {
    chatOpen = !chatOpen;
    chatWindow.classList.toggle('open', chatOpen);
    chatFab.classList.toggle('active', chatOpen);
    
    if (chatOpen) {
        fabBadge.classList.add('hidden');
        if (!chatInitialized) {
            initChat();
            chatInitialized = true;
        }
        chatInput.focus();
    }
}

function openChat() {
    if (!chatOpen) toggleChat();
}

function initChat() {
    addBotMessage('Xin chào bạn! 🎂 Cảm ơn bạn đã ghé thăm Huyền Ngân Bakery!');
    setTimeout(() => {
        addBotMessage('Mình có thể giúp gì cho bạn hôm nay? 😊');
        showQuickReplies([
            { text: '🎂 Xem bánh kem', value: 'bánh kem' },
            { text: '🥐 Bánh mì & nướng', value: 'bánh mì' },
            { text: '🍪 Cookies', value: 'cookies' },
            { text: '📞 Đặt hàng', value: 'đặt hàng' },
            { text: '⏰ Giờ mở cửa', value: 'giờ mở cửa' }
        ]);
    }, 800);
}

function addBotMessage(text) {
    const bubble = document.createElement('div');
    bubble.className = 'chat-bubble bot';
    bubble.innerHTML = text;
    chatMessages.appendChild(bubble);
    chatMessages.scrollTop = chatMessages.scrollHeight;
}

function addUserMessage(text) {
    const bubble = document.createElement('div');
    bubble.className = 'chat-bubble user';
    bubble.textContent = text;
    chatMessages.appendChild(bubble);
    chatMessages.scrollTop = chatMessages.scrollHeight;
}

function showTyping() {
    const bubble = document.createElement('div');
    bubble.className = 'chat-bubble bot typing';
    bubble.innerHTML = '<div class="typing-dots"><span></span><span></span><span></span></div>';
    chatMessages.appendChild(bubble);
    chatMessages.scrollTop = chatMessages.scrollHeight;
    return bubble;
}

function showQuickReplies(replies) {
    quickRepliesEl.innerHTML = '';
    replies.forEach(r => {
        const btn = document.createElement('button');
        btn.className = 'quick-reply';
        btn.textContent = r.text;
        btn.addEventListener('click', () => {
            quickRepliesEl.innerHTML = '';
            addUserMessage(r.text);
            processMessage(r.value);
        });
        quickRepliesEl.appendChild(btn);
    });
}

function sendMessage() {
    const text = chatInput.value.trim();
    if (!text) return;
    
    addUserMessage(text);
    chatInput.value = '';
    quickRepliesEl.innerHTML = '';
    processMessage(text.toLowerCase());
}

chatInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') sendMessage();
});

function processMessage(input) {
    const typing = showTyping();
    
    setTimeout(() => {
        typing.remove();
        
        // === Chào hỏi ===
        if (matchAny(input, ['xin chào', 'chào', 'hello', 'hi', 'hey'])) {
            addBotMessage('Chào bạn! 🙏 Rất vui được gặp bạn! Huyền Ngân có thể giúp gì cho bạn ạ?');
            showMainMenu();
        }
        // === Bánh kem ===
        else if (matchAny(input, ['bánh kem', 'kem', 'cake', 'sinh nhật'])) {
            addBotMessage('🎂 <strong>Các loại bánh kem của Huyền Ngân:</strong><br><br>' +
                '🌸 <strong>Kem bơ Hàn Quốc</strong> — Từ 350.000₫<br>' +
                'Bơ Président Pháp, trang trí hoa hồng tinh tế<br><br>' +
                '🍰 <strong>Kem tươi</strong> — Từ 280.000₫<br>' +
                'Nhẹ nhàng, thơm ngon, không ngọt gắt<br><br>' +
                '🍫 <strong>Tiramisu</strong> — Từ 320.000₫<br>' +
                'Mascarpone + espresso, công thức chuẩn Ý<br><br>' +
                '🧁 <strong>Mousse</strong> — Từ 300.000₫<br>' +
                'Mịn màng, tan trên đầu lưỡi<br><br>' +
                '💛 Tất cả đều KHÔNG phẩm màu công nghiệp, KHÔNG chất bảo quản!');
            showQuickReplies([
                { text: '📞 Đặt bánh kem', value: 'đặt hàng' },
                { text: '💰 Bảng giá chi tiết', value: 'giá' },
                { text: '◀ Quay lại', value: 'menu' }
            ]);
        }
        // === Bánh mì ===
        else if (matchAny(input, ['bánh mì', 'croissant', 'bread', 'nướng'])) {
            addBotMessage('🥐 <strong>Bánh mì & Bánh nướng:</strong><br><br>' +
                '🥐 <strong>Croissant bơ Pháp</strong> — 35.000₫<br>' +
                '27 lớp bơ, nướng mới mỗi sáng từ 4h<br><br>' +
                '🥖 <strong>Baguette</strong> — 25.000₫<br>' +
                'Giòn vỏ, ruột mềm, thơm lừng<br><br>' +
                '🍞 <strong>Bánh mì ngọt</strong> — 20.000₫<br>' +
                'Mềm bông, nhân đa dạng<br><br>' +
                '🥮 <strong>Danish Pastry</strong> — 40.000₫<br>' +
                'Giòn xốp, nhân kem custard');
            showQuickReplies([
                { text: '📞 Đặt hàng', value: 'đặt hàng' },
                { text: '◀ Quay lại', value: 'menu' }
            ]);
        }
        // === Cookies ===
        else if (matchAny(input, ['cookies', 'cookie', 'pastry', 'socola', 'chocolate'])) {
            addBotMessage('🍪 <strong>Cookies & Pastry:</strong><br><br>' +
                '🍪 <strong>Cookies Socola Bỉ</strong> — 25.000₫/cái<br>' +
                'Callebaut Belgium, giòn bên ngoài mềm dẻo bên trong<br><br>' +
                '🧁 <strong>Cookies Bơ</strong> — 20.000₫/cái<br>' +
                'Bơ Président 100%, tan ngay đầu lưỡi<br><br>' +
                '🍩 <strong>Eclair</strong> — 35.000₫<br>' +
                'Vỏ giòn, nhân kem tươi<br><br>' +
                '📦 Hộp quà tặng 12 cái — Từ 250.000₫');
            showQuickReplies([
                { text: '🎁 Quà tặng doanh nghiệp', value: 'quà tặng' },
                { text: '📞 Đặt hàng', value: 'đặt hàng' },
                { text: '◀ Quay lại', value: 'menu' }
            ]);
        }
        // === Đặt hàng ===
        else if (matchAny(input, ['đặt hàng', 'đặt', 'order', 'mua'])) {
            addBotMessage('📞 <strong>Để đặt hàng, bạn có thể liên hệ:</strong><br><br>' +
                '📞 Hotline: <strong>0917 551 111</strong><br>' +
                '💬 Zalo: 0917 551 111<br>' +
                '📱 Facebook: Huyền Ngân Bakery<br><br>' +
                '🙏 Huyền Ngân cảm ơn bạn — ân nhân của chúng mình! Chúng mình sẽ tư vấn và phục vụ bạn tận tâm nhất ❤️');
            showQuickReplies([
                { text: '⏰ Giờ mở cửa', value: 'giờ mở cửa' },
                { text: '🚚 Giao hàng', value: 'giao hàng' },
                { text: '◀ Quay lại', value: 'menu' }
            ]);
        }
        // === Giờ mở cửa ===
        else if (matchAny(input, ['giờ', 'mở cửa', 'giờ mở', 'thời gian', 'khi nào'])) {
            addBotMessage('⏰ <strong>Giờ mở cửa:</strong><br><br>' +
                '🕐 Thứ 2 – Chủ nhật: <strong>6:00 — 22:30</strong><br><br>' +
                '📍 Hệ thống Cửa hàng:<br>- 17-19 Đinh Công Tráng, TP. Thanh Hoá<br>- 36-41 Lê Lợi, Hà Đông, Hà Nội<br><br>' +
                '💛 Huyền Ngân rất vui được phục vụ bạn ạ!');
            showQuickReplies([
                { text: '🚚 Giao hàng', value: 'giao hàng' },
                { text: '📞 Liên hệ', value: 'đặt hàng' },
                { text: '◀ Quay lại', value: 'menu' }
            ]);
        }
        // === Giao hàng ===
        else if (matchAny(input, ['giao hàng', 'ship', 'delivery', 'giao'])) {
            addBotMessage('🚚 <strong>Dịch vụ giao hàng:</strong><br><br>' +
                '✅ Giao hàng nội thành Thanh Hoá & Hà Nội<br>' +
                '✅ Gói cẩn thận, đảm bảo nguyên vẹn<br>' +
                '✅ Giao đúng giờ cam kết — vì đó là "lời chúc" của bạn!<br><br>' +
                '💰 Phí giao hàng: 20.000₫ – 40.000₫ tùy khoảng cách<br>' +
                '🎁 MIỄN PHÍ giao cho đơn từ 500.000₫<br><br>' +
                '📞 Gọi <strong>0917 551 111</strong> để đặt giao!');
            showQuickReplies([
                { text: '📞 Đặt hàng', value: 'đặt hàng' },
                { text: '◀ Quay lại', value: 'menu' }
            ]);
        }
        // === Giá ===
        else if (matchAny(input, ['giá', 'bao nhiêu', 'price', 'bảng giá'])) {
            addBotMessage('💰 <strong>Bảng giá tham khảo:</strong><br><br>' +
                '🎂 Bánh kem bơ HQ: từ 350.000₫<br>' +
                '🎂 Bánh kem tươi: từ 280.000₫<br>' +
                '🍰 Tiramisu: từ 320.000₫<br>' +
                '🥐 Croissant: 35.000₫/cái<br>' +
                '🍪 Cookies: từ 20.000₫/cái<br>' +
                '📦 Hộp quà: từ 250.000₫<br><br>' +
                '📞 Liên hệ <strong>0917 551 111</strong> để biết giá chính xác theo size và yêu cầu riêng!');
            showQuickReplies([
                { text: '📞 Đặt hàng', value: 'đặt hàng' },
                { text: '◀ Quay lại', value: 'menu' }
            ]);
        }
        // === Quà tặng ===
        else if (matchAny(input, ['quà', 'tặng', 'gift', 'doanh nghiệp', 'công ty'])) {
            addBotMessage('🎁 <strong>Dịch vụ quà tặng doanh nghiệp:</strong><br><br>' +
                '✅ In logo công ty trên hộp bánh<br>' +
                '✅ Thiết kế hộp quà riêng theo yêu cầu<br>' +
                '✅ Số lượng lớn — giá ưu đãi<br>' +
                '✅ Phù hợp: Tết, Trung thu, kỷ niệm, sự kiện<br><br>' +
                '📞 Liên hệ <strong>0917 551 111</strong> để được tư vấn!');
            showQuickReplies([
                { text: '📞 Liên hệ', value: 'đặt hàng' },
                { text: '◀ Quay lại', value: 'menu' }
            ]);
        }
        // === Cảm ơn ===
        else if (matchAny(input, ['cảm ơn', 'thank', 'thanks', 'tks'])) {
            addBotMessage('🙏 Huyền Ngân cảm ơn bạn rất nhiều! Bạn chính là ân nhân của chúng mình ❤️<br><br>Chúc bạn một ngày thật ngọt ngào! 🎂✨');
            showQuickReplies([
                { text: '◀ Quay lại', value: 'menu' }
            ]);
        }
        // === Menu / quay lại ===
        else if (matchAny(input, ['menu', 'quay lại', 'back', 'help', 'giúp'])) {
            showMainMenu();
        }
        // === Default ===
        else {
            addBotMessage('Cảm ơn bạn đã nhắn tin! 🙏 Để được tư vấn chi tiết hơn, bạn vui lòng:<br><br>' +
                '📞 Gọi: <strong>0917 551 111</strong><br>' +
                '💬 Hoặc chọn một trong các mục bên dưới:');
            showMainMenu();
        }
    }, 1000 + Math.random() * 500);
}

function showMainMenu() {
    showQuickReplies([
        { text: '🎂 Bánh kem', value: 'bánh kem' },
        { text: '🥐 Bánh mì', value: 'bánh mì' },
        { text: '🍪 Cookies', value: 'cookies' },
        { text: '📞 Đặt hàng', value: 'đặt hàng' },
        { text: '⏰ Giờ mở cửa', value: 'giờ mở cửa' },
        { text: '🚚 Giao hàng', value: 'giao hàng' },
        { text: '💰 Bảng giá', value: 'giá' },
        { text: '🎁 Quà tặng DN', value: 'quà tặng' }
    ]);
}

function matchAny(input, keywords) {
    return keywords.some(kw => input.includes(kw));
}

// Quick view placeholder
function openQuickView(id) {
    openChat();
    const map = {
        cake1: 'bánh kem',
        cake2: 'bánh kem',
        bread1: 'bánh mì',
        cookies1: 'cookies',
        seasonal1: 'quà tặng'
    };
    if (map[id]) {
        addUserMessage('Tôi muốn tìm hiểu về sản phẩm này');
        processMessage(map[id]);
    }
}
