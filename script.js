// Enhanced River Plaza JavaScript - Professional & Accessible with Booking System and Room Gallery
'use strict';

// Global Variables
let isMenuOpen = false;
let currentFilter = 'all';
let isScrolling = false;
let bookingData = {};
let particles = [];
let animationFrame;
let currentRoomData = null;
let currentImageIndex = 0;
let galleryImages = [];

// Room Data with Multiple Images
const ROOM_DATA = {
    standard: {
        title: 'Chambre Standard',
        price: 75,
        features: [
            'Salle de bain privative',
            'Wi-Fi haut débit',
            'Climatisation individuelle',
            'Écran plat 32"',
            'Lit confortable',
            'Bureau de travail'
        ],
        images: [
            'https://images.unsplash.com/photo-1631049307264-da0ec9d70b04?ixlib=4.0.3&auto=format&fit=crop&w=800&q=80',
            'https://images.unsplash.com/photo-1611892446193-421b3b193e2a?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
            'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
            'https://images.unsplash.com/photo-1564014112778-78cf82a35a88?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
            'https://images.unsplash.com/photo-1432402679952-40a-802b6e8a?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
        ]
    },
    deluxe: {
        title: 'Suite Deluxe',
        price: 150,
        features: [
            'Espace de vie séparé',
            'Cuisine entièrement équipée',
            'Terrasse privative',
            'Mini-bar premium',
            'Vue panoramique',
            'Salon confortable',
            'Service de chambre'
        ],
        images: [
            'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
            'https://images.unsplash.com/photo-156667726607-8de9934104e6?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
            'https://images.unsplash.com/photo-1590490332326-05f7a5e5b2eb?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
            'https://images.unsplash.com/photo-1520250498-8f4a6d5a5d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
            'https://images.unsplash.com/photo-156667726607-8de9934104e6?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
        ]
    },
    luxe: {
        title: 'Suite de Luxe',
        price: 250,
        features: [
            'Deux chambres spacieuses',
            'Salon privatif',
            'Service concierge 24/7',
            'Spa et bain à remous',
            'Vue imprenable',
            'Service premium',
            'Suite présidentielle'
        ],
        images: [
            'https://images.unsplash.com/photo-1590490332326-05f7a5e5b2eb?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
            'https://images.unsplash.com/photo-1611892446193-421b3b193e2a?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
            'https://images.unsplash.com/photo-1520250498-8f4a6d5a5d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
            'https://images.unsplash.com/photo-156667726607-8de9934104e6?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
            'https://images.unsplash.com/photo-1564014112778-78cf82a35a88?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
            'https://images.unsplash.com/photo-1590490332326-05f7a5e5b2eb?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
        ]
    }
};

// DOM Elements
const mobileMenuBtn = document.getElementById('mobile-menu-btn');
const mobileMenu = document.getElementById('mobile-menu');
const backToTopBtn = document.getElementById('back-to-top');
const contactForm = document.getElementById('contact-form');
const newsletterForm = document.getElementById('newsletter-form');
const filterButtons = document.querySelectorAll('[data-filter]');
const roomCards = document.querySelectorAll('[data-category]');
const bookingForm = document.getElementById('booking-form');
const heroSection = document.getElementById('accueil');
const heroParticles = document.getElementById('hero-particles');

// Initialize on DOM Load
document.addEventListener('DOMContentLoaded', () => {
    initializeApp();
});

function initializeApp() {
    setupEventListeners();
    setupIntersectionObserver();
    initializeFilterSystem();
    setupScrollEffects();
    setupFormHandlers();
    initializeAnimations();
    initializeBookingSystem();
    setupDateValidation();
    initializeHeroAnimations();
    console.log('River Plaza website initialized successfully');
}

// Hero Section Animations
function initializeHeroAnimations() {
    if (heroSection) {
        generateParticles();
        setupHeroInteractions();
        setupParallaxEffect();
    }
}

// Generate Animated Particles
function generateParticles() {
    if (!heroParticles) return;
    
    const particleCount = 50;
    
    for (let i = 0; i < particleCount; i++) {
        createParticle(i);
    }
    
    // Start animation loop
    animateParticles();
}

function createParticle(index) {
    const particle = document.createElement('div');
    particle.className = 'particle';
    particle.style.left = Math.random() * 100 + '%';
    particle.style.animationDelay = Math.random() * 8 + 's';
    particle.style.animationDuration = (8 + Math.random() * 4) + 's';
    
    heroParticles.appendChild(particle);
    particles.push(particle);
}

function animateParticles() {
    function animate() {
        particles.forEach((particle, index) => {
            if (Math.random() < 0.01) { // Occasionally reset particle
                particle.style.left = Math.random() * 100 + '%';
                particle.style.animationDelay = '0s';
            }
        });
        
        animationFrame = requestAnimationFrame(animate);
    }
    
    animate();
}

