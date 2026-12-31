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
    if (e.key === 'Escape' && mobileMenu.classList.contains('open')) closeMenu();
    if (lb.style.display !== 'flex') return;
    if (e.key === 'Escape')     closeLightbox();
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

// ─── Languages (HR default · EN / DE / IT) ───────────────────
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
        'feat2.p':        'Gigabitna veza za nesmetan rad ili streaming tijekom cijelog boravka.',
        'feat3.h4':       'Opremljena kuhinja',
        'feat3.p':        'Potpuno opremljena kuhinja za pripremu obroka po vlastitoj želji.',
        'feat4.h4':       'Mirna lokacija',
        'feat4.p':        'Tiha ulica daleko od gradske buke — savršeno za odmor i opuštanje.',
        'feat5.h4':       'Blizu centra Rijeke',
        'feat5.p':        'Samo nekoliko minuta vožnje do Korza, restorana i kulturnih sadržaja.',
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
        'contact.label':  'Rezervacija',
        'contact.h2':     'Planirate boravak?',
        'contact.sub':    'Odaberite željene datume i rezervirajte svoj boravak putem Booking.com-a.',
        'contact.book':   'Rezerviraj preko Booking.com',
        'footer.copy':    '© 2024 Apartman 55 Rijeka. Sva prava pridržana.',
        'logo.label':         'Ekskluzivni Smještaj ★★★',
        'place.monument':     'Spomenik Borcima 1941–1945',
        'place.lourdes':      'Kapucinska crkva Lurdske Gospe',
        'place.museum':       'Pomorski i povijesni muzej Hrv. primorja',
        'place.tower':        'Gradski Toranj',
        'place.vitus':        'Crkva svetog Vida',
        'place.trsatchurch':  'Crkva Gospe Trsatske',
        'place.trsatcastle':  'Trsatska gradina',
        'place.angiolinapark':'Park Angiolina',
        'place.maiden':       'Djevojka s galebom',
        'place.lovran':       'Stari grad u Lovranu',
        'place.kantrida':     'Plaža Kantrida',
        'place.fiumana':      'Plaža Fiumana',
        'place.nora':         'Plaža Vila Nora',
        'place.childbeach':   'Dječja plaža – Bolnica Kantrida',
        'place.bivio':        'Plaža Bivio',
        'place.busopatija':   'Autobusni kolodvor Opatija',
        'place.airport':      'Zračna luka Rijeka',
        'badge.cafe':         'Kafić',
        'badge.restaurant':   'Restoran',
        'badge.train':        'Vlak',
        'badge.bus':          'Autobus',
        'footer.address':     'Ul. Bože Starca Jurićeva 55 · 51000 Rijeka · Hrvatska',
        'footer.pricelist':   'Cjenik usluga (CSV)',
        'alt.interior':       'Interijer apartmana',
        'alt.gallery':        'Fotografija iz galerije',
        'aria.lang':          'Jezik',
        'aria.menu-open':     'Otvori izbornik',
        'aria.menu-close':    'Zatvori izbornik',
        'aria.lb-close':      'Zatvori galeriju',
        'aria.lb-prev':       'Prethodna fotografija',
        'aria.lb-next':       'Sljedeća fotografija',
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
        'feat5.p':        'Just a few minutes’ drive to Korzo, restaurants and cultural attractions.',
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
        'contact.label':  'Reservation',
        'contact.h2':     'Planning a stay?',
        'contact.sub':    'Choose your preferred dates and book your stay via Booking.com.',
        'contact.book':   'Book via Booking.com',
        'footer.copy':    '© 2024 Apartman 55 Rijeka. All rights reserved.',
        'logo.label':         'Exclusive Accommodation ★★★',
        'place.monument':     'Monument to the Fighters 1941–1945',
        'place.lourdes':      'Capuchin Church of Our Lady of Lourdes',
        'place.museum':       'Maritime and History Museum of the Croatian Littoral',
        'place.tower':        'City Tower',
        'place.vitus':        'St. Vitus Cathedral',
        'place.trsatchurch':  'Church of Our Lady of Trsat',
        'place.trsatcastle':  'Trsat Castle',
        'place.angiolinapark':'Angiolina Park',
        'place.maiden':       'Maiden with the Seagull',
        'place.lovran':       'Lovran Old Town',
        'place.kantrida':     'Kantrida Beach',
        'place.fiumana':      'Fiumana Beach',
        'place.nora':         'Vila Nora Beach',
        'place.childbeach':   'Children’s beach – Kantrida Hospital',
        'place.bivio':        'Bivio Beach',
        'place.busopatija':   'Opatija Bus Station',
        'place.airport':      'Rijeka Airport',
        'badge.cafe':         'Café',
        'badge.restaurant':   'Restaurant',
        'badge.train':        'Train',
        'badge.bus':          'Bus',
        'footer.address':     'Ul. Bože Starca Jurićeva 55 · 51000 Rijeka · Croatia',
        'footer.pricelist':   'Price list (CSV)',
        'alt.interior':       'Apartment interior',
        'alt.gallery':        'Gallery photo',
        'aria.lang':          'Language',
        'aria.menu-open':     'Open menu',
        'aria.menu-close':    'Close menu',
        'aria.lb-close':      'Close gallery',
        'aria.lb-prev':       'Previous photo',
        'aria.lb-next':       'Next photo',
    },
    de: {
        'nav.about':          'Über uns',
        'nav.gallery':        'Galerie',
        'nav.reviews':        'Bewertungen',
        'nav.location':       'Lage',
        'nav.book':           'Buchen',
        'nav.book-mobile':    'Jetzt buchen',
        'hero.eyebrow':       'Boutique Stay · Rijeka, Kroatien',
        'hero.sub':           'Entdecken Sie Ruhe und Eleganz im Herzen von Rijeka.',
        'hero.cta1':          'Jetzt buchen',
        'hero.cta2':          'Galerie ansehen',
        'about.label':        'Über uns',
        'about.h2':           'Die perfekte Verbindung von Design und Komfort',
        'about.p1':           'Das Apartman 55 verbindet modernes Design nahtlos mit Komfort. Jedes Detail der Einrichtung wurde sorgfältig durchdacht, damit Ihr Aufenthalt unvergesslich wird.',
        'about.p2':           'Genießen Sie das geräumige Wohnzimmer, die bestens ausgestattete Küche und das Schlafzimmer als Oase der Ruhe. Die Lage in der Straße Bože Starca Jurićeva 55 bietet Ihnen erholsame Ruhe und eine schnelle Verbindung ins Zentrum.',
        'about.stat1':        'm² Wohnfläche',
        'about.stat2':        'Gäste max.',
        'about.stat3':        'Durchschnittsbewertung',
        'features.label':     'Vorteile',
        'features.h2':        'Warum Apartman 55?',
        'feat1.h4':           'Privatparkplatz',
        'feat1.p':            'Reservierter Parkplatz direkt vor dem Apartment – für eine stressfreie Anreise.',
        'feat2.h4':           'Schnelles WLAN',
        'feat2.p':            'Gigabit-Verbindung für ungestörtes Arbeiten oder Streaming während des gesamten Aufenthalts.',
        'feat3.h4':           'Ausgestattete Küche',
        'feat3.p':            'Voll ausgestattete Küche, in der Sie ganz nach Ihren Wünschen kochen können.',
        'feat4.h4':           'Ruhige Lage',
        'feat4.p':            'Eine ruhige Straße fernab vom Stadtlärm – perfekt zum Erholen und Entspannen.',
        'feat5.h4':           'Nahe dem Zentrum von Rijeka',
        'feat5.p':            'Nur wenige Autominuten vom Korzo, von Restaurants und kulturellen Einrichtungen entfernt.',
        'feat6.h4':           'Self-Check-in',
        'feat6.p':            'Flexible Anreise zu jeder Zeit – Zugang ohne Wartezeit.',
        'gallery.label':      'Galerie',
        'gallery.h2':         'Entdecken Sie jeden Winkel',
        'reviews.label':      'Bewertungen',
        'reviews.h2':         'Was unsere Gäste sagen',
        'review1.text':       '„Geräumiges, schönes Apartment, gut ausgestattet und komfortabel. Die Eigentümer sind sehr hilfsbereit und gastfreundlich.“',
        'review1.origin':     'Belarus',
        'review2.text':       '„Es war eine meiner besten Erfahrungen. Der Gastgeber war sehr freundlich und bei allen Fragen immer erreichbar.“',
        'review2.origin':     'Deutschland',
        'review3.text':       '„Es bot uns perfekte Entspannung und zugleich hervorragende Unterhaltungsmöglichkeiten.“',
        'review3.origin':     'Ungarn',
        'rating.source':      'Booking.com · 48 Bewertungen',
        'loc.label':          'Lage',
        'loc.h2':             'Im Herzen von Rijeka',
        'loc.desc':           'In ruhiger Lage an der Adresse Ul. Bože Starca Jurićeva 55, Rijeka – in einem stillen Stadtviertel und nur wenige Minuten vom Korzo und allem entfernt, was Rijeka zu bieten hat.',
        'amen.wifi':          'Schnelles WLAN',
        'amen.parking':       'Privatparkplatz',
        'amen.ac':            'Klimaanlage',
        'amen.tv':            'Smart-TV',
        'amen.coffee':        'Kaffeemaschine',
        'amen.terrace':       'Große Terrasse',
        'loc.map-cta':        'In Google Maps öffnen',
        'okolica.label':      'Lage',
        'okolica.h2':         'Umgebung des Apartments',
        'okolica.btn1':       'Verfügbare Termine finden',
        'okolica.btn2':       'Gute Lage – Karte anzeigen',
        'okolica.subtitle':   'Was in der Nähe ist',
        'cat.landmarks':      'Sehenswürdigkeiten',
        'cat.restaurants':    'Restaurants und Cafés',
        'cat.attractions':    'Top-Attraktionen',
        'cat.beaches':        'Strände in der Umgebung',
        'cat.transport':      'Öffentliche Verkehrsmittel',
        'cat.airports':       'Nächstgelegene Flughäfen',
        'contact.label':      'Reservierung',
        'contact.h2':         'Planen Sie einen Aufenthalt?',
        'contact.sub':        'Wählen Sie Ihre Wunschdaten und buchen Sie Ihren Aufenthalt über Booking.com.',
        'contact.book':       'Über Booking.com buchen',
        'footer.copy':        '© 2024 Apartman 55 Rijeka. Alle Rechte vorbehalten.',
        'logo.label':         'Exklusive Unterkunft ★★★',
        'place.monument':     'Denkmal für die Kämpfer 1941–1945',
        'place.lourdes':      'Kapuzinerkirche Unserer Lieben Frau von Lourdes',
        'place.museum':       'Schifffahrts- und Geschichtsmuseum des Kroatischen Küstenlandes',
        'place.tower':        'Stadtturm',
        'place.vitus':        'St.-Veits-Kathedrale',
        'place.trsatchurch':  'Kirche Unserer Lieben Frau von Trsat',
        'place.trsatcastle':  'Burg Trsat',
        'place.angiolinapark':'Park Angiolina',
        'place.maiden':       'Mädchen mit der Möwe',
        'place.lovran':       'Altstadt von Lovran',
        'place.kantrida':     'Strand Kantrida',
        'place.fiumana':      'Strand Fiumana',
        'place.nora':         'Strand Vila Nora',
        'place.childbeach':   'Kinderstrand – Krankenhaus Kantrida',
        'place.bivio':        'Strand Bivio',
        'place.busopatija':   'Busbahnhof Opatija',
        'place.airport':      'Flughafen Rijeka',
        'badge.cafe':         'Café',
        'badge.restaurant':   'Restaurant',
        'badge.train':        'Zug',
        'badge.bus':          'Bus',
        'footer.address':     'Ul. Bože Starca Jurićeva 55 · 51000 Rijeka · Kroatien',
        'footer.pricelist':   'Preisliste (CSV)',
        'alt.interior':       'Innenraum des Apartments',
        'alt.gallery':        'Galeriefoto',
        'aria.lang':          'Sprache',
        'aria.menu-open':     'Menü öffnen',
        'aria.menu-close':    'Menü schließen',
        'aria.lb-close':      'Galerie schließen',
        'aria.lb-prev':       'Vorheriges Foto',
        'aria.lb-next':       'Nächstes Foto',
    },
    it: {
        'nav.about':          'Chi siamo',
        'nav.gallery':        'Galleria',
        'nav.reviews':        'Recensioni',
        'nav.location':       'Posizione',
        'nav.book':           'Prenota',
        'nav.book-mobile':    'Prenota ora',
        'hero.eyebrow':       'Boutique Stay · Rijeka, Croazia',
        'hero.sub':           'Scoprite pace ed eleganza nel cuore di Rijeka.',
        'hero.cta1':          'Prenota ora',
        'hero.cta2':          'Guarda la galleria',
        'about.label':        'Chi siamo',
        'about.h2':           'L’unione perfetta di design e comfort',
        'about.p1':           'Apartman 55 offre una combinazione impeccabile di design moderno e comfort. Ogni dettaglio degli interni è stato studiato con cura per rendere indimenticabile il vostro soggiorno.',
        'about.p2':           'Godetevi l’ampio soggiorno, la cucina perfettamente attrezzata e la camera da letto, una vera oasi di pace. La posizione in via Bože Starca Jurićeva 55 vi garantisce un soggiorno tranquillo con un rapido collegamento al centro.',
        'about.stat1':        'm² di superficie',
        'about.stat2':        'ospiti max.',
        'about.stat3':        'valutazione media',
        'features.label':     'Vantaggi',
        'features.h2':        'Perché scegliere Apartman 55?',
        'feat1.h4':           'Parcheggio privato',
        'feat1.p':            'Posto auto riservato davanti all’appartamento, per un arrivo senza stress.',
        'feat2.h4':           'Wi-Fi veloce',
        'feat2.p':            'Connessione gigabit per lavorare o guardare contenuti in streaming senza interruzioni per tutto il soggiorno.',
        'feat3.h4':           'Cucina attrezzata',
        'feat3.p':            'Cucina completamente attrezzata per preparare i pasti come preferite.',
        'feat4.h4':           'Posizione tranquilla',
        'feat4.p':            'Una via silenziosa lontana dal rumore della città, perfetta per riposare e rilassarsi.',
        'feat5.h4':           'Vicino al centro di Rijeka',
        'feat5.p':            'A pochi minuti d’auto dal Korzo, dai ristoranti e dai luoghi della cultura.',
        'feat6.h4':           'Self check-in',
        'feat6.p':            'Arrivo flessibile a qualsiasi ora, con accesso senza attese.',
        'gallery.label':      'Galleria',
        'gallery.h2':         'Esplorate ogni angolo',
        'reviews.label':      'Recensioni',
        'reviews.h2':         'Cosa dicono i nostri ospiti',
        'review1.text':       '«Appartamento spazioso e bello, ben attrezzato e confortevole. I proprietari sono molto disponibili e ospitali.»',
        'review1.origin':     'Bielorussia',
        'review2.text':       '«È stata una delle mie migliori esperienze. L’host è stato molto gentile e sempre disponibile per qualsiasi domanda.»',
        'review2.origin':     'Germania',
        'review3.text':       '«Ci ha offerto un relax perfetto e, allo stesso tempo, ottime possibilità di svago.»',
        'review3.origin':     'Ungheria',
        'rating.source':      'Booking.com · 48 recensioni',
        'loc.label':          'Posizione',
        'loc.h2':             'Nel cuore di Rijeka',
        'loc.desc':           'Al tranquillo indirizzo Ul. Bože Starca Jurićeva 55, Rijeka: nella quiete di un quartiere cittadino, a pochi minuti dal Korzo e da tutto ciò che Rijeka ha da offrire.',
        'amen.wifi':          'Wi-Fi veloce',
        'amen.parking':       'Parcheggio privato',
        'amen.ac':            'Aria condizionata',
        'amen.tv':            'Smart TV',
        'amen.coffee':        'Macchina da caffè',
        'amen.terrace':       'Ampia terrazza',
        'loc.map-cta':        'Apri in Google Maps',
        'okolica.label':      'Posizione',
        'okolica.h2':         'I dintorni dell’appartamento',
        'okolica.btn1':       'Trova le date disponibili',
        'okolica.btn2':       'Ottima posizione – mostra mappa',
        'okolica.subtitle':   'Cosa c’è nelle vicinanze',
        'cat.landmarks':      'Luoghi di interesse',
        'cat.restaurants':    'Ristoranti e caffè',
        'cat.attractions':    'Attrazioni più popolari',
        'cat.beaches':        'Spiagge nei dintorni',
        'cat.transport':      'Trasporti pubblici',
        'cat.airports':       'Aeroporti più vicini',
        'contact.label':      'Prenotazione',
        'contact.h2':         'State pianificando un soggiorno?',
        'contact.sub':        'Scegliete le date che preferite e prenotate il vostro soggiorno su Booking.com.',
        'contact.book':       'Prenota su Booking.com',
        'footer.copy':        '© 2024 Apartman 55 Rijeka. Tutti i diritti riservati.',
        'logo.label':         'Alloggio esclusivo ★★★',
        'place.monument':     'Monumento ai Combattenti 1941–1945',
        'place.lourdes':      'Chiesa dei Cappuccini di Nostra Signora di Lourdes',
        'place.museum':       'Museo marittimo e storico del Litorale croato',
        'place.tower':        'Torre civica',
        'place.vitus':        'Cattedrale di San Vito',
        'place.trsatchurch':  'Chiesa della Madonna di Tersatto',
        'place.trsatcastle':  'Castello di Tersatto',
        'place.angiolinapark':'Parco Angiolina',
        'place.maiden':       'Fanciulla col gabbiano',
        'place.lovran':       'Centro storico di Lovran',
        'place.kantrida':     'Spiaggia Kantrida',
        'place.fiumana':      'Spiaggia Fiumana',
        'place.nora':         'Spiaggia Vila Nora',
        'place.childbeach':   'Spiaggia per bambini – Ospedale Kantrida',
        'place.bivio':        'Spiaggia Bivio',
        'place.busopatija':   'Autostazione di Opatija',
        'place.airport':      'Aeroporto di Rijeka',
        'badge.cafe':         'Caffè',
        'badge.restaurant':   'Ristorante',
        'badge.train':        'Treno',
        'badge.bus':          'Autobus',
        'footer.address':     'Ul. Bože Starca Jurićeva 55 · 51000 Rijeka · Croazia',
        'footer.pricelist':   'Listino prezzi (CSV)',
        'alt.interior':       'Interni dell’appartamento',
        'alt.gallery':        'Foto della galleria',
        'aria.lang':          'Lingua',
        'aria.menu-open':     'Apri il menu',
        'aria.menu-close':    'Chiudi il menu',
        'aria.lb-close':      'Chiudi la galleria',
        'aria.lb-prev':       'Foto precedente',
        'aria.lb-next':       'Foto successiva',
    }
};

