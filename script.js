// Inicialização do AOS (Animate On Scroll)
AOS.init({
    duration: 1000,
    once: false,
    offset: 100
});

// ========================================
// Sistema de Seleção de Idioma
// ========================================
const translations = {
    'pt-BR': {
        'nav-home': 'INÍCIO',
        'nav-products': 'PRODUTOS',
        'nav-about': 'SOBRE',
        'nav-contact': 'CONTATO',
        'hero-title': 'Os melhores momentos são feitos de doces e carinho!',
        'hero-subtitle': 'Nossa paixão é criar doces artesanais de qualidade superior. Cada bolo é feito com ingredientes selecionados e muito carinho, garantindo sabor incomparável para tornar sua ocasião especial ainda mais doce.',
        'hero-cta': 'Peça pelo delivery',
        'hero-discount': 'de desconto na primeira encomenda.',
        'about-title': 'Sobre',
        'about-desc': 'A Doce Nobre é especializada em bolos artesanais de alta qualidade. Localizada em El Sobrante, Califórnia, oferecemos uma experiência única e inesquecível, combinando sabores deliciosos, beleza e atendimento excepcional. Transformamos seus momentos especiais em memórias doces e encantadoras.',
        'about-item1': 'Bolos artesanais de qualidade superior',
        'about-item2': 'Localizada em El Sobrante, California',
        'about-item3': 'Ingredientes selecionados e muito carinho',
        'about-item4': 'Atendimento excepcional e personalizado',
        'about-item5': 'Sabor incomparável em cada detalhe',
        'menu-title': 'Nosso Cardápio',
        'cupcake-title': 'Cupcakes',
        'cupcake-desc': 'Deliciosos cupcakes em diversos sabores, decorados com cobertura cremosa.',
        'cupcake-price': 'R$ 10,00 cada',
        'cupcake-time': 'Fresco do dia',
        'cupcake-btn': 'Ver mais',
        'macarons-title': 'Macarons',
        'macarons-desc': 'Tradicionais macarons franceses em cores e sabores variados.',
        'macarons-price': 'R$ 5,00 cada',
        'macarons-time': 'Feito diariamente',
        'macarons-btn': 'Ver mais',
        'cakes-title': 'Tortas e Bolos',
        'cakes-desc': 'Tortas e bolos artesanais perfeitos para qualquer ocasião.',
        'cakes-price': 'A partir de R$ 80,00',
        'cakes-time': 'Sob encomenda',
        'cakes-btn': 'Ver mais',
        'brigadeiro-title': 'Brigadeiros Gourmet',
        'brigadeiro-desc': 'Brigadeiros feitos com chocolate belga e ingredientes premium.',
        'brigadeiro-price': 'R$ 3,50 cada',
        'brigadeiro-time': 'Fresco do dia',
        'brigadeiro-btn': 'Ver mais',
        'desserts-title': 'Sobremesas Geladas',
        'desserts-desc': 'Mousses, pavês e outras sobremesas geladas deliciosas.',
        'desserts-price': 'R$ 15,00 cada',
        'desserts-time': 'Pronto para servir',
        'desserts-btn': 'Ver mais',
        'testimonials-title': 'Alguns dos nossos clientes',
        'gallery-title': 'Galeria',
        'gallery-item1': 'Ótimo ambiente',
        'gallery-item2': 'Doces deliciosos',
        'gallery-item3': 'Bolos artísticos',
        'gallery-item4': 'Variedade de doces',
        'gallery-item5': 'Café da manhã',
        'gallery-item6': 'Sabores incríveis',
        'footer-subtitle': 'Deliciando sua vida com doces e carinho.',
        'footer-cta': 'Peça pelo delivery',
        'footer-contact': 'Contato',
        'footer-social': 'Redes Sociais',
        'footer-rights': '© 2026 Doce Nobre. Todos os direitos reservados.'
    },
    'en': {
        'nav-home': 'HOME',
        'nav-products': 'PRODUCTS',
        'nav-about': 'ABOUT',
        'nav-contact': 'CONTACT',
        'hero-title': 'The best moments are made of sweets and love!',
        'hero-subtitle': 'Our passion is creating high-quality artisan sweets. Each cake is made with selected ingredients and lots of love, ensuring incomparable flavor to make your special occasion even sweeter.',
        'hero-cta': 'Order for delivery',
        'hero-discount': 'off your first order.',
        'about-title': 'About',
        'about-desc': 'Doce Nobre specializes in high-quality artisan cakes. Located in El Sobrante, California, we offer a unique and unforgettable experience, combining delicious flavors, beauty, and exceptional service. We transform your special moments into sweet and charming memories.',
        'about-item1': 'Premium quality artisan cakes',
        'about-item2': 'Located in El Sobrante, California',
        'about-item3': 'Selected ingredients and lots of love',
        'about-item4': 'Exceptional and personalized service',
        'about-item5': 'Incomparable flavor in every detail',
        'menu-title': 'Our Menu',
        'cupcake-title': 'Cupcakes',
        'cupcake-desc': 'Delicious cupcakes in various flavors, decorated with creamy frosting.',
        'cupcake-price': '$10.00 each',
        'cupcake-time': 'Fresh daily',
        'cupcake-btn': 'See more',
        'macarons-title': 'Macarons',
        'macarons-desc': 'Traditional French macarons in various colors and flavors.',
        'macarons-price': '$5.00 each',
        'macarons-time': 'Made daily',
        'macarons-btn': 'See more',
        'cakes-title': 'Cakes and Pies',
        'cakes-desc': 'Artisan cakes and pies perfect for any occasion.',
        'cakes-price': 'Starting at $80.00',
        'cakes-time': 'Made to order',
        'cakes-btn': 'See more',
        'brigadeiro-title': 'Gourmet Brigadeiros',
        'brigadeiro-desc': 'Brigadeiros made with Belgian chocolate and premium ingredients.',
        'brigadeiro-price': '$3.50 each',
        'brigadeiro-time': 'Fresh daily',
        'brigadeiro-btn': 'See more',
        'desserts-title': 'Frozen Desserts',
        'desserts-desc': 'Mousses, trifles and other delicious frozen desserts.',
        'desserts-price': '$15.00 each',
        'desserts-time': 'Ready to serve',
        'desserts-btn': 'See more',
        'testimonials-title': 'Some of our customers',
        'gallery-title': 'Gallery',
        'gallery-item1': 'Great atmosphere',
        'gallery-item2': 'Delicious sweets',
        'gallery-item3': 'Artistic cakes',
        'gallery-item4': 'Variety of sweets',
        'gallery-item5': 'Breakfast',
        'gallery-item6': 'Amazing flavors',
        'footer-subtitle': 'Delighting your life with sweets and love.',
        'footer-cta': 'Order for delivery',
        'footer-contact': 'Contact',
        'footer-social': 'Social Media',
        'footer-rights': '© 2026 Doce Nobre. All rights reserved.'
    },
    'es': {
        'nav-home': 'INICIO',
        'nav-products': 'PRODUCTOS',
        'nav-about': 'ACERCA',
        'nav-contact': 'CONTACTO',
        'hero-title': '¡Los mejores momentos están hechos de dulces y cariño!',
        'hero-subtitle': 'Nuestra pasión es crear dulces artesanales de alta calidad. Cada pastel está hecho con ingredientes seleccionados y mucho cariño, garantizando un sabor incomparable para hacer su ocasión especial aún más dulce.',
        'hero-cta': 'Pedir a domicilio',
        'hero-discount': 'de descuento en su primer pedido.',
        'about-title': 'Acerca',
        'about-desc': 'Doce Nobre se especializa en pasteles artesanales de alta calidad. Ubicados en El Sobrante, California, ofrecemos una experiencia única e inolvidable, combinando sabores deliciosos, belleza y servicio excepcional. Transformamos sus momentos especiales en recuerdos dulces y encantadores.',
        'about-item1': 'Pasteles artesanales de calidad superior',
        'about-item2': 'Ubicados en El Sobrante, California',
        'about-item3': 'Ingredientes seleccionados y mucho cariño',
        'about-item4': 'Servicio excepcional y personalizado',
        'about-item5': 'Sabor incomparable en cada detalle',
        'menu-title': 'Nuestro Menú',
        'cupcake-title': 'Cupcakes',
        'cupcake-desc': 'Deliciosos cupcakes en varios sabores, decorados con glaseado cremoso.',
        'cupcake-price': '$10.00 cada uno',
        'cupcake-time': 'Fresco del día',
        'cupcake-btn': 'Ver más',
        'macarons-title': 'Macarons',
        'macarons-desc': 'Macarons franceses tradicionales en varios colores y sabores.',
        'macarons-price': '$5.00 cada uno',
        'macarons-time': 'Hecho diariamente',
        'macarons-btn': 'Ver más',
        'cakes-title': 'Tartas y Pasteles',
        'cakes-desc': 'Tartas y pasteles artesanales perfectos para cualquier ocasión.',
        'cakes-price': 'Desde $80.00',
        'cakes-time': 'Bajo pedido',
        'cakes-btn': 'Ver más',
        'brigadeiro-title': 'Brigadeiros Gourmet',
        'brigadeiro-desc': 'Brigadeiros hechos con chocolate belga e ingredientes premium.',
        'brigadeiro-price': '$3.50 cada uno',
        'brigadeiro-time': 'Fresco del día',
        'brigadeiro-btn': 'Ver más',
        'desserts-title': 'Postres Helados',
        'desserts-desc': 'Mousses, pavés y otros deliciosos postres helados.',
        'desserts-price': '$15.00 cada uno',
        'desserts-time': 'Listo para servir',
        'desserts-btn': 'Ver más',
        'testimonials-title': 'Algunos de nuestros clientes',
        'gallery-title': 'Galería',
        'gallery-item1': 'Gran ambiente',
        'gallery-item2': 'Dulces deliciosos',
        'gallery-item3': 'Pasteles artísticos',
        'gallery-item4': 'Variedad de dulces',
        'gallery-item5': 'Desayuno',
        'gallery-item6': 'Sabores increíbles',
        'footer-subtitle': 'Deleitando su vida con dulces y cariño.',
        'footer-cta': 'Pedir a domicilio',
        'footer-contact': 'Contacto',
        'footer-social': 'Redes Sociales',
        'footer-rights': '© 2026 Doce Nobre. Todos los derechos reservados.'
    }
};