// Setup Hero Interactions
function setupHeroInteractions() {
    // Enhanced button interactions
    const heroButtons = heroSection.querySelectorAll('button');
    
    heroButtons.forEach(button => {
        button.addEventListener('mouseenter', function() {
            createRippleEffect(this);
        });
        
        button.addEventListener('click', function(e) {
            createClickEffect(e, this);
        });
    });
    
    // Feature cards interactions
    const featureCards = heroSection.querySelectorAll('.hero-feature-card');
    
    featureCards.forEach((card, index) => {
        card.addEventListener('mouseenter', function() {
            this.style.animationDelay = '0s';
        });
    });
}

// Create Ripple Effect on Buttons
function createRippleEffect(button) {
    const ripple = document.createElement('div');
    const rect = button.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height);
    
    ripple.style.width = ripple.style.height = size + 'px';
    ripple.style.left = '50%';
    ripple.style.top = '50%';
    ripple.style.transform = 'translate(-50%, -50%)';
    ripple.style.background = 'rgba(255, 255, 255, 0.5)';
    ripple.style.borderRadius = '50%';
    ripple.style.position = 'absolute';
    ripple.style.pointerEvents = 'none';
    ripple.style.animation = 'ripple 0.6s ease-out';
    
    button.style.position = 'relative';
    button.style.overflow = 'hidden';
    button.appendChild(ripple);
    
    setTimeout(() => {
        ripple.remove();
    }, 600);
}

// Create Click Effect
function createClickEffect(e, element) {
    const effect = document.createElement('div');
    const rect = element.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    
    effect.style.width = '20px';
    effect.style.height = '20px';
    effect.style.left = x + 'px';
    effect.style.top = y + 'px';
    effect.style.transform = 'translate(-50%, -50%)';
    effect.style.background = 'rgba(255, 255, 255, 0.8)';
    effect.style.borderRadius = '50%';
    effect.style.position = 'absolute';
    effect.style.pointerEvents = 'none';
    effect.style.animation = 'clickBurst 0.8s ease-out';
    
    element.style.position = 'relative';
    element.style.overflow = 'hidden';
    element.appendChild(effect);
    
    setTimeout(() => {
        effect.remove();
    }, 800);
}

// Setup Parallax Effect
function setupParallaxEffect() {
    let ticking = false;
    
    function updateParallax() {
        const scrolled = window.pageYOffset;
        const parallaxElements = heroSection.querySelectorAll('.hero-floating-element');
        
        parallaxElements.forEach((element, index) => {
            const speed = 0.5 + (index * 0.1);
            const yPos = -(scrolled * speed);
            element.style.transform = `translateY(${yPos}px)`;
        });
        
        ticking = false;
    }
    
    function requestTick() {
        if (!ticking) {
            window.requestAnimationFrame(updateParallax);
            ticking = true;
        }
    }
    
    window.addEventListener('scroll', requestTick);
}

// Add CSS animations dynamically
function addHeroAnimationsCSS() {
    const style = document.createElement('style');
    style.textContent = `
        @keyframes ripple {
            0% {
                transform: translate(-50%, -50%) scale(0);
                opacity: 1;
            }
            100% {
                transform: translate(-50%, -50%) scale(4);
                opacity: 0;
            }
        }
        
        @keyframes clickBurst {
            0% {
                transform: translate(-50%, -50%) scale(0);
                opacity: 1;
            }
            100% {
                transform: translate(-50%, -50%) scale(3);
                opacity: 0;
            }
        }
    `;
    document.head.appendChild(style);
}

// Initialize animations on load
addHeroAnimationsCSS();

// Room Gallery Functions
function openRoomModal(roomType) {
    const modal = document.getElementById('room-modal');
    const roomData = ROOM_DATA[roomType];
    
    if (!roomData) return;
    
    currentRoomData = roomData;
    galleryImages = roomData.images;
    currentImageIndex = 0;
    
    // Update modal content
    document.getElementById('modal-title').textContent = roomData.title;
    document.getElementById('room-title').textContent = roomData.title;
    document.getElementById('room-price').textContent = `${roomData.price}€/nuit`;
    
    // Update features
    const featuresList = document.getElementById('room-features');
    featuresList.innerHTML = '';
    roomData.features.forEach(feature => {
        const li = document.createElement('li');
        li.textContent = feature;
        featuresList.appendChild(li);
    });
    
    // Generate gallery
    generateGallery();
    
    // Show modal
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
    
    // Focus management
    setTimeout(() => {
        modal.querySelector('.close-modal').focus();
    }, 100);
}

function closeRoomModal() {
    const modal = document.getElementById('room-modal');
    modal.classList.remove('active');
    document.body.style.overflow = '';
    currentRoomData = null;
    galleryImages = [];
    currentImageIndex = 0;
}

function generateGallery() {
    const gallery = document.getElementById('room-gallery');
    gallery.innerHTML = '';
    
    galleryImages.forEach((image, index) => {
        const item = document.createElement('div');
        item.className = 'room-gallery-item';
        item.onclick = () => selectImage(index);
        
        const img = document.createElement('img');
        img.src = image;
        img.alt = `${currentRoomData.title} - Image ${index + 1}`;
        img.loading = 'lazy';
        
        const caption = document.createElement('div');
        caption.className = 'room-gallery-caption';
        caption.textContent = getImageCaption(index);
        
        item.appendChild(img);
        item.appendChild(caption);
        gallery.appendChild(item);
    });
    
    updateGalleryNavigation();
}

