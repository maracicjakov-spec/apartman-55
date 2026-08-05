// ─── Mobile Menu ─────────────────────────────────────────────
const menuBtn     = document.getElementById('menuBtn');
const mobileMenu  = document.getElementById('mobileMenu');
const menuOverlay = document.getElementById('menuOverlay');
const mobileClose = document.getElementById('mobileClose');

function openMenu() {
    mobileMenu.classList.add('open');
    menuOverlay.classList.add('active');
    document.body.style.overflow = 'hidden';
    if (window.__lenis) window.__lenis.stop();
}

function closeMenu() {
    mobileMenu.classList.remove('open');
    menuOverlay.classList.remove('active');
    document.body.style.overflow = '';
    if (window.__lenis) window.__lenis.start();
}

if (menuBtn)     menuBtn.addEventListener('click', openMenu);
if (mobileClose) mobileClose.addEventListener('click', closeMenu);
if (menuOverlay) menuOverlay.addEventListener('click', closeMenu);

document.querySelectorAll('#mobileMenu a').forEach(link => {
    link.addEventListener('click', closeMenu);
});

// ─── Lightbox ────────────────────────────────────────────────
const galleryImages = [
    'img/hero.jpg',
    'img/img1.jpg',
    'img/img2.jpg',
    'img/img3.jpg',
    'img/img4.jpg',
    'img/img5.jpg',
    'img/img6.jpg',
    'img/img7.jpg',
    'img/img8.jpg',
    'img/img9.jpg',
    'img/img11.jpg',
    'img/img12.jpg',
    'img/img10.jpg',
    'img/img13.jpg',
];

let currentIndex = 0;

function openLightbox(index) {
    currentIndex = index;
    const lb      = document.getElementById('lightbox');
    const img     = document.getElementById('lightboxImg');
    const counter = document.getElementById('lightboxCounter');
    img.src = galleryImages[currentIndex];
    counter.textContent = `${currentIndex + 1} / ${galleryImages.length}`;
    lb.style.display = 'flex';
    document.body.style.overflow = 'hidden';
    if (window.__lenis) window.__lenis.stop();
}

function closeLightbox() {
    document.getElementById('lightbox').style.display = 'none';
    document.body.style.overflow = '';
    if (window.__lenis) window.__lenis.start();
}

function lightboxNav(direction) {
    const img = document.getElementById('lightboxImg');
    img.classList.add('fading');
    setTimeout(() => {
        currentIndex = (currentIndex + direction + galleryImages.length) % galleryImages.length;
        img.src = galleryImages[currentIndex];
        document.getElementById('lightboxCounter').textContent = `${currentIndex + 1} / ${galleryImages.length}`;
        img.classList.remove('fading');
    }, 180);
}

// ─── Keyboard navigation ─────────────────────────────────────
document.addEventListener('keydown', e => {
    const lb = document.getElementById('lightbox');
    if (lb.style.display !== 'flex') return;
    if (e.key === 'Escape')     { closeLightbox(); closeMenu(); }
    if (e.key === 'ArrowLeft')  lightboxNav(-1);
    if (e.key === 'ArrowRight') lightboxNav(1);
});

// ─── Touch / swipe support ───────────────────────────────────
let touchStartX = 0;
const lb = document.getElementById('lightbox');

lb.addEventListener('touchstart', e => {
    touchStartX = e.touches[0].clientX;
}, { passive: true });

lb.addEventListener('touchend', e => {
    const diff = touchStartX - e.changedTouches[0].clientX;
    if (Math.abs(diff) > 50) lightboxNav(diff > 0 ? 1 : -1);
}, { passive: true });