const whatsappMessages = {
    'pt-BR': {
        general: 'Olá, gostaria de saber mais sobre os produtos da Doce Nobre',
        cupcake: 'Quais sabores de cupcake?',
        macarons: 'Quais sabores de macarons?',
        cakes: 'Quais opções de tortas e bolos?',
        brigadeiros: 'Quais sabores de brigadeiros?',
        desserts: 'Quais sobremesas geladas?'
    },
    'en': {
        general: 'Hello, I would like to know more about Doce Nobre products',
        cupcake: 'What cupcake flavors do you have?',
        macarons: 'What macaron flavors do you have?',
        cakes: 'What cake and pie options do you have?',
        brigadeiros: 'What brigadeiro flavors do you have?',
        desserts: 'What frozen desserts do you have?'
    },
    'es': {
        general: 'Hola, me gustaría saber más sobre los productos de Doce Nobre',
        cupcake: '¿Qué sabores de cupcake tienen?',
        macarons: '¿Qué sabores de macarons tienen?',
        cakes: '¿Qué opciones de tartas y pasteles tienen?',
        brigadeiros: '¿Qué sabores de brigadeiros tienen?',
        desserts: '¿Qué postres helados tienen?'
    }
};

// Carregar idioma salvo ou usar padrão
let currentLanguage = localStorage.getItem('selectedLanguage') || 'pt-BR';