function getImageCaption(index) {
    const captions = [
        'Vue principale',
        'Espace de vie',
        'Salle de bain',
        'Vue depuis la chambre',
        'Détails de la décoration',
        'Vue panoramique'
    ];
    return captions[index] || `Image ${index + 1}`;
}

function selectImage(index) {
    currentImageIndex = index;
    updateGalleryNavigation();
    
    // Scroll to selected image
    const gallery = document.getElementById('room-gallery');
    const items = gallery.querySelectorAll('.room-gallery-item');
    if (items[index]) {
        items[index].scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
}

function nextImage() {
    if (currentImageIndex < galleryImages.length - 1) {
        selectImage(currentImageIndex + 1);
    }
}

function previousImage() {
    if (currentImageIndex > 0) {
        selectImage(currentImageIndex - 1);
    }
}

function updateGalleryNavigation() {
    const prevBtn = document.getElementById('prev-btn');
    const nextBtn = document.getElementById('next-btn');
    
    prevBtn.disabled = currentImageIndex === 0;
    nextBtn.disabled = currentImageIndex === galleryImages.length - 1;
}

function scrollToBooking() {
    closeRoomModal();
    setTimeout(() => {
        const bookingSection = document.getElementById('reservation');
        if (bookingSection) {
            bookingSection.scrollIntoView({ behavior: 'smooth' });
            
            // Pre-fill room type if available
            if (currentRoomData) {
                const roomTypeSelect = document.getElementById('roomType');
                if (roomTypeSelect) {
                    const roomTypeMap = {
                        'Chambre Standard': 'standard',
                        'Suite Deluxe': 'deluxe',
                        'Suite de Luxe': 'luxe'
                    };
                    const roomTypeValue = roomTypeMap[currentRoomData.title];
                    if (roomTypeValue) {
                        roomTypeSelect.value = roomTypeValue;
                        updateBookingSummary();
                    }
                }
            }
        }
    }, 300);
}

// Keyboard navigation for modal
document.addEventListener('keydown', function(e) {
    const modal = document.getElementById('room-modal');
    if (!modal.classList.contains('active')) return;
    
    switch(e.key) {
        case 'Escape':
            closeRoomModal();
            break;
        case 'ArrowLeft':
            previousImage();
            break;
        case 'ArrowRight':
            nextImage();
            break;
    }
});

// Click outside to close modal
document.getElementById('room-modal').addEventListener('click', function(e) {
    if (e.target === this) {
        closeRoomModal();
    }
});

// Add click handlers to room cards
function setupRoomCardHandlers() {
    document.querySelectorAll('.card-hover').forEach(card => {
        const category = card.dataset.category;
        if (category) {
            const viewGalleryBtn = document.createElement('button');
            viewGalleryBtn.className = 'view-gallery-btn mt-4 w-full';
            viewGalleryBtn.innerHTML = '<i class="fas fa-images mr-2"></i>Voir la galerie';
            viewGalleryBtn.onclick = () => openRoomModal(category);
            viewGalleryBtn.setAttribute('aria-label', `Voir la galerie de ${ROOM_DATA[category]?.title || category}`);
            
            const buttonContainer = card.querySelector('button').parentElement;
            if (buttonContainer) {
                buttonContainer.appendChild(viewGalleryBtn);
            }
        }
    });
}

// Initialize room card handlers
setupRoomCardHandlers();

// Booking System Initialization
function initializeBookingSystem() {
    if (bookingForm) {
        setupBookingForm();
        updateBookingSummary();
        generateMiniCalendar();
    }
    
    // Setup room reservation buttons
    document.querySelectorAll('.card-hover button').forEach(button => {
        if (button.textContent.includes('Réserver')) {
            button.addEventListener('click', function() {
                const roomType = this.closest('.card-hover').getAttribute('data-category');
                scrollToBooking(roomType);
            });
        }
    });
    
    // Hero booking button
    document.querySelectorAll('button').forEach(button => {
        if (button.textContent.includes('Réserver maintenant')) {
            button.addEventListener('click', () => {
                document.getElementById('reservation').scrollIntoView({ behavior: 'smooth' });
            });
        }
    });
}

// Booking Form Setup
function setupBookingForm() {
    // Room type selection
    document.querySelectorAll('input[name="roomType"]').forEach(radio => {
        radio.addEventListener('change', updateBookingSummary);
    });
    
    // Date changes
    const checkinInput = document.getElementById('checkin');
    const checkoutInput = document.getElementById('checkout');
    
    if (checkinInput && checkoutInput) {
        checkinInput.addEventListener('change', () => {
            validateDates();
            updateBookingSummary();
        });
        
        checkoutInput.addEventListener('change', () => {
            validateDates();
            updateBookingSummary();
        });
    }
    
    // Guest changes
    ['adults', 'children'].forEach(id => {
        const element = document.getElementById(id);
        if (element) {
            element.addEventListener('change', updateBookingSummary);
        }
    });
    
    // Form submission
    bookingForm.addEventListener('submit', handleBookingSubmit);
}

// Date Validation Setup
function setupDateValidation() {
    const today = new Date();
    const tomorrow = new Date(today);
    tomorrow.setDate(tomorrow.getDate() + 1);
    
    const checkinInput = document.getElementById('checkin');
    const checkoutInput = document.getElementById('checkout');
    
    if (checkinInput) {
        checkinInput.min = today.toISOString().split('T')[0];
        checkinInput.value = tomorrow.toISOString().split('T')[0];
    }
    
    if (checkoutInput) {
        const dayAfter = new Date(tomorrow);
        dayAfter.setDate(dayAfter.getDate() + 1);
        checkoutInput.min = dayAfter.toISOString().split('T')[0];
        checkoutInput.value = dayAfter.toISOString().split('T')[0];
    }
}

// Validate Dates
function validateDates() {
    const checkinInput = document.getElementById('checkin');
    const checkoutInput = document.getElementById('checkout');
    
    if (!checkinInput || !checkoutInput) return;
    
    const checkin = new Date(checkinInput.value);
    const checkout = new Date(checkoutInput.value);
    
    // Update checkout min date
    const minCheckout = new Date(checkin);
    minCheckout.setDate(minCheckout.getDate() + 1);
    checkoutInput.min = minCheckout.toISOString().split('T')[0];
    
    // If checkout is before checkin, update it
    if (checkout <= checkin) {
        checkoutInput.value = minCheckout.toISOString().split('T')[0];
    }
}

// Update Booking Summary
function updateBookingSummary() {
    const summaryContainer = document.getElementById('booking-summary');
    if (!summaryContainer) return;
    
    const roomType = document.querySelector('input[name="roomType"]:checked')?.value;
    const checkin = document.getElementById('checkin')?.value;
    const checkout = document.getElementById('checkout')?.value;
    const adults = document.getElementById('adults')?.value || 1;
    const children = document.getElementById('children')?.value || 0;
    
    if (!roomType || !checkin || !checkout) {
        summaryContainer.innerHTML = `
            <div class="text-center py-8 text-gray-500">
                <i class="fas fa-calendar-alt text-4xl mb-4"></i>
                <p>Sélectionnez vos dates pour voir le récapitulatif</p>
            </div>
        `;
        return;
    }
    
    const checkinDate = new Date(checkin);
    const checkoutDate = new Date(checkout);
    const nights = Math.ceil((checkoutDate - checkinDate) / (1000 * 60 * 60 * 24));
    const roomPrice = ROOM_PRICES[roomType];
    const totalPrice = roomPrice * nights;
    
    bookingData = {
        roomType,
        checkin,
        checkout,
        adults: parseInt(adults),
        children: parseInt(children),
        nights,
        roomPrice,
        totalPrice
    };
    
    summaryContainer.innerHTML = `
        <div class="space-y-4">
            <div class="flex justify-between items-center pb-3 border-b">
                <div>
                    <div class="font-semibold">Chambre ${roomType.charAt(0).toUpperCase() + roomType.slice(1)}</div>
                    <div class="text-sm text-gray-500">${nights} ${nights > 1 ? 'nuits' : 'nuit'}</div>
                </div>
                <div class="text-right">
                    <div class="text-xl font-bold">${roomPrice}€</div>
                    <div class="text-sm text-gray-500">par nuit</div>
                </div>
            </div>
            
            <div class="flex justify-between items-center pb-3 border-b">
                <div>
                    <div class="font-semibold">Dates</div>
                    <div class="text-sm text-gray-500">Arrivée: ${checkinDate.toLocaleDateString('fr-FR')}</div>
                    <div class="text-sm text-gray-500">Départ: ${checkoutDate.toLocaleDateString('fr-FR')}</div>
                </div>
                <div class="text-right">
                    <div class="text-sm text-gray-500">Total nuits</div>
                    <div class="font-semibold">${nights}</div>
                </div>
            </div>
            
            <div class="flex justify-between items-center pb-3 border-b">
                <div>
                    <div class="font-semibold">Occupants</div>
                    <div class="text-sm text-gray-500">${adults} adulte${adults > 1 ? 's' : ''}</div>
                    ${children > 0 ? `<div class="text-sm text-gray-500">${children} enfant${children > 1 ? 's' : ''}</div>` : ''}
                </div>
                <div class="text-right">
                    <div class="text-sm text-gray-500">Total personnes</div>
                    <div class="font-semibold">${parseInt(adults) + parseInt(children)}</div>
                </div>
            </div>
            
            <div class="flex justify-between items-center pt-4">
                <div class="font-semibold text-lg">Total à payer</div>
                <div class="text-2xl font-bold text-blue-600">${totalPrice}€</div>
            </div>
            
            <div class="bg-blue-50 p-4 rounded-lg">
                <div class="flex items-center text-blue-800">
                    <i class="fas fa-info-circle mr-2"></i>
                    <span class="text-sm">Paiement sécurisé • Annulation gratuite jusqu'à 48h avant</span>
                </div>
            </div>
        </div>
    `;
}

// Generate Mini Calendar
function generateMiniCalendar() {
    const calendarContainer = document.getElementById('mini-calendar');
    if (!calendarContainer) return;
    
    const today = new Date();
    const currentMonth = today.getMonth();
    const currentYear = today.getFullYear();
    const firstDay = new Date(currentYear, currentMonth, 1).getDay();
    const daysInMonth = new Date(currentYear, currentMonth + 1, 0).getDate();
    
    const monthNames = ['Janvier', 'Février', 'Mars', 'Avril', 'Mai', 'Juin',
                       'Juillet', 'Août', 'Septembre', 'Octobre', 'Novembre', 'Décembre'];
    
    let calendarHTML = `
        <div class="mb-3 font-semibold">${monthNames[currentMonth]} ${currentYear}</div>
        <div class="grid grid-cols-7 gap-1 text-xs">
            <div class="text-center font-medium text-gray-500">D</div>
            <div class="text-center font-medium text-gray-500">L</div>
            <div class="text-center font-medium text-gray-500">M</div>
            <div class="text-center font-medium text-gray-500">M</div>
            <div class="text-center font-medium text-gray-500">J</div>
            <div class="text-center font-medium text-gray-500">V</div>
            <div class="text-center font-medium text-gray-500">S</div>
    `;
    
    // Empty cells for days before month starts
    for (let i = 0; i < firstDay; i++) {
        calendarHTML += '<div></div>';
    }
    
    // Days of the month
    for (let day = 1; day <= daysInMonth; day++) {
        const date = new Date(currentYear, currentMonth, day);
        const isPast = date < today;
        const isToday = date.toDateString() === today.toDateString();
        
        let classes = 'text-center p-1 rounded cursor-pointer ';
        if (isPast) {
            classes += 'text-gray-300 line-through';
        } else if (isToday) {
            classes += 'bg-blue-600 text-white';
        } else {
            classes += 'hover:bg-blue-100 text-gray-700';
        }
        
        calendarHTML += `<div class="${classes}">${day}</div>`;
    }
    
    calendarHTML += '</div>';
    calendarContainer.innerHTML = calendarHTML;
}

// Scroll to Booking Section
function scrollToBooking(roomType = null) {
    const bookingSection = document.getElementById('reservation');
    if (bookingSection) {
        bookingSection.scrollIntoView({ behavior: 'smooth' });
        
        // Pre-select room type if specified
        if (roomType) {
            setTimeout(() => {
                const roomRadio = document.querySelector(`input[name="roomType"][value="${roomType}"]`);
                if (roomRadio) {
                    roomRadio.checked = true;
                    updateBookingSummary();
                }
            }, 500);
        }
    }
}

// Handle Booking Form Submission
function handleBookingSubmit(e) {
    e.preventDefault();
    
    // Validate form
    if (!validateBookingForm()) {
        showNotification('Veuillez remplir tous les champs obligatoires', 'error');
        return;
    }
    
    // Collect form data
    const formData = new FormData(bookingForm);
    const data = Object.fromEntries(formData);
    
    // Merge with booking data
    const completeBookingData = {
        ...bookingData,
        ...data,
        timestamp: new Date().toISOString()
    };
    
    // Store booking data
    localStorage.setItem('bookingData', JSON.stringify(completeBookingData));
    
    // Show loading state
    const submitBtn = bookingForm.querySelector('button[type="submit"]');
    const originalText = submitBtn.innerHTML;
    submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin mr-2"></i>Traitement en cours...';
    submitBtn.disabled = true;
    
    // Simulate processing
    setTimeout(() => {
        showNotification('Réservation enregistrée! Redirection vers le paiement...', 'success');
        
        // Redirect to payment page
        setTimeout(() => {
            window.location.href = 'payment.html';
        }, 2000);
    }, 1500);
}

// Validate Booking Form
function validateBookingForm() {
    const requiredFields = bookingForm.querySelectorAll('[required]');
    let isValid = true;
    
    requiredFields.forEach(field => {
        if (!field.value.trim()) {
            isValid = false;
            field.classList.add('border-red-500');
        } else {
            field.classList.remove('border-red-500');
        }
    });
    
    // Validate terms acceptance
    const termsCheckbox = bookingForm.querySelector('input[name="terms"]');
    if (!termsCheckbox.checked) {
        isValid = false;
        showNotification('Veuillez accepter les conditions générales', 'error');
    }
    
    return isValid;
}

// Event Listeners Setup
function setupEventListeners() {
    // Mobile menu
    if (mobileMenuBtn) {
        mobileMenuBtn.addEventListener('click', toggleMobileMenu);
        mobileMenuBtn.addEventListener('keydown', handleMenuKeydown);
    }

    // Back to top button
    if (backToTopBtn) {
        backToTopBtn.addEventListener('click', scrollToTop);
    }

    // Smooth scrolling for navigation links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', handleSmoothScroll);
    });

    // Keyboard navigation
    document.addEventListener('keydown', handleKeyboardNavigation);

    // Window resize
    window.addEventListener('resize', handleResize);
    window.addEventListener('orientationchange', handleResize);
}