// ─── Language Toggle (HR ↔ EN) ───────────────────────────────
const translations = {
    hr: {
        'nav.about':      'O nama',
        'nav.gallery':    'Galerija',
        'nav.reviews':    'Recenzije',
        'nav.location':   'Lokacija',
        'nav.book':       'Rezerviraj',
        'nav.book-mobile':'Rezerviraj odmah',
        'hero.eyebrow':   'Boutique Stay · Rijeka, Hrvatska',
        'hero.sub':       'Otkrijte mir i eleganciju u srcu Rijeke.',
        'hero.cta1':      'Rezervirajte odmah',
        'hero.cta2':      'Pogledaj galeriju',
        'about.label':    'O nama',
        'about.h2':       'Besprijekoran spoj dizajna i udobnosti',
        'about.p1':       'Apartman 55 nudi besprijekoran spoj modernog dizajna i udobnosti. Svaki detalj interijera pažljivo je osmišljen kako bi vaš boravak bio nezaboravan.',
        'about.p2':       'Uživajte u prostranom dnevnom boravku, vrhunski opremljenoj kuhinji i oazi mira u spavaćoj sobi. Lokacija u Bože Starca Jurićeva 55 pruža vam miran odmor uz brzu poveznicu s centrom.',
        'about.stat1':    'm² prostora',
        'about.stat2':    'gosta max.',
        'about.stat3':    'prosječna ocjena',
        'features.label': 'Prednosti',
        'features.h2':    'Zašto odabrati Apartman 55?',
        'feat1.h4':       'Privatni parking',
        'feat1.p':        'Osigurano parking mjesto ispred apartmana — bez stresa pri dolasku.',
        'feat2.h4':       'Brzi Wi-Fi',
        'feat2.p':        'Gigabitna veza za nesmetan rad ili streaming tokom cijelog boravka.',
        'feat3.h4':       'Opremljena kuhinja',
        'feat3.p':        'Potpuno opremljena kuhinja za pripremu obroka po vlastitoj želji.',
        'feat4.h4':       'Mirna lokacija',
        'feat4.p':        'Tiha ulica daleko od gradske buke — savršeno za odmor i opuštanje.',
        'feat5.h4':       'Blizu centra Rijeke',
        'feat5.p':        'Samo nekoliko minuta hoda do Korza, restorana i kulturnih sadržaja.',
        'feat6.h4':       'Self check-in',
        'feat6.p':        'Fleksibilan dolazak u bilo koje doba — pristup bez čekanja.',
        'gallery.label':  'Galerija',
        'gallery.h2':     'Istražite svaki kutak',
        'reviews.label':  'Recenzije',
        'reviews.h2':     'Što kažu naši gosti',
        'review1.text':   '„Prostran, lijep apartman, dobro opremljen i udoban. Vlasnici su vrlo uslužni i gostoljubivi.“',
        'review1.origin': 'Bjelorusija',
        'review2.text':   '„To je bilo jedno od mojih najboljih iskustava. Domaćin je bio vrlo ljubazan i uvijek dostupan za sva pitanja.“',
        'review2.origin': 'Njemačka',
        'review3.text':   '„Pružilo nam je savršeno opuštanje, a ujedno i izvrsne mogućnosti za zabavu.“',
        'review3.origin': 'Mađarska',
        'rating.source':  'Booking.com · 48 recenzija',
        'loc.label':      'Lokacija',
        'loc.h2':         'U srcu Rijeke',
        'loc.desc':       'Smješteni na mirnoj adresi Ul. Bože Starca Jurićeva 55, Rijeka — u tišini gradske četvrti, a svega nekoliko minuta od Korza i svih sadržaja koje Rijeka nudi.',
        'amen.wifi':      'Brzi Wi-Fi',
        'amen.parking':   'Privatni parking',
        'amen.ac':        'Klima uređaj',
        'amen.tv':        'Smart TV',
        'amen.coffee':    'Aparat za kavu',
        'amen.terrace':   'Prostrana terasa',
        'loc.map-cta':    'Otvori u Google Mapsu',
        'okolica.label':  'Lokacija',
        'okolica.h2':     'Okolica apartmana',
        'okolica.btn1':   'Pronađi raspoložive datume',
        'okolica.btn2':   'Dobra lokacija – prikaži kartu',
        'okolica.subtitle':'Što je u blizini',
        'cat.landmarks':  'Znamenitosti',
        'cat.restaurants':'Restorani i kafići',
        'cat.attractions':'Najpopularnije atrakcije',
        'cat.beaches':    'Plaže u okolici',
        'cat.transport':  'Javni prijevoz',
        'cat.airports':   'Najbliže zračne luke',
        'availability.label':'Dostupnost',
        'availability.h2': 'Kalendar dostupnosti',
        'availability.mon':'Pon',
        'availability.tue':'Uto',
        'availability.wed':'Sri',
        'availability.thu':'Čet',
        'availability.fri':'Pet',
        'availability.sat':'Sub',
        'availability.sun':'Ned',
        'availability.available':'Dostupno',
        'availability.occupied':'Zauzeto',
        'availability.today':'Danas',
        'availability.loading':'Učitavanje dostupnosti...',
        'availability.ready':'Kalendar se automatski osvježava nakon promjene rezervacija.',
        'availability.error':'Dostupnost trenutno nije moguće učitati.',
        'availability.inquiry':'Pošalji upit',
        'contact.label':  'Rezervacija',
        'contact.h2':     'Planirate boravak?',
        'contact.sub':    'Odaberite željene datume i rezervirajte direktno ili nas kontaktirajte za personaliziranu ponudu.',
        'contact.book':   'Rezerviraj preko Booking.com',
        'contact.email':  'Pošalji upit',
        'contact.phone':  'Nazovi odmah',
        'footer.copy':    '© 2024 Apartman 55 Rijeka. Sva prava pridržana.',
    },
    en: {
        'nav.about':      'About',
        'nav.gallery':    'Gallery',
        'nav.reviews':    'Reviews',
        'nav.location':   'Location',
        'nav.book':       'Book',
        'nav.book-mobile':'Book now',
        'hero.eyebrow':   'Boutique Stay · Rijeka, Croatia',
        'hero.sub':       'Discover peace and elegance in the heart of Rijeka.',
        'hero.cta1':      'Book now',
        'hero.cta2':      'View gallery',
        'about.label':    'About us',
        'about.h2':       'A perfect blend of design and comfort',
        'about.p1':       'Apartment 55 offers a seamless blend of modern design and comfort. Every detail of the interior has been carefully crafted to make your stay unforgettable.',
        'about.p2':       'Enjoy the spacious living room, fully equipped kitchen and a peaceful bedroom retreat. Located at Bože Starca Jurićeva 55, the apartment offers a tranquil stay with quick access to the city centre.',
        'about.stat1':    'm² of space',
        'about.stat2':    'guests max.',
        'about.stat3':    'average rating',
        'features.label': 'Amenities',
        'features.h2':    'Why choose Apartment 55?',
        'feat1.h4':       'Private parking',
        'feat1.p':        'Reserved parking space in front of the apartment — stress-free arrival guaranteed.',
        'feat2.h4':       'Fast Wi-Fi',
        'feat2.p':        'Gigabit connection for uninterrupted work or streaming throughout your stay.',
        'feat3.h4':       'Fully equipped kitchen',
        'feat3.p':        'A fully equipped kitchen so you can prepare meals exactly as you like.',
        'feat4.h4':       'Quiet location',
        'feat4.p':        'A peaceful street far from city noise — perfect for rest and relaxation.',
        'feat5.h4':       'Close to Rijeka centre',
        'feat5.p':        'Just a few minutes walk to Korzo, restaurants and cultural attractions.',
        'feat6.h4':       'Self check-in',
        'feat6.p':        'Flexible arrival at any time — access without waiting.',
        'gallery.label':  'Gallery',
        'gallery.h2':     'Explore every corner',
        'reviews.label':  'Reviews',
        'reviews.h2':     'What our guests say',
        'review1.text':   '“Spacious, beautiful apartment, well equipped and comfortable. The owners are very helpful and hospitable.”',
        'review1.origin': 'Belarus',
        'review2.text':   '“It was one of my best experiences. The host was very kind and always available for any questions.”',
        'review2.origin': 'Germany',
        'review3.text':   '“It gave us perfect relaxation, as well as excellent entertainment options.”',
        'review3.origin': 'Hungary',
        'rating.source':  'Booking.com · 48 reviews',
        'loc.label':      'Location',
        'loc.h2':         'In the heart of Rijeka',
        'loc.desc':       'Located at the peaceful address Ul. Bože Starca Jurićeva 55, Rijeka — in the quiet of the neighbourhood, just minutes from Korzo and everything Rijeka has to offer.',
        'amen.wifi':      'Fast Wi-Fi',
        'amen.parking':   'Private parking',
        'amen.ac':        'Air conditioning',
        'amen.tv':        'Smart TV',
        'amen.coffee':    'Coffee machine',
        'amen.terrace':   'Spacious terrace',
        'loc.map-cta':    'Open in Google Maps',
        'okolica.label':  'Location',
        'okolica.h2':     'Apartment surroundings',
        'okolica.btn1':   'Find available dates',
        'okolica.btn2':   'Great location – show map',
        'okolica.subtitle':'What\'s nearby',
        'cat.landmarks':  'Landmarks',
        'cat.restaurants':'Restaurants & cafés',
        'cat.attractions':'Top attractions',
        'cat.beaches':    'Nearby beaches',
        'cat.transport':  'Public transport',
        'cat.airports':   'Nearest airports',
        'availability.label':'Availability',
        'availability.h2': 'Availability calendar',
        'availability.mon':'Mon',
        'availability.tue':'Tue',
        'availability.wed':'Wed',
        'availability.thu':'Thu',
        'availability.fri':'Fri',
        'availability.sat':'Sat',
        'availability.sun':'Sun',
        'availability.available':'Available',
        'availability.occupied':'Occupied',
        'availability.today':'Today',
        'availability.loading':'Loading availability...',
        'availability.ready':'The calendar updates automatically when bookings change.',
        'availability.error':'Availability cannot be loaded right now.',
        'availability.inquiry':'Send inquiry',
        'contact.label':  'Reservation',
        'contact.h2':     'Planning a stay?',
        'contact.sub':    'Choose your preferred dates and book directly, or contact us for a personalised offer.',
        'contact.book':   'Book via Booking.com',
        'contact.email':  'Send enquiry',
        'contact.phone':  'Call now',
        'footer.copy':    '© 2024 Apartman 55 Rijeka. All rights reserved.',
    }
};