const languageNames = { hr: 'Hrvatski', en: 'English', de: 'Deutsch', it: 'Italiano' };
const bookingLocales = { hr: 'hr', en: 'en-gb', de: 'de', it: 'it' };
const LANG_STORAGE_KEY = 'apartman55-lang';

let currentLang = 'hr';

function applyLanguage(lang) {
    if (!Object.prototype.hasOwnProperty.call(translations, lang)) return;
    currentLang = lang;
    const dict = translations[lang];

    document.querySelectorAll('[data-i18n]').forEach(el => {
        el.textContent = dict[el.dataset.i18n];
    });
    document.querySelectorAll('[data-i18n-alt]').forEach(el => {
        el.alt = dict[el.dataset.i18nAlt];
    });
    document.querySelectorAll('[data-i18n-aria]').forEach(el => {
        el.setAttribute('aria-label', dict[el.dataset.i18nAria]);
    });
    // decimal comma everywhere except English
    document.querySelectorAll('.okolica-dist').forEach(el => {
        el.textContent = lang === 'en'
            ? el.textContent.replace(',', '.')
            : el.textContent.replace('.', ',');
    });
    // open Booking.com in the visitor's language
    document.querySelectorAll('.btn-booking').forEach(el => {
        el.href = el.href.replace(/apartman-55\.[a-z-]+\.html/, `apartman-55.${bookingLocales[lang]}.html`);
    });
    document.documentElement.lang = lang;

    // the switcher always offers the three languages that are not active
    const others = Object.keys(translations).filter(code => code !== lang);
    document.querySelectorAll('#langSwitch button').forEach((btn, index) => {
        const code = others[index];
        btn.dataset.lang = code;
        btn.lang = code;
        btn.textContent = code.toUpperCase();
        btn.setAttribute('aria-label', languageNames[code]);
    });

    // text length changes section heights, so re-measure scroll triggers
    if (window.ScrollTrigger) window.ScrollTrigger.refresh();
}