// Mobile Menu Functions
function toggleMobileMenu() {
    isMenuOpen = !isMenuOpen;
    
    if (mobileMenu) {
        mobileMenu.classList.toggle('hidden');
        
        // Update ARIA attributes
        if (mobileMenuBtn) {
            mobileMenuBtn.setAttribute('aria-expanded', isMenuOpen.toString());
            mobileMenuBtn.querySelector('i').className = isMenuOpen ? 'fas fa-times text-2xl text-gray-700' : 'fas fa-bars text-2xl text-gray-700';
        }
        
        // Focus management
        if (isMenuOpen) {
            const firstMenuItem = mobileMenu.querySelector('a');
            if (firstMenuItem) firstMenuItem.focus();
        }
    }
}

function handleMenuKeydown(event) {
    if (event.key === 'Escape' && isMenuOpen) {
        toggleMobileMenu();
        mobileMenuBtn.focus();
    }
}

// Smooth Scrolling
function handleSmoothScroll(e) {
    e.preventDefault();
    const targetId = this.getAttribute('href');
    const target = document.querySelector(targetId);
    
    if (target) {
        const headerOffset = 80;
        const elementPosition = target.getBoundingClientRect().top;
        const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

        window.scrollTo({
            top: offsetPosition,
            behavior: 'smooth'
        });

        // Close mobile menu if open
        if (isMenuOpen) {
            toggleMobileMenu();
        }

        // Update URL
        history.pushState(null, null, targetId);
    }
}