let currentLang = 'hr';

function applyLanguage(lang) {
    const dict = translations[lang];
    document.querySelectorAll('[data-i18n]').forEach(el => {
        const key = el.getAttribute('data-i18n');
        if (dict[key] !== undefined) el.textContent = dict[key];
    });
    document.documentElement.lang = lang;
    const btn = document.getElementById('langToggle');
    if (btn) btn.textContent = lang === 'hr' ? 'EN' : 'HR';
    if (typeof refreshAvailabilityLanguage === 'function') refreshAvailabilityLanguage();
}

function toggleLanguage() {
    currentLang = currentLang === 'hr' ? 'en' : 'hr';
    applyLanguage(currentLang);
}

document.getElementById('langToggle').addEventListener('click', toggleLanguage);

// ─── Public Availability Calendar ────────────────────────────
const APARTMAN55_SUPABASE_URL = 'https://dkjirnwwcstinzxphcey.supabase.co';
const APARTMAN55_SUPABASE_KEY = 'sb_publishable_kxa2FZO01JQao7gV16OnGw_rxuNaUfm';

const availabilityMonthNames = {
    hr: [
        'siječanj', 'veljača', 'ožujak', 'travanj', 'svibanj', 'lipanj',
        'srpanj', 'kolovoz', 'rujan', 'listopad', 'studeni', 'prosinac'
    ],
    en: [
        'January', 'February', 'March', 'April', 'May', 'June',
        'July', 'August', 'September', 'October', 'November', 'December'
    ]
};