document.getElementById('langSwitch').addEventListener('click', e => {
    const btn = e.target.closest('button[data-lang]');
    if (!btn) return;
    const lang = btn.dataset.lang;
    applyLanguage(lang);
    try { localStorage.setItem(LANG_STORAGE_KEY, lang); } catch (err) { /* storage blocked */ }
});

// ?lang=de in the link wins, then the visitor's last choice, then Croatian
(function initLanguage() {
    let saved = null;
    try { saved = localStorage.getItem(LANG_STORAGE_KEY); } catch (err) { /* storage blocked */ }
    const requested = new URLSearchParams(window.location.search).get('lang');
    const lang = [requested, saved].find(code => code && Object.prototype.hasOwnProperty.call(translations, code));
    if (lang && lang !== 'hr') applyLanguage(lang);
})();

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

    /* 6 — LOCATION: centred column rises in, amenities cascade */
    const locationTl = gsap.timeline({
        defaults: { ease: 'power4.out' },
        scrollTrigger: { trigger: '#lokacija', start: 'top 72%', once: true }
    });
    locationTl
        .from('#lokacija .location-center > *:not(.amenities-grid)',
            { y: dist(60), opacity: 0, duration: 1.1, stagger: 0.13 })
        .from('#lokacija .amenity',
            { y: dist(30), opacity: 0, duration: 0.7, stagger: 0.09, clearProps: 'transform,opacity' }, 0.45);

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

    /* 8 — CONTACT: heading, then the booking CTA */
    const contactTl = gsap.timeline({
        defaults: { ease: 'power4.out' },
        scrollTrigger: { trigger: '#kontakt .booking-card', start: 'top 78%', once: true }
    });
    contactTl
        .from('#kontakt .booking-header > *', { y: dist(60), opacity: 0, duration: 1.0, stagger: 0.15 })
        .from('#kontakt .btn-booking', { x: dist(-90), opacity: 0, scale: 0.94, duration: 1.0, clearProps: 'transform,opacity' }, 0.5);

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