// Scroll Effects
function setupScrollEffects() {
    let lastScroll = 0;
    
    window.addEventListener('scroll', () => {
        if (!isScrolling) {
            window.requestAnimationFrame(() => {
                handleScroll();
                isScrolling = false;
            });
            isScrolling = true;
        }
        
        lastScroll = window.pageYOffset;
    });
}

function handleScroll() {
    const scrolled = window.pageYOffset;
    const nav = document.querySelector('nav');
    
    // Navbar background
    if (nav) {
        if (scrolled > 50) {
            nav.classList.add('bg-white/95', 'backdrop-blur-sm', 'shadow-lg');
        } else {
            nav.classList.remove('bg-white/95', 'backdrop-blur-sm', 'shadow-lg');
        }
    }
    
    // Back to top button
    if (backToTopBtn) {
        if (scrolled > 500) {
            backToTopBtn.classList.remove('opacity-0', 'invisible');
            backToTopBtn.classList.add('opacity-100', 'visible');
        } else {
            backToTopBtn.classList.add('opacity-0', 'invisible');
            backToTopBtn.classList.remove('opacity-100', 'visible');
        }
    }
    
    // Parallax effect
    const heroSection = document.querySelector('.parallax');
    if (heroSection) {
        heroSection.style.transform = `translateY(${scrolled * 0.5}px)`;
    }
}