const availabilityMonthNamesGenitive = [
    'siječnja', 'veljače', 'ožujka', 'travnja', 'svibnja', 'lipnja',
    'srpnja', 'kolovoza', 'rujna', 'listopada', 'studenoga', 'prosinca'
];

let availabilityBookings = [];
let availabilityStatusKey = 'availability.loading';
let availabilityViewDate = new Date();

const availabilityMonthEl = document.getElementById('availabilityMonth');
const availabilityGridEl = document.getElementById('availabilityGrid');
const availabilityStatusEl = document.getElementById('availabilityStatus');
const availabilityPrevBtn = document.getElementById('availabilityPrev');
const availabilityNextBtn = document.getElementById('availabilityNext');

function availabilityText(key) {
    return translations[currentLang][key] || translations.hr[key] || '';
}

function availabilityISO(year, monthIndex, day) {
    const m = String(monthIndex + 1).padStart(2, '0');
    const d = String(day).padStart(2, '0');
    return `${year}-${m}-${d}`;
}

function availabilityTodayISO() {
    const today = new Date();
    return availabilityISO(today.getFullYear(), today.getMonth(), today.getDate());
}

function formatAvailabilityDate(iso) {
    const parts = iso.split('-');
    const year = parts[0];
    const monthIndex = parseInt(parts[1], 10) - 1;
    const day = parseInt(parts[2], 10);

    if (currentLang === 'en') {
        return `${availabilityMonthNames.en[monthIndex]} ${day}, ${year}`;
    }

    return `${day}. ${availabilityMonthNamesGenitive[monthIndex]} ${year}.`;
}

function isAvailabilityBooked(iso) {
    return availabilityBookings.some(booking => (
        iso >= booking.start_date && iso <= booking.end_date
    ));
}

function setAvailabilityStatus(key) {
    availabilityStatusKey = key;
    if (!availabilityStatusEl) return;
    availabilityStatusEl.setAttribute('data-i18n', key);
    availabilityStatusEl.textContent = availabilityText(key);
}

function renderAvailabilityCalendar() {
    if (!availabilityMonthEl || !availabilityGridEl) return;

    const year = availabilityViewDate.getFullYear();
    const month = availabilityViewDate.getMonth();
    const today = availabilityTodayISO();
    const monthName = availabilityMonthNames[currentLang][month];
    const previousLabel = currentLang === 'hr' ? 'Prethodni mjesec' : 'Previous month';
    const nextLabel = currentLang === 'hr' ? 'Sljedeći mjesec' : 'Next month';

    availabilityMonthEl.textContent = currentLang === 'hr'
        ? `${monthName} ${year}.`
        : `${monthName} ${year}`;

    if (availabilityPrevBtn) availabilityPrevBtn.setAttribute('aria-label', previousLabel);
    if (availabilityNextBtn) availabilityNextBtn.setAttribute('aria-label', nextLabel);

    availabilityGridEl.innerHTML = '';

    const firstWeekday = (new Date(year, month, 1).getDay() + 6) % 7;
    const daysInMonth = new Date(year, month + 1, 0).getDate();

    for (let blank = 0; blank < firstWeekday; blank++) {
        const empty = document.createElement('div');
        empty.className = 'availability-empty';
        availabilityGridEl.appendChild(empty);
    }

    for (let day = 1; day <= daysInMonth; day++) {
        const iso = availabilityISO(year, month, day);
        const booked = isAvailabilityBooked(iso);
        const past = iso < today;
        const cell = document.createElement('div');
        const classes = ['availability-day'];

        if (booked) classes.push('availability-occupied');
        if (past) classes.push('availability-past');
        if (iso === today) classes.push('availability-today');

        cell.className = classes.join(' ');
        cell.textContent = String(day);
        cell.setAttribute('role', 'gridcell');
        cell.setAttribute('aria-disabled', past ? 'true' : 'false');
        cell.setAttribute(
            'aria-label',
            `${formatAvailabilityDate(iso)} - ${booked ? availabilityText('availability.occupied') : availabilityText('availability.available')}`
        );

        availabilityGridEl.appendChild(cell);
    }
}

function refreshAvailabilityLanguage() {
    if (availabilityStatusEl) {
        availabilityStatusEl.textContent = availabilityText(availabilityStatusKey);
    }
    renderAvailabilityCalendar();
}