//Função para traduzir a página
function translatePage(language) {
    const trans = translations[language];
    if (!trans) return;
    
    // Traduzir todos os elementos com data-i18n
    document.querySelectorAll('[data-i18n]').forEach(element => {
        const key = element.getAttribute('data-i18n');
        if (trans[key]) {
            element.textContent = trans[key];
        }
    });
    
    console.log('Página traduzida para:', language);
}

// Função para atualizar os links do WhatsApp
function updateWhatsAppLinks(language) {
    const messages = whatsappMessages[language];
    const whatsappNumber = '15308068154';
    
    // Atualizar todos os links do WhatsApp no site
    document.querySelectorAll('a[href*="wa.me"]').forEach(link => {
        const href = link.getAttribute('href');
        let messageType = 'general';
        
        // Identificar o tipo de mensagem baseado no conteúdo atual
        if (href.includes('cupcake')) {
            messageType = 'cupcake';
        } else if (href.includes('macarons')) {
            messageType = 'macarons';
        } else if (href.includes('tortas') || href.includes('bolos') || href.includes('cake')) {
            messageType = 'cakes';
        } else if (href.includes('brigadeiros')) {
            messageType = 'brigadeiros';
        } else if (href.includes('sobremesas') || href.includes('geladas') || href.includes('dessert')) {
            messageType = 'desserts';
        }
        
        // Atualizar o link com a mensagem no idioma correto
        const newMessage = encodeURIComponent(messages[messageType]);
        link.setAttribute('href', `https://wa.me/${whatsappNumber}?text=${newMessage}`);
    });
}