function scrollToTop() {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
}

// Filter System
function initializeFilterSystem() {
    filterButtons.forEach(button => {
        button.addEventListener('click', () => {
            const filter = button.getAttribute('data-filter');
            filterRooms(filter);
            updateFilterButtons(filter);
        });
    });
}

function filterRooms(category) {
    currentFilter = category;
    
    roomCards.forEach(card => {
        const cardCategory = card.getAttribute('data-category');
        
        if (category === 'all' || cardCategory === category) {
            card.style.display = 'block';
            setTimeout(() => {
                card.classList.add('fade-in');
                card.classList.remove('opacity-0', 'scale-95');
            }, 100);
        } else {
            card.classList.add('opacity-0', 'scale-95');
            card.classList.remove('fade-in');
            setTimeout(() => {
                card.style.display = 'none';
            }, 300);
        }
    });
}

function updateFilterButtons(activeFilter) {
    filterButtons.forEach(button => {
        const filter = button.getAttribute('data-filter');
        
        if (filter === activeFilter) {
            button.classList.add('bg-blue-600', 'text-white', 'border-blue-600');
            button.classList.remove('border-gray-300', 'text-gray-600');
        } else {
            button.classList.remove('bg-blue-600', 'text-white', 'border-blue-600');
            button.classList.add('border-gray-300', 'text-gray-600');
        }
    });
}

// Form Handlers
function setupFormHandlers() {
    // Contact form
    if (contactForm) {
        contactForm.addEventListener('submit', handleContactSubmit);
        setupFormValidation(contactForm);
    }
    
    // Newsletter form
    if (newsletterForm) {
        newsletterForm.addEventListener('submit', handleNewsletterSubmit);
        setupFormValidation(newsletterForm);
    }
}

function setupFormValidation(form) {
    const inputs = form.querySelectorAll('input, textarea');
    
    inputs.forEach(input => {
        input.addEventListener('blur', () => validateField(input));
        input.addEventListener('input', () => clearFieldError(input));
    });
}