function loadAvailabilityBookings() {
    if (!availabilityGridEl) return Promise.resolve();

    const url = `${APARTMAN55_SUPABASE_URL}/rest/v1/bookings?select=id,start_date,end_date&order=start_date.asc`;

    return fetch(url, {
        method: 'GET',
        headers: {
            apikey: APARTMAN55_SUPABASE_KEY,
            Authorization: `Bearer ${APARTMAN55_SUPABASE_KEY}`,
            Accept: 'application/json'
        },
        cache: 'no-store'
    })
        .then(response => {
            if (!response.ok) throw new Error('Availability request failed');
            return response.json();
        })
        .then(data => {
            availabilityBookings = Array.isArray(data) ? data : [];
            setAvailabilityStatus('availability.ready');
            renderAvailabilityCalendar();
        })
        .catch(() => {
            setAvailabilityStatus('availability.error');
            renderAvailabilityCalendar();
        });
}

if (availabilityPrevBtn) {
    availabilityPrevBtn.addEventListener('click', () => {
        availabilityViewDate = new Date(
            availabilityViewDate.getFullYear(),
            availabilityViewDate.getMonth() - 1,
            1
        );
        renderAvailabilityCalendar();
    });
}

if (availabilityNextBtn) {
    availabilityNextBtn.addEventListener('click', () => {
        availabilityViewDate = new Date(
            availabilityViewDate.getFullYear(),
            availabilityViewDate.getMonth() + 1,
            1
        );
        renderAvailabilityCalendar();
    });
}

if (availabilityGridEl) {
    renderAvailabilityCalendar();
    loadAvailabilityBookings();
    setInterval(loadAvailabilityBookings, 60000);
    document.addEventListener('visibilitychange', () => {
        if (!document.hidden) loadAvailabilityBookings();
    });
}

// ─── Premium motion: navbar, hero parallax, image drift ─────
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
const navbarEl = document.getElementById('navbar');
const heroHintEl = document.querySelector('.hero-scroll-hint');
const parallaxEls = document.querySelectorAll('[data-parallax]');

let lastScrollY = window.scrollY;
let motionQueued = false;

function updateMotion() {
    motionQueued = false;
    const y = window.scrollY;
    const vh = window.innerHeight;

    navbarEl.classList.toggle('scrolled', y > 60);

    // hide navbar scrolling down, reveal scrolling up (never while menu is open)
    const menuOpen = mobileMenu && mobileMenu.classList.contains('open');
    if (y > 520 && y > lastScrollY + 4 && !menuOpen) {
        navbarEl.classList.add('nav-hidden');
    } else if (y < lastScrollY - 4 || y <= 520) {
        navbarEl.classList.remove('nav-hidden');
    }
    lastScrollY = y;

    if (heroHintEl) heroHintEl.classList.toggle('faded', y > 90);

    if (reduceMotion.matches) return;

    // gentle drift on marked images while they cross the viewport
    // (hero parallax is handled by GSAP ScrollTrigger)
    parallaxEls.forEach(el => {
        const rect = el.getBoundingClientRect();
        if (rect.bottom < 0 || rect.top > vh) return;
        const progress = (rect.top + rect.height / 2 - vh / 2) / vh;
        const strength = parseFloat(el.dataset.parallax) || 0.1;
        el.style.translate = `0 ${(-progress * strength * 260).toFixed(1)}px`;
    });
}

window.addEventListener('scroll', () => {
    if (!motionQueued) {
        motionQueued = true;
        requestAnimationFrame(updateMotion);
    }
}, { passive: true });
window.addEventListener('resize', updateMotion, { passive: true });
updateMotion();

// ─── Animated statistic counters ─────────────────────────────
function animateStatValue(el) {
    const finalText = el.dataset.finalValue || el.textContent.trim();
    const match = finalText.match(/^(\d+(?:[.,]\d+)?)(.*)$/);
    if (!match) return;
    const target = parseFloat(match[1].replace(',', '.'));
    const suffix = match[2];
    const decimals = (match[1].split(/[.,]/)[1] || '').length;
    const duration = 2000;
    const start = performance.now();

    function frame(now) {
        const t = Math.min((now - start) / duration, 1);
        const eased = 1 - Math.pow(1 - t, 3);
        el.textContent = (target * eased).toFixed(decimals) + suffix;
        if (t < 1) {
            requestAnimationFrame(frame);
        } else {
            el.textContent = finalText;
        }
    }
    requestAnimationFrame(frame);
}

const statEls = document.querySelectorAll('.stat-num, .rating-num');
if (!reduceMotion.matches && statEls.length) {
    const statObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (!entry.isIntersecting) return;
            animateStatValue(entry.target);
            statObserver.unobserve(entry.target);
        });
    }, { threshold: 0.35 });
    statEls.forEach(el => {
        // show 0 immediately so the count-up is unmistakable
        const m = el.textContent.trim().match(/^(\d+(?:[.,]\d+)?)(.*)$/);
        if (m) {
            const dec = (m[1].split(/[.,]/)[1] || '').length;
            el.dataset.finalValue = el.textContent.trim();
            el.textContent = (0).toFixed(dec) + m[2];
        }
        statObserver.observe(el);
    });
}