// Função para atualizar o idioma ativo
function setActiveLanguage(language) {
    currentLanguage = language;
    localStorage.setItem('selectedLanguage', language);
    
    // Atualizar botões
    document.querySelectorAll('.lang-btn').forEach(btn => {
        if (btn.getAttribute('data-lang') === language) {
            btn.classList.add('active');
        } else {
            btn.classList.remove('active');
        }
    });
    
    // Traduzir a página
    translatePage(language);
    
    // Atualizar links do WhatsApp
    updateWhatsAppLinks(language);
    
    console.log('Idioma alterado para:', language);
}

// ========================================
// Menu Mobile Toggle
// ========================================
const navbarToggle = document.getElementById('navbarToggle');
const navbarMenu = document.querySelector('.navbar-menu');

if (navbarToggle) {
    navbarToggle.addEventListener('click', function() {
        navbarToggle.classList.toggle('active');
        navbarMenu.classList.toggle('active');
    });

    // Fechar menu ao clicar em um link
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', () => {
            navbarToggle.classList.remove('active');
            navbarMenu.classList.remove('active');
        });
    });
}

// ========================================
// Navbar Scroll - Adicionar classe active ao link
// ========================================
window.addEventListener('scroll', function() {
    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('.nav-link');
    
    let current = '';
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (pageYOffset >= (sectionTop - 150)) {
            current = section.getAttribute('id');
        }
    });

    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === '#' + current) {
            link.classList.add('active');
        }
    });
});

// ========================================
// Funcionalidade das Miniaturas da Seção About
// ========================================
document.addEventListener('DOMContentLoaded', function() {
    const mainImage = document.getElementById('mainImage');
    const thumbnails = document.querySelectorAll('.thumbnail');
    const aboutImages = [
        'public/img/about.webp',
        'public/img/about2.jpg',
        'public/img/about3.webp',
        'public/img/about4.webp'
    ];
    let currentImageIndex = 0;

    // Troca de imagem automática a cada 3 segundos
    setInterval(() => {
        currentImageIndex = (currentImageIndex + 1) % aboutImages.length;
        mainImage.src = aboutImages[currentImageIndex];
        
        // Atualizar classe active nas miniaturas
        thumbnails.forEach((thumb, index) => {
            if (index === currentImageIndex) {
                thumb.classList.add('active');
            } else {
                thumb.classList.remove('active');
            }
        });
    }, 3000);

    // Click nas miniaturas para trocar imagem
    thumbnails.forEach((thumbnail, index) => {
        thumbnail.addEventListener('click', function() {
            const imageSrc = this.getAttribute('data-image');
            mainImage.src = imageSrc;
            currentImageIndex = index;
            
            // Remover classe active de todas e adicionar na clicada
            thumbnails.forEach(thumb => thumb.classList.remove('active'));
            this.classList.add('active');
        });
    });

    // ========================================
    // Inicializar Sistema de Idiomas
    // ========================================
    console.log('Inicializando sistema de idiomas...');
    setActiveLanguage(currentLanguage);
    
    // Adicionar event listeners aos botões de idioma
    document.querySelectorAll('.lang-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            const selectedLang = this.getAttribute('data-lang');
            console.log('Botão clicado:', selectedLang);
            setActiveLanguage(selectedLang);
        });
    });
    
    console.log('SweetShop Website - Carregado com sucesso! 🍰');
});