function validateField(field) {
    const value = field.value.trim();
    const fieldName = field.getAttribute('name');
    let isValid = true;
    let errorMessage = '';
    
    // Required field validation
    if (field.hasAttribute('required') && !value) {
        isValid = false;
        errorMessage = 'Ce champ est requis';
    }
    
    // Email validation
    if (field.type === 'email' && value) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(value)) {
            isValid = false;
            errorMessage = 'Veuillez entrer une adresse email valide';
        }
    }
    
    // Show/hide error
    if (!isValid) {
        showFieldError(field, errorMessage);
    } else {
        clearFieldError(field);
    }
    
    return isValid;
}

function showFieldError(field, message) {
    clearFieldError(field);
    
    field.classList.add('border-red-500', 'focus:ring-red-200');
    
    const errorDiv = document.createElement('div');
    errorDiv.className = 'text-red-500 text-sm mt-1';
    errorDiv.textContent = message;
    errorDiv.setAttribute('role', 'alert');
    
    field.parentNode.appendChild(errorDiv);
}

function clearFieldError(field) {
    field.classList.remove('border-red-500', 'focus:ring-red-200');
    
    const errorDiv = field.parentNode.querySelector('.text-red-500');
    if (errorDiv) {
        errorDiv.remove();
    }
}

function handleContactSubmit(e) {
    e.preventDefault();
    
    const formData = new FormData(contactForm);
    const data = Object.fromEntries(formData);
    
    // Validate all fields
    const inputs = contactForm.querySelectorAll('input, textarea');
    let isValid = true;
    
    inputs.forEach(input => {
        if (!validateField(input)) {
            isValid = false;
        }
    });
    
    if (!isValid) {
        showNotification('Veuillez corriger les erreurs dans le formulaire', 'error');
        return;
    }
    
    // Show loading state
    const submitBtn = contactForm.querySelector('button[type="submit"]');
    const originalText = submitBtn.innerHTML;
    submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin mr-2"></i>Envoi en cours...';
    submitBtn.disabled = true;
    
    // Simulate form submission
    setTimeout(() => {
        showNotification('Message envoyé avec succès! Nous vous contacterons dans les plus brefs délais.', 'success');
        contactForm.reset();
        submitBtn.innerHTML = originalText;
        submitBtn.disabled = false;
        
        // Log submission (in real app, send to server)
        console.log('Contact form submitted:', data);
    }, 2000);
}

function handleNewsletterSubmit(e) {
    e.preventDefault();
    
    const email = newsletterForm.querySelector('input[type="email"]').value;
    
    if (!validateField(newsletterForm.querySelector('input[type="email"]'))) {
        return;
    }
    
    // Show loading state
    const submitBtn = newsletterForm.querySelector('button[type="submit"]');
    const originalText = submitBtn.innerHTML;
    submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin mr-2"></i>Inscription...';
    submitBtn.disabled = true;
    
    // Simulate subscription
    setTimeout(() => {
        showNotification('Inscription à la newsletter réussie! Merci de votre confiance.', 'success');
        newsletterForm.reset();
        submitBtn.innerHTML = originalText;
        submitBtn.disabled = false;
        
        // Log subscription (in real app, send to server)
        console.log('Newsletter subscription:', email);
    }, 1500);
}

// Notification System
function showNotification(message, type = 'info', duration = 5000) {
    const notification = document.createElement('div');
    notification.className = `fixed top-24 right-6 px-6 py-4 rounded-lg shadow-2xl z-50 transform translate-x-full transition-all duration-500 max-w-sm`;
    
    // Set colors based on type
    const colors = {
        success: 'bg-green-600 text-white',
        error: 'bg-red-600 text-white',
        warning: 'bg-yellow-500 text-black',
        info: 'bg-blue-600 text-white'
    };
    
    notification.classList.add(...colors[type].split(' '));
    
    // Icon based on type
    const icons = {
        success: 'fa-check-circle',
        error: 'fa-exclamation-circle',
        warning: 'fa-exclamation-triangle',
        info: 'fa-info-circle'
    };
    
    notification.innerHTML = `
        <div class="flex items-start">
            <i class="fas ${icons[type]} mr-3 mt-1 flex-shrink-0"></i>
            <div class="flex-1">
                <p class="font-medium">${message}</p>
            </div>
            <button class="ml-3 flex-shrink-0" onclick="this.parentElement.parentElement.remove()">
                <i class="fas fa-times hover:opacity-75"></i>
            </button>
        </div>
    `;
    
    notification.setAttribute('role', 'alert');
    notification.setAttribute('aria-live', 'polite');
    
    document.body.appendChild(notification);
    
    // Slide in
    setTimeout(() => {
        notification.classList.remove('translate-x-full');
        notification.classList.add('translate-x-0');
    }, 100);
    
    // Auto remove
    setTimeout(() => {
        notification.classList.add('translate-x-full');
        notification.classList.remove('translate-x-0');
        setTimeout(() => {
            if (notification.parentNode) {
                notification.remove();
            }
        }, 500);
    }, duration);
}