// ─── Cinematic motion — GSAP + ScrollTrigger + Lenis ─────────
// Elements are visible by default; GSAP sets the hidden start
// states, so the page still works with JS or a CDN blocked.
function initCinematicMotion() {
    if (reduceMotion.matches || !window.gsap || !window.ScrollTrigger) return;

    gsap.registerPlugin(ScrollTrigger);

    const isMobile = window.matchMedia('(max-width: 768px)').matches;
    const dist = v => Math.round(v * (isMobile ? 0.6 : 1));
    const pct = v => v * (isMobile ? 0.5 : 1); // horizontal drift, halved on mobile

    /* smooth scrolling (wheel only — touch stays native) */
    if (window.Lenis) {
        const lenis = new Lenis({ lerp: 0.09, wheelMultiplier: 1 });
        window.__lenis = lenis;
        lenis.on('scroll', ScrollTrigger.update);
        gsap.ticker.add(time => lenis.raf(time * 1000));
        gsap.ticker.lagSmoothing(0);

        document.querySelectorAll('a[href^="#"]').forEach(link => {
            link.addEventListener('click', event => {
                const hash = link.getAttribute('href');
                if (!hash || hash.length < 2) return;
                const target = document.querySelector(hash);
                if (!target) return;
                event.preventDefault();
                closeMenu();
                lenis.scrollTo(target, { offset: -72, duration: 1.4 });
            });
        });
    }

    /* 1 — HERO: curtain lifts (CSS), then a strong staggered rise with blur */
    const intro = gsap.timeline({ defaults: { ease: 'power4.out' } });
    intro
        .from('.hero-bg', { scale: 1.22, duration: 2.8, ease: 'power2.out' }, 0.35)
        .from('.hero-overlay', { opacity: 0, duration: 1.6, ease: 'power1.out' }, 0.35)
        .from('.hero-eyebrow', { y: dist(46), opacity: 0, filter: 'blur(8px)', duration: 1.0 }, 0.85)
        .from('.hero-title', { y: dist(90), opacity: 0, filter: 'blur(12px)', duration: 1.4 }, 1.0)
        .from('.hero-sub', { y: dist(56), opacity: 0, filter: 'blur(8px)', duration: 1.2 }, 1.3)
        .from('.hero-ctas', { y: dist(44), opacity: 0, duration: 1.0 }, 1.55)
        .from('.hero-scroll-hint', { opacity: 0, duration: 0.8 }, 1.9)
        .set('.hero-eyebrow, .hero-title, .hero-sub', { clearProps: 'filter' })
        .set('.hero-scroll-hint', { clearProps: 'opacity' });

    /* hero parallax — background clearly lags the page */
    gsap.to('.hero-bg', {
        yPercent: 24, ease: 'none',
        scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true }
    });
    gsap.to('.hero-content', {
        y: -110, opacity: 0.15, ease: 'none',
        scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true }
    });

    /* section headers — kicker slide, headline mask reveal, gold line sweep */
    document.querySelectorAll('.section-header-center').forEach(header => {
        const label = header.querySelector('.section-label');
        const h2 = header.querySelector('h2');
        const tl = gsap.timeline({
            defaults: { ease: 'power4.out' },
            scrollTrigger: { trigger: header, start: 'top 86%', once: true }
        });
        if (label) tl.from(label, { y: 30, opacity: 0, duration: 0.8 });
        if (h2) tl.fromTo(h2,
            { clipPath: 'inset(0% 0% 100% 0%)', y: dist(70), opacity: 1 },
            {
                clipPath: 'inset(0% 0% -15% 0%)', y: 0, duration: 1.3,
                onComplete: () => gsap.set(h2, { clearProps: 'clipPath' })
            }, 0.12);
        tl.add(() => header.classList.add('line-in'), 0.65);
    });

    /* 2 — ABOUT: image uncovers from the left, text cascades from the right */
    const aboutTl = gsap.timeline({
        defaults: { ease: 'power4.out' },
        scrollTrigger: { trigger: '#o-nama', start: 'top 72%', once: true }
    });
    aboutTl
        .fromTo('.img-container',
            { clipPath: 'inset(4% 62% 4% 0%)', x: dist(-130), opacity: 0 },
            {
                clipPath: 'inset(0% 0% 0% 0%)', x: 0, opacity: 1,
                duration: 1.5, ease: 'power3.inOut',
                onComplete: () => gsap.set('.img-container', { clearProps: 'clipPath' })
            })
        .from('#o-nama .text-content > *:not(.about-stats)',
            { x: dist(110), opacity: 0, filter: 'blur(6px)', duration: 1.1, stagger: 0.15, clearProps: 'filter' }, 0.3)
        .from('#o-nama .stat',
            { y: dist(44), opacity: 0, duration: 0.9, stagger: 0.14, clearProps: 'transform,opacity' }, 0.95);

    /* 3 — DARK FEATURES: panel expands, heading first, cards tumble in, icons pop */
    const darkSections = document.querySelectorAll('section.bg-dark');
    darkSections.forEach(section => {
        gsap.fromTo(section,
            { clipPath: 'inset(7% 4% 7% 4% round 22px)', y: dist(50) },
            {
                clipPath: 'inset(0% 0% 0% 0% round 0px)', y: 0,
                duration: 1.3, ease: 'power3.inOut',
                scrollTrigger: { trigger: section, start: 'top 82%', once: true },
                onComplete: () => gsap.set(section, { clearProps: 'clipPath,transform' })
            });
    });
    gsap.from('.feature-card', {
        y: dist(110), opacity: 0, scale: 0.9,
        rotation: index => (index % 2 ? 3 : -3),
        transformOrigin: '50% 100%',
        duration: 1.15, ease: 'power4.out', stagger: 0.14,
        scrollTrigger: { trigger: '.features-grid', start: 'top 82%', once: true },
        clearProps: 'transform,opacity'
    });
    gsap.from('.feature-icon', {
        scale: 0, rotation: -24, opacity: 0,
        duration: 0.8, ease: 'back.out(2.2)', stagger: 0.14, delay: 0.4,
        scrollTrigger: { trigger: '.features-grid', start: 'top 82%', once: true },
        clearProps: 'transform,opacity'
    });

    /* 4 — GALLERY: masked image uncovers with alternating directions */
    document.querySelectorAll('.gallery-item').forEach((item, index) => {
        const direction = index % 3;
        const clipFrom = direction === 0 ? 'inset(0% 100% 0% 0% round 4px)'
                       : direction === 1 ? 'inset(100% 0% 0% 0% round 4px)'
                       : 'inset(0% 0% 0% 100% round 4px)';
        gsap.fromTo(item,
            { clipPath: clipFrom, y: dist(70) },
            {
                clipPath: 'inset(0% 0% 0% 0% round 4px)', y: 0,
                duration: 1.15, ease: 'power3.inOut',
                delay: (index % 3) * 0.14,
                scrollTrigger: { trigger: item, start: 'top 90%', once: true },
                /* clear only the clip — the transform cache stays alive
                   for the scrubbed row drift below */
                onComplete: () => gsap.set(item, { clearProps: 'clipPath' })
            });
    });

    /* gallery rows drift in opposite directions while scrolling (scrubbed).
       xPercent is used so it composes with the entrance's y/clip tween. */
    const galleryGrid = document.querySelector('.gallery-masonry');
    if (galleryGrid) {
        const galleryItems = [...galleryGrid.querySelectorAll('.gallery-item')];
        const columns = getComputedStyle(galleryGrid).gridTemplateColumns.split(' ').length || 3;
        const rows = {};
        galleryItems.forEach((item, index) => {
            const row = Math.floor(index / columns);
            (rows[row] = rows[row] || []).push(item);
        });
        Object.keys(rows).forEach(row => {
            const direction = row % 2 === 0 ? -1 : 1; // row 1 left, row 2 right, ...
            gsap.fromTo(rows[row],
                { xPercent: -direction * pct(7) },
                {
                    xPercent: direction * pct(7), ease: 'none',
                    scrollTrigger: { trigger: galleryGrid, start: 'top bottom', end: 'bottom top', scrub: true }
                });
        });
    }

    /* 5 — REVIEWS: cards arrive from left / below / right, badge pops separately */
    const reviewCards = document.querySelectorAll('.review-card');
    if (reviewCards.length) {
        const reviewTl = gsap.timeline({
            defaults: { ease: 'power4.out' },
            scrollTrigger: { trigger: '.reviews-grid', start: 'top 82%', once: true }
        });
        reviewCards.forEach((card, index) => {
            const fromVars = index % 3 === 0 ? { x: dist(-120) }
                           : index % 3 === 1 ? { y: dist(120) }
                           : { x: dist(120) };
            reviewTl.from(card,
                { ...fromVars, opacity: 0, scale: 0.92, duration: 1.2, clearProps: 'transform,opacity' },
                index * 0.18);
        });
    }
    /* gentle sideways drift of the whole grid while the section scrolls */
    gsap.fromTo('.reviews-grid',
        { x: dist(42) },
        {
            x: dist(-42), ease: 'none',
            scrollTrigger: { trigger: '#recenzije', start: 'top bottom', end: 'bottom top', scrub: true }
        });
    gsap.from('.rating-badge', {
        y: dist(50), opacity: 0, scale: 0.82,
        duration: 1.0, ease: 'back.out(1.7)',
        scrollTrigger: { trigger: '.reviews-footer', start: 'top 92%', once: true },
        clearProps: 'transform,opacity'
    });

    /* 6 — LOCATION: columns from opposite sides, map uncovers, amenities cascade */
    const locationTl = gsap.timeline({
        defaults: { ease: 'power4.out' },
        scrollTrigger: { trigger: '#lokacija', start: 'top 72%', once: true }
    });
    locationTl
        .from('#lokacija .grid-2 > div:first-child > *:not(.amenities-grid)',
            { x: dist(-120), opacity: 0, duration: 1.1, stagger: 0.13 })
        .from('#lokacija .amenity',
            { x: dist(-46), opacity: 0, duration: 0.7, stagger: 0.09, clearProps: 'transform,opacity' }, 0.45)
        .fromTo('.map-embed',
            { clipPath: 'inset(10% 10% 10% 10%)', x: dist(130), scale: 0.9, opacity: 0 },
            {
                clipPath: 'inset(0% 0% 0% 0%)', x: 0, scale: 1, opacity: 1,
                duration: 1.5, ease: 'power3.inOut',
                onComplete: () => gsap.set('.map-embed', { clearProps: 'clipPath' })
            }, 0.15);

    /* opposing drift while scrolling through the section: text glides left,
       map glides right (xPercent on the map so it composes with its entrance x) */
    gsap.fromTo('#lokacija .grid-2 > div:first-child',
        { x: dist(34) },
        {
            x: dist(-58), ease: 'none',
            scrollTrigger: { trigger: '#lokacija', start: 'top bottom', end: 'bottom top', scrub: true }
        });
    gsap.fromTo('.map-embed',
        { xPercent: pct(-6) },
        {
            xPercent: pct(6), ease: 'none',
            scrollTrigger: { trigger: '#lokacija', start: 'top bottom', end: 'bottom top', scrub: true }
        });

    /* 7 — SURROUNDINGS: buttons + subtitle, then cards from alternating sides */
    gsap.from('#okolica .okolica-actions, #okolica .okolica-subtitle', {
        y: dist(50), opacity: 0, duration: 1.0, ease: 'power4.out', stagger: 0.15,
        scrollTrigger: { trigger: '#okolica .okolica-actions', start: 'top 88%', once: true },
        clearProps: 'transform,opacity'
    });
    document.querySelectorAll('.okolica-category').forEach((card, index) => {
        const fromLeft = index % 2 === 0; // 1,3,5 from left — 2,4,6 from right
        gsap.from(card, {
            x: dist(fromLeft ? -110 : 110), opacity: 0,
            duration: 1.1, ease: 'power4.out',
            scrollTrigger: { trigger: card, start: 'top 90%', once: true }
        });
        /* post-reveal sideways parallax — xPercent composes with the
           entrance x, and stays small enough to keep text comfortable */
        gsap.fromTo(card,
            { xPercent: fromLeft ? pct(3) : pct(-3) },
            {
                xPercent: fromLeft ? pct(-3) : pct(3), ease: 'none',
                scrollTrigger: { trigger: '.okolica-grid', start: 'top bottom', end: 'bottom top', scrub: true }
            });
    });

    /* 8 — AVAILABILITY: the two panels glide together from opposite sides as
       the section enters (scrubbed), settling into the original layout.
       Calendar/Supabase logic untouched; cells cascade via CSS on render. */
    gsap.from('.availability-calendar', {
        opacity: 0, duration: 1.1, ease: 'power2.out',
        scrollTrigger: { trigger: '.availability-shell', start: 'top 88%', once: true }
    });
    gsap.from('.availability-side', {
        opacity: 0, duration: 1.1, delay: 0.15, ease: 'power2.out',
        scrollTrigger: { trigger: '.availability-shell', start: 'top 88%', once: true }
    });
    gsap.fromTo('.availability-calendar',
        { x: dist(-90) },
        {
            x: 0, ease: 'power1.out',
            scrollTrigger: { trigger: '.availability-shell', start: 'top bottom', end: 'top 40%', scrub: true }
        });
    gsap.fromTo('.availability-side',
        { x: dist(90) },
        {
            x: 0, ease: 'power1.out',
            scrollTrigger: { trigger: '.availability-shell', start: 'top bottom', end: 'top 40%', scrub: true }
        });

    /* 9 — CONTACT: heading, main CTA, secondary actions, contact lines */
    const contactTl = gsap.timeline({
        defaults: { ease: 'power4.out' },
        scrollTrigger: { trigger: '#kontakt .booking-card', start: 'top 78%', once: true }
    });
    contactTl
        .from('#kontakt .booking-header > *', { y: dist(60), opacity: 0, duration: 1.0, stagger: 0.15 })
        .from('#kontakt .btn-booking', { x: dist(-90), opacity: 0, scale: 0.94, duration: 1.0, clearProps: 'transform,opacity' }, 0.5)
        .from('#kontakt .booking-secondary', { x: dist(90), opacity: 0, duration: 1.0, clearProps: 'transform,opacity' }, 0.68)
        .from('#kontakt .booking-contact', { y: dist(34), opacity: 0, duration: 0.9, clearProps: 'transform,opacity' }, 0.9);

    /* footer */
    gsap.from('.footer-inner', {
        y: dist(36), opacity: 0, duration: 1.0, ease: 'power4.out',
        scrollTrigger: { trigger: '.footer', start: 'top 96%', once: true },
        clearProps: 'transform,opacity'
    });

    /* lazy images shift the layout as they load — keep trigger points honest */
    window.addEventListener('load', () => ScrollTrigger.refresh());
}

initCinematicMotion();