// ========================================
// Carrossel de Serviços
// ========================================
const servicesCarousel = document.querySelector('.services-carousel');
const serviceCards = document.querySelectorAll('.service-card');
const prevBtn = document.querySelector('.services .carousel-btn.prev');
const nextBtn = document.querySelector('.services .carousel-btn.next');

let currentServiceIndex = 0;

function updateServicesCarousel() {
    const cardWidth = serviceCards[0].offsetWidth;
    const gap = 24; // 1.5rem em pixels
    const isMobile = window.innerWidth < 768;
    const cardsToShow = isMobile ? 1 : 3;
    const scrollAmount = (cardWidth + gap) * cardsToShow;
    
    servicesCarousel.scrollTo({
        left: currentServiceIndex * scrollAmount,
        behavior: 'smooth'
    });
}

prevBtn.addEventListener('click', () => {
    const isMobile = window.innerWidth < 768;
    const maxIndex = isMobile ? serviceCards.length - 1 : Math.ceil(serviceCards.length / 3) - 1;
    
    if (currentServiceIndex > 0) {
        currentServiceIndex--;
    } else {
        currentServiceIndex = maxIndex;
    }
    updateServicesCarousel();
});

nextBtn.addEventListener('click', () => {
    const isMobile = window.innerWidth < 768;
    const maxIndex = isMobile ? serviceCards.length - 1 : Math.ceil(serviceCards.length / 3) - 1;
    
    if (currentServiceIndex < maxIndex) {
        currentServiceIndex++;
    } else {
        currentServiceIndex = 0;
    }
    updateServicesCarousel();
});

// ========================================
// Carrossel de Depoimentos
// ========================================
const testimonialsCarousel = document.querySelector('.testimonials-carousel');
const testimonialCards = document.querySelectorAll('.testimonial-card');
const testimonialsPrevBtn = document.querySelector('.testimonials-prev');
const testimonialsNextBtn = document.querySelector('.testimonials-next');

let currentTestimonialIndex = 0;

function updateTestimonialsCarousel() {
    const cardWidth = testimonialCards[0].offsetWidth;
    const gap = 24; // 1.5rem em pixels
    const scrollAmount = cardWidth + gap;
    
    testimonialsCarousel.scrollTo({
        left: currentTestimonialIndex * scrollAmount,
        behavior: 'smooth'
    });
}

testimonialsPrevBtn.addEventListener('click', () => {
    if (currentTestimonialIndex > 0) {
        currentTestimonialIndex--;
    } else {
        currentTestimonialIndex = testimonialCards.length - 1;
    }
    updateTestimonialsCarousel();
});

testimonialsNextBtn.addEventListener('click', () => {
    if (currentTestimonialIndex < testimonialCards.length - 1) {
        currentTestimonialIndex++;
    } else {
        currentTestimonialIndex = 0;
    }
    updateTestimonialsCarousel();
});

// Auto-play para depoimentos (opcional)
setInterval(() => {
    if (currentTestimonialIndex < testimonialCards.length - 1) {
        currentTestimonialIndex++;
    } else {
        currentTestimonialIndex = 0;
    }
    updateTestimonialsCarousel();
}, 5000); // Muda a cada 5 segundos

// ========================================
// Atualizar carrossel ao redimensionar janela
// ========================================
let resizeTimer;
window.addEventListener('resize', () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => {
        updateServicesCarousel();
        updateTestimonialsCarousel();
    }, 250);
});

// ========================================
// Scroll suave para links internos (se houver)
// ========================================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const href = this.getAttribute('href');
        if (href !== '#' && href.length > 1) {
            e.preventDefault();
            const target = document.querySelector(href);
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        }
    });
});

// ========================================
// Prevenir arrasto de imagens
// ========================================
document.querySelectorAll('img').forEach(img => {
    img.addEventListener('dragstart', (e) => {
        e.preventDefault();
    });
});

// ========================================
// Loading de imagens lazy
// ========================================
if ('loading' in HTMLImageElement.prototype) {
    const images = document.querySelectorAll('img[loading="lazy"]');
    images.forEach(img => {
        img.src = img.src;
    });
} else {
    // Fallback para navegadores antigos
    const script = document.createElement('script');
    script.src = 'https://cdnjs.cloudflare.com/ajax/libs/lazysizes/5.3.2/lazysizes.min.js';
    document.body.appendChild(script);
}