// Intersection Observer for Animations
function setupIntersectionObserver() {
    const options = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                animateElement(entry.target);
            }
        });
    }, options);
    
    // Observe elements
    document.querySelectorAll('.card-hover, .slide-up, .group').forEach(el => {
        observer.observe(el);
    });
    
    // Observe stats for number animation
    const statsContainer = document.querySelector('.bg-gradient-to-r.from-blue-600');
    if (statsContainer) {
        const statsObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    animateNumbers();
                    statsObserver.unobserve(entry.target);
                }
            });
        }, { threshold: 0.5 });
        
        statsObserver.observe(statsContainer);
    }
}

function animateElement(element) {
    element.classList.add('fade-in');
    
    // Add stagger effect for multiple elements
    if (element.parentElement) {
        const siblings = Array.from(element.parentElement.children);
        const index = siblings.indexOf(element);
        element.style.animationDelay = `${index * 0.1}s`;
    }
}

function animateNumbers() {
    const numbers = document.querySelectorAll('.text-4xl, .text-5xl');
    
    numbers.forEach(number => {
        const text = number.textContent;
        const finalNumber = parseInt(text.replace(/[^0-9]/g, ''));
        
        if (!isNaN(finalNumber)) {
            animateValue(number, 0, finalNumber, 2000);
        }
    });
}

function animateValue(element, start, end, duration) {
    const startTime = performance.now();
    
    function update(currentTime) {
        const elapsed = currentTime - startTime;
        const progress = Math.min(elapsed / duration, 1);
        
        const easeOutQuart = 1 - Math.pow(1 - progress, 4);
        const current = Math.floor(start + (end - start) * easeOutQuart);
        
        element.textContent = current + element.textContent.replace(/[0-9]/g, '').replace(/ /g, '');
        
        if (progress < 1) {
            requestAnimationFrame(update);
        }
    }
    
    requestAnimationFrame(update);
}

// Keyboard Navigation
function handleKeyboardNavigation(e) {
    // Tab navigation enhancement
    if (e.key === 'Tab') {
        document.body.classList.add('keyboard-navigation');
    }
    
    // Escape key handling
    if (e.key === 'Escape') {
        if (isMenuOpen) {
            toggleMobileMenu();
        }
        
        // Close any open modals or notifications
        const notifications = document.querySelectorAll('[role="alert"]');
        notifications.forEach(notification => notification.remove());
    }
}

// Responsive Handling
function handleResize() {
    // Close mobile menu on resize to desktop
    if (window.innerWidth > 768 && isMenuOpen) {
        toggleMobileMenu();
    }
    
    // Recalculate animations
    setupIntersectionObserver();
}

// Initialize Animations
function initializeAnimations() {
    // Add loading complete class
    setTimeout(() => {
        document.body.classList.add('loaded');
    }, 100);
    
    // Room card hover effects
    document.querySelectorAll('.card-hover').forEach(card => {
        card.addEventListener('mouseenter', () => {
            card.style.transform = 'translateY(-12px) scale(1.02)';
        });
        
        card.addEventListener('mouseleave', () => {
            card.style.transform = 'translateY(0) scale(1)';
        });
    });
    
    // Button ripple effect
    document.querySelectorAll('button').forEach(button => {
        button.addEventListener('click', createRipple);
    });
}

function createRipple(e) {
    const button = e.currentTarget;
    const rect = button.getBoundingClientRect();
    const ripple = document.createElement('span');
    
    const size = Math.max(rect.width, rect.height);
    const x = e.clientX - rect.left - size / 2;
    const y = e.clientY - rect.top - size / 2;
    
    ripple.style.width = ripple.style.height = size + 'px';
    ripple.style.left = x + 'px';
    ripple.style.top = y + 'px';
    ripple.classList.add('ripple');
    
    // Add ripple styles if not already added
    if (!document.querySelector('#ripple-styles')) {
        const style = document.createElement('style');
        style.id = 'ripple-styles';
        style.textContent = `
                    .ripple {
                        position: absolute;
                        border-radius: 50%;
                        background: rgba(255, 255, 255, 0.5);
                        transform: scale(0);
                        animation: ripple 0.6s linear;
                        pointer-events: none;
                    }
                    
                    @keyframes ripple {
                        to {
                            transform: scale(4);
                            opacity: 0;
                        }
                    }
                    
                    button {
                        position: relative;
                        overflow: hidden;
                    }
                `;
        document.head.appendChild(style);
    }
    
    button.appendChild(ripple);
    
    setTimeout(() => {
        ripple.remove();
    }, 600);
}

// Performance optimization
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

// Error handling
window.addEventListener('error', (e) => {
    console.error('JavaScript error:', e.error);
    showNotification('Une erreur est survenue. Veuillez réessayer.', 'error');
});

// Service Worker registration (for PWA)
if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        // In production, register service worker here
        console.log('Service Worker support detected');
    });
}

// Export functions for global access if needed
window.RiverPlaza = {
    showNotification,
    toggleMobileMenu,
    filterRooms,
    scrollToTop
};
