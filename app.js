// Application Data
const appData = {
  features: [
    {
      icon: "🔍",
      title: "OCR Ingredient Scanner",
      description: "Advanced optical character recognition scans any product label with 98% accuracy"
    },
    {
      icon: "⭐",
      title: "VitaScore Health Rating",
      description: "Instant health ratings from 1-10 based on ingredient analysis and nutritional value"
    },
    {
      icon: "🏥",
      title: "Health Condition Checker",
      description: "Personalized recommendations for diabetes, heart disease, allergies, and more"
    },
    {
      icon: "⚠️",
      title: "Dangerous Ingredient Alerts",
      description: "Immediate warnings for harmful additives, allergens, and contraindicated substances"
    },
    {
      icon: "🧠",
      title: "AI-Powered Analysis",
      description: "Machine learning algorithms provide clear explanations of complex ingredient lists"
    },
    {
      icon: "🕌",
      title: "Dietary Preferences",
      description: "Filter for Halal, Vegan, Jain, Kosher, and other religious dietary requirements"
    },
    {
      icon: "👶",
      title: "Child Safety Alerts",
      description: "Special warnings for products unsuitable for children and infants"
    },
    {
      icon: "🌿",
      title: "Natural Alternatives",
      description: "Suggestions for healthier, natural product alternatives and remedies"
    }
  ],
  
  faqs: [
    {
      question: "What is VitaScan and how does it help me?",
      answer: "VitaScan is an AI-powered health app that scans product labels to help you make informed decisions about food and medicine. It analyzes ingredients, provides health ratings, and offers personalized recommendations based on your health conditions."
    },
    {
      question: "How accurate is VitaScan's ingredient recognition?",
      answer: "Our OCR technology achieves 98% accuracy in ingredient recognition. We continuously improve our algorithms using machine learning and user feedback to ensure reliable results."
    },
    {
      question: "Is VitaScan free to use?",
      answer: "VitaScan offers both free and premium features. Basic scanning and health ratings are free, while advanced features like detailed analysis and premium health insights require a subscription."
    },
    {
      question: "Can VitaScan replace medical advice?",
      answer: "No, VitaScan is an educational tool and should not replace professional medical advice. Always consult healthcare providers for medical decisions and treatment plans."
    },
    {
      question: "How does VitaScan protect my health data?",
      answer: "We use end-to-end encryption and don't store your photos or personal health information on our servers. Your privacy and data security are our top priorities."
    },
    {
      question: "What health conditions does VitaScan support?",
      answer: "VitaScan provides recommendations for diabetes, heart disease, hypertension, kidney disease, allergies, celiac disease, and many other conditions based on the latest medical research."
    }
  ],

  chatbotResponses: {
    greeting: [
      "Hello! I'm VitaBot, your health scanning assistant. How can I help you today?",
      "Hi there! I'm here to help you understand VitaScan better. What would you like to know?",
      "Welcome! I'm your AI assistant for VitaScan. Ask me anything about our health scanning features!"
    ],
    
    howItWorks: "VitaScan uses advanced OCR technology to scan product labels. Simply take a photo, and our AI analyzes ingredients to provide health ratings and personalized recommendations based on your health conditions. It's that simple!",
    
    safety: "Absolutely! We prioritize your privacy with end-to-end encryption. Your photos are processed securely and not stored on our servers. Your health data remains completely confidential and is never shared with third parties.",
    
    healthConditions: "VitaScan supports diabetes, heart disease, hypertension, allergies, kidney disease, celiac disease, and many more conditions. Our personalized recommendations help you make informed choices based on your specific health needs.",
    
    accuracy: "Our OCR technology achieves 98% accuracy in ingredient recognition. We use machine learning algorithms trained on millions of product labels to ensure reliable results, and we're constantly improving.",
    
    cost: "VitaScan offers both free and premium features. Basic scanning and health ratings are free, while advanced analysis, detailed health insights, and premium recommendations are available with our subscription plans.",
    
    medicalAdvice: "VitaScan is an educational tool and should never replace professional medical advice. Always consult with healthcare providers for medical decisions, treatment plans, and health-related concerns.",
    
    features: "VitaScan offers OCR scanning, VitaScore health ratings, personalized health recommendations, dangerous ingredient alerts, dietary preference filters, child safety warnings, and natural alternative suggestions.",
    
    diabetes: "VitaScan is excellent for diabetes management! We identify high sugar content, artificial sweeteners, hidden carbohydrates, and other ingredients that may affect blood sugar levels. Get personalized warnings and recommendations.",
    
    allergies: "Yes! VitaScan can detect common allergens like nuts, dairy, gluten, soy, and many others. We provide immediate alerts and help you find safe alternatives for your dietary restrictions.",
    
    default: "I'm here to help with questions about VitaScan's features, health scanning, privacy, and how our AI can assist your health journey. Is there something specific you'd like to know about?"
  }
};

// Global state
let currentTheme = 'light';
let currentPage = 'home';

// Initialize application
document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
});

function initializeApp() {
    // Load saved preferences
    loadUserPreferences();
    
    // Initialize components
    populateFeatures();
    populateFAQs();
    
    // Setup event listeners
    setupEventListeners();
    
    // Apply theme
    applyTheme(currentTheme);
    
    // Show initial page
    showPage(currentPage);
    
    console.log('VitaScan initialized successfully');
}

function loadUserPreferences() {
    // Load theme preference
    const savedTheme = localStorage.getItem('vitascan-theme');
    if (savedTheme && (savedTheme === 'light' || savedTheme === 'dark')) {
        currentTheme = savedTheme;
    }
    
    // Load last visited page
    const savedPage = localStorage.getItem('vitascan-current-page');
    if (savedPage) {
        currentPage = savedPage;
    }
}

function setupEventListeners() {
    // Theme toggle
    const themeToggle = document.getElementById('themeToggle');
    if (themeToggle) {
        themeToggle.addEventListener('click', function(e) {
            e.preventDefault();
            toggleTheme();
        });
    }
    
    // AI Chat buttons
    const aiChatBtns = document.querySelectorAll('#aiChatBtn, #heroAiBot, #floatingChatBtn');
    aiChatBtns.forEach(btn => {
        if (btn) {
            btn.addEventListener('click', function(e) {
                e.preventDefault();
                openAIChat();
            });
        }
    });
    
    // Chat functionality
    const sendChatBtn = document.getElementById('sendChatBtn');
    const chatInput = document.getElementById('chatInput');
    
    if (sendChatBtn) {
        sendChatBtn.addEventListener('click', sendChatMessage);
    }
    
    if (chatInput) {
        chatInput.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                e.preventDefault();
                sendChatMessage();
            }
        });
    }
    
    // Contact form
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', handleContactSubmit);
    }
    
    // Newsletter signups
    const newsletterForms = document.querySelectorAll('form');
    newsletterForms.forEach(form => {
        if (form.querySelector('input[type="email"]') && form.querySelector('button')) {
            form.addEventListener('submit', handleNewsletterSubmit);
        }
    });
}

// Page Navigation System
function showPage(pageId) {
    // Hide all pages
    document.querySelectorAll('.page').forEach(page => {
        page.classList.remove('active');
    });
    
    // Show selected page
    const targetPage = document.getElementById(`${pageId}-page`);
    if (targetPage) {
        targetPage.classList.add('active');
        currentPage = pageId;
        localStorage.setItem('vitascan-current-page', pageId);
        
        // Update navigation
        updateNavigation(pageId);
        
        // Scroll to top
        window.scrollTo(0, 0);
        
        // Close mobile menu if open
        const navbarCollapse = document.querySelector('.navbar-collapse');
        if (navbarCollapse && navbarCollapse.classList.contains('show')) {
            const bsCollapse = new bootstrap.Collapse(navbarCollapse, {
                toggle: false
            });
            bsCollapse.hide();
        }
    }
}

function updateNavigation(activePageId) {
    // Remove active class from all nav links
    document.querySelectorAll('.nav-link').forEach(link => {
        link.classList.remove('active');
    });
    
    // Add active class to current page nav link
    document.querySelectorAll('.nav-link').forEach(link => {
        const onclick = link.getAttribute('onclick');
        if (onclick && onclick.includes(`'${activePageId}'`)) {
            link.classList.add('active');
        }
    });
}

// Make showPage available globally
window.showPage = showPage;

function populateFeatures() {
    const featuresGrid = document.getElementById('featuresGrid');
    if (!featuresGrid) return;
    
    featuresGrid.innerHTML = '';
    
    appData.features.forEach((feature, index) => {
        const featureCard = document.createElement('div');
        featureCard.className = 'col-lg-3 col-md-6 mb-4';
        featureCard.innerHTML = `
            <div class="card feature-card h-100 border-0 shadow-sm">
                <div class="card-body text-center p-4">
                    <div class="feature-icon">${feature.icon}</div>
                    <h5 class="card-title fw-bold mb-3">${feature.title}</h5>
                    <p class="card-text text-muted">${feature.description}</p>
                </div>
            </div>
        `;
        
        // Add animation delay
        featureCard.style.animationDelay = `${index * 0.1}s`;
        
        featuresGrid.appendChild(featureCard);
    });
}

function populateFAQs() {
    const faqAccordion = document.getElementById('faqAccordion');
    if (!faqAccordion) return;
    
    faqAccordion.innerHTML = '';
    
    appData.faqs.forEach((faq, index) => {
        const faqItem = document.createElement('div');
        faqItem.className = 'accordion-item';
        faqItem.innerHTML = `
            <h2 class="accordion-header" id="heading${index}">
                <button class="accordion-button ${index === 0 ? '' : 'collapsed'}" type="button" 
                        data-bs-toggle="collapse" data-bs-target="#collapse${index}" 
                        aria-expanded="${index === 0 ? 'true' : 'false'}" aria-controls="collapse${index}">
                    ${faq.question}
                </button>
            </h2>
            <div id="collapse${index}" class="accordion-collapse collapse ${index === 0 ? 'show' : ''}" 
                 aria-labelledby="heading${index}" data-bs-parent="#faqAccordion">
                <div class="accordion-body">
                    ${faq.answer}
                </div>
            </div>
        `;
        faqAccordion.appendChild(faqItem);
    });
}

// Theme System
function toggleTheme() {
    currentTheme = currentTheme === 'light' ? 'dark' : 'light';
    localStorage.setItem('vitascan-theme', currentTheme);
    applyTheme(currentTheme);
    
    // Show confirmation toast
    showToast(`Switched to ${currentTheme} mode`, 'success');
}

function applyTheme(theme) {
    // Update data-bs-theme attribute
    document.documentElement.setAttribute('data-bs-theme', theme);
    
    // Update theme icon
    const themeIcon = document.getElementById('themeIcon');
    if (themeIcon) {
        if (theme === 'dark') {
            themeIcon.className = 'bi bi-moon-fill';
        } else {
            themeIcon.className = 'bi bi-sun-fill';
        }
    }
    
    // Update theme toggle title
    const themeToggle = document.getElementById('themeToggle');
    if (themeToggle) {
        themeToggle.title = `Switch to ${theme === 'light' ? 'dark' : 'light'} mode`;
    }
}

// Chat System
function openAIChat() {
    const modal = new bootstrap.Modal(document.getElementById('aiChatModal'));
    modal.show();
    
    // Focus on input when modal opens
    document.getElementById('aiChatModal').addEventListener('shown.bs.modal', function() {
        document.getElementById('chatInput').focus();
    });
}

function sendChatMessage() {
    const chatInput = document.getElementById('chatInput');
    const message = chatInput.value.trim();
    
    if (!message) return;
    
    // Add user message
    addChatMessage(message, 'user');
    chatInput.value = '';
    
    // Show typing indicator
    showTypingIndicator();
    
    // Generate and show AI response
    setTimeout(() => {
        hideTypingIndicator();
        const response = generateAIResponse(message);
        addChatMessage(response, 'bot');
    }, 1500);
}

function addChatMessage(message, sender) {
    const chatMessages = document.getElementById('chatMessages');
    const messageDiv = document.createElement('div');
    messageDiv.className = `message ${sender}-message`;
    
    const isUser = sender === 'user';
    messageDiv.innerHTML = `
        <div class="d-flex align-items-start mb-3 ${isUser ? 'flex-row-reverse' : ''}">
            <div class="avatar ${isUser ? 'ms-3' : 'me-3'}">
                <i class="bi bi-${isUser ? 'person-fill' : 'robot'}"></i>
            </div>
            <div class="message-content">
                <p class="mb-0">${message}</p>
            </div>
        </div>
    `;
    
    chatMessages.appendChild(messageDiv);
    chatMessages.scrollTop = chatMessages.scrollHeight;
}

function showTypingIndicator() {
    const chatMessages = document.getElementById('chatMessages');
    const typingDiv = document.createElement('div');
    typingDiv.id = 'typingIndicator';
    typingDiv.className = 'message bot-message';
    typingDiv.innerHTML = `
        <div class="d-flex align-items-start mb-3">
            <div class="avatar me-3">
                <i class="bi bi-robot"></i>
            </div>
            <div class="message-content">
                <div class="typing-indicators">
                    <span class="typing-indicator"></span>
                    <span class="typing-indicator"></span>
                    <span class="typing-indicator"></span>
                </div>
            </div>
        </div>
    `;
    
    chatMessages.appendChild(typingDiv);
    chatMessages.scrollTop = chatMessages.scrollHeight;
}

function hideTypingIndicator() {
    const typingIndicator = document.getElementById('typingIndicator');
    if (typingIndicator) {
        typingIndicator.remove();
    }
}

function generateAIResponse(message) {
    const lowerMessage = message.toLowerCase();
    const responses = appData.chatbotResponses;
    
    // Greeting responses
    if (lowerMessage.match(/\b(hello|hi|hey|greetings|good morning|good afternoon|good evening)\b/)) {
        return responses.greeting[Math.floor(Math.random() * responses.greeting.length)];
    }
    
    // How it works
    if (lowerMessage.match(/\b(how|work|works|scan|scanning|process)\b/)) {
        return responses.howItWorks;
    }
    
    // Safety and privacy
    if (lowerMessage.match(/\b(safe|safety|secure|security|privacy|private|data|store|storing)\b/)) {
        return responses.safety;
    }
    
    // Health conditions
    if (lowerMessage.match(/\b(health|condition|conditions|disease|diabetes|heart|allergy|allergies)\b/)) {
        return responses.healthConditions;
    }
    
    // Accuracy
    if (lowerMessage.match(/\b(accurate|accuracy|reliable|trust|correct)\b/)) {
        return responses.accuracy;
    }
    
    // Cost and pricing
    if (lowerMessage.match(/\b(cost|price|pricing|free|paid|subscription|premium)\b/)) {
        return responses.cost;
    }
    
    // Medical advice
    if (lowerMessage.match(/\b(medical|advice|doctor|replace|substitute)\b/)) {
        return responses.medicalAdvice;
    }
    
    // Features
    if (lowerMessage.match(/\b(feature|features|what can|capabilities|functions)\b/)) {
        return responses.features;
    }
    
    // Diabetes specific
    if (lowerMessage.match(/\b(diabetes|diabetic|blood sugar|insulin|glucose)\b/)) {
        return responses.diabetes;
    }
    
    // Allergies specific
    if (lowerMessage.match(/\b(allergy|allergies|allergen|allergic|nuts|dairy|gluten)\b/)) {
        return responses.allergies;
    }
    
    // Default response
    return responses.default;
}

// Form Handling
function handleContactSubmit(event) {
    event.preventDefault();
    
    const form = event.target;
    const submitBtn = form.querySelector('button[type="submit"]');
    const originalText = submitBtn.innerHTML;
    
    // Show loading state
    submitBtn.disabled = true;
    submitBtn.innerHTML = '<i class="bi bi-hourglass-split me-2"></i>Sending...';
    submitBtn.classList.add('loading');
    
    // Simulate form submission
    setTimeout(() => {
        // Reset button
        submitBtn.disabled = false;
        submitBtn.innerHTML = originalText;
        submitBtn.classList.remove('loading');
        
        // Reset form
        form.reset();
        
        // Show success message
        showToast('Thank you for your message! We\'ll get back to you within 24 hours.', 'success');
        
        // Close modal if this is a modal form
        const modal = form.closest('.modal');
        if (modal) {
            const bsModal = bootstrap.Modal.getInstance(modal);
            if (bsModal) {
                bsModal.hide();
            }
        }
    }, 2000);
}

function handleNewsletterSubmit(event) {
    event.preventDefault();
    
    const form = event.target;
    const emailInput = form.querySelector('input[type="email"]');
    const submitBtn = form.querySelector('button');
    
    if (!emailInput || !submitBtn) return;
    
    const email = emailInput.value.trim();
    if (!email) {
        showToast('Please enter a valid email address.', 'warning');
        return;
    }
    
    const originalText = submitBtn.innerHTML;
    
    // Show loading state
    submitBtn.disabled = true;
    submitBtn.innerHTML = 'Subscribing...';
    
    // Simulate subscription
    setTimeout(() => {
        // Reset button
        submitBtn.disabled = false;
        submitBtn.innerHTML = originalText;
        
        // Reset form
        form.reset();
        
        // Show success message
        showToast('Successfully subscribed! You\'ll receive health tips and updates.', 'success');
    }, 1500);
}

// Toast Notification System
function showToast(message, type = 'info') {
    // Create toast element
    const toast = document.createElement('div');
    toast.className = `toast align-items-center text-white bg-${type} border-0`;
    toast.setAttribute('role', 'alert');
    toast.innerHTML = `
        <div class="d-flex">
            <div class="toast-body">
                <i class="bi bi-${getToastIcon(type)} me-2"></i>
                ${message}
            </div>
            <button type="button" class="btn-close btn-close-white me-2 m-auto" data-bs-dismiss="toast"></button>
        </div>
    `;
    
    // Add to page
    let toastContainer = document.querySelector('.toast-container');
    if (!toastContainer) {
        toastContainer = document.createElement('div');
        toastContainer.className = 'toast-container position-fixed top-0 end-0 p-3';
        toastContainer.style.zIndex = '9999';
        document.body.appendChild(toastContainer);
    }
    
    toastContainer.appendChild(toast);
    
    // Show toast
    const bsToast = new bootstrap.Toast(toast, {
        autohide: true,
        delay: type === 'error' ? 8000 : 5000
    });
    bsToast.show();
    
    // Remove after hiding
    toast.addEventListener('hidden.bs.toast', () => {
        toast.remove();
        if (toastContainer.children.length === 0) {
            toastContainer.remove();
        }
    });
}

function getToastIcon(type) {
    switch (type) {
        case 'success': return 'check-circle-fill';
        case 'error': return 'exclamation-triangle-fill';
        case 'warning': return 'exclamation-triangle-fill';
        case 'info': return 'info-circle-fill';
        default: return 'info-circle-fill';
    }
}

// Utility Functions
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

function throttle(func, limit) {
    let inThrottle;
    return function() {
        const args = arguments;
        const context = this;
        if (!inThrottle) {
            func.apply(context, args);
            inThrottle = true;
            setTimeout(() => inThrottle = false, limit);
        }
    }
}

// Analytics and tracking (placeholder)
function trackEvent(eventName, properties = {}) {
    console.log(`Event: ${eventName}`, properties);
    // Here you would typically send to your analytics service
}

// Error handling
window.addEventListener('error', function(event) {
    console.error('Application error:', event.error);
    showToast('An unexpected error occurred. Please refresh the page.', 'error');
});

// Performance monitoring
window.addEventListener('load', function() {
    const loadTime = performance.now();
    console.log(`Page loaded in ${Math.round(loadTime)}ms`);
    trackEvent('page_load', { loadTime: Math.round(loadTime) });
});

// Keyboard shortcuts
document.addEventListener('keydown', function(event) {
    // Toggle theme with Ctrl/Cmd + Shift + T
    if ((event.ctrlKey || event.metaKey) && event.shiftKey && event.key === 'T') {
        event.preventDefault();
        toggleTheme();
    }
    
    // Open chat with Ctrl/Cmd + Shift + C
    if ((event.ctrlKey || event.metaKey) && event.shiftKey && event.key === 'C') {
        event.preventDefault();
        openAIChat();
    }
    
    // Navigate pages with Ctrl/Cmd + numbers
    if ((event.ctrlKey || event.metaKey) && event.key >= '1' && event.key <= '6') {
        event.preventDefault();
        const pages = ['home', 'how-it-works', 'features', 'faqs', 'news', 'contact'];
        const pageIndex = parseInt(event.key) - 1;
        if (pages[pageIndex]) {
            showPage(pages[pageIndex]);
        }
    }
});

// Intersection Observer for animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
            entry.target.style.animation = 'fadeInUp 0.6s ease-out forwards';
        }
    });
}, observerOptions);

// Observe elements when they're added to the DOM
function observeElements() {
    document.querySelectorAll('.card, .feature-card').forEach(element => {
        element.style.opacity = '0';
        element.style.transform = 'translateY(20px)';
        observer.observe(element);
    });
}

// Initialize observers after content is loaded
setTimeout(observeElements, 500);

// Service Worker registration (for PWA capabilities)
if ('serviceWorker' in navigator) {
    window.addEventListener('load', function() {
        // Uncomment when you have a service worker file
        // navigator.serviceWorker.register('/sw.js')
        //     .then(function(registration) {
        //         console.log('SW registered: ', registration);
        //     })
        //     .catch(function(registrationError) {
        //         console.log('SW registration failed: ', registrationError);
        //     });
    });
}

// Export functions for testing
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        showPage,
        toggleTheme,
        generateAIResponse,
        showToast,
        appData
    };
}

console.log('VitaScan app.js loaded successfully');// Enhanced VitaScan Application with Professional Features
document.addEventListener('DOMContentLoaded', function() {
    // Initialize all functionality
    initSmoothScrolling();
    initMobileMenu();
    initFileUpload();
    initFormToggling();
    initFormValidation();
    initAIBotModal();
    initContactForm();
    initNavigationHighlight();
    initScrollToTop();
    initAnimationsOnScroll();
    initHeroAnimations();
    initParallaxEffects();
    initIntersectionObserver();
    
    console.log('Enhanced VitaScan app initialized successfully');
});

// Enhanced smooth scrolling with offset calculation
function initSmoothScrolling() {
    const navLinks = document.querySelectorAll('a[href^="#"]');
    
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetSection = document.querySelector(targetId);
            
            if (targetSection) {
                const navbarHeight = document.querySelector('.navbar').offsetHeight;
                const offsetTop = targetSection.offsetTop - navbarHeight - 20;
                
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
                
                // Close mobile menu if open
                const navbarCollapse = document.querySelector('.navbar-collapse');
                if (navbarCollapse && navbarCollapse.classList.contains('show')) {
                    const navbarToggler = document.querySelector('.navbar-toggler');
                    if (navbarToggler) {
                        navbarToggler.click();
                    }
                }
                
                // Update active nav link
                updateActiveNavLink(targetId);
            }
        });
    });
}

// Enhanced mobile menu with better UX
function initMobileMenu() {
    const navbarToggler = document.querySelector('.navbar-toggler');
    const navbarCollapse = document.querySelector('.navbar-collapse');
    
    if (!navbarToggler || !navbarCollapse) return;
    
    // Close menu when clicking outside
    document.addEventListener('click', function(e) {
        if (!navbarToggler.contains(e.target) && !navbarCollapse.contains(e.target)) {
            if (navbarCollapse.classList.contains('show')) {
                navbarToggler.click();
            }
        }
    });
    
    // Close menu when clicking nav links
    const navLinks = navbarCollapse.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            if (navbarCollapse.classList.contains('show')) {
                setTimeout(() => {
                    navbarToggler.click();
                }, 100);
            }
        });
    });
    
    // Add animation to mobile menu
    navbarToggler.addEventListener('click', function() {
        setTimeout(() => {
            if (navbarCollapse.classList.contains('show')) {
                navbarCollapse.style.animation = 'fadeInDown 0.3s ease-out';
            }
        }, 10);
    });
}

// Enhanced file upload with preview and validation
function initFileUpload() {
    const uploadArea = document.querySelector('.upload-area');
    const fileInput = document.getElementById('productImage');
    
    if (!uploadArea || !fileInput) return;
    
    // Click to open file dialog
    uploadArea.addEventListener('click', function(e) {
        e.preventDefault();
        e.stopPropagation();
        fileInput.click();
    });
    
    // Prevent default drag behaviors
    ['dragenter', 'dragover', 'dragleave', 'drop'].forEach(eventName => {
        uploadArea.addEventListener(eventName, preventDefaults, false);
        document.body.addEventListener(eventName, preventDefaults, false);
    });
    
    // Highlight drop area when item is dragged over it
    ['dragenter', 'dragover'].forEach(eventName => {
        uploadArea.addEventListener(eventName, highlight, false);
    });
    
    ['dragleave', 'drop'].forEach(eventName => {
        uploadArea.addEventListener(eventName, unhighlight, false);
    });
    
    // Handle dropped files
    uploadArea.addEventListener('drop', handleDrop, false);
    
    // File input change handler
    fileInput.addEventListener('change', function(e) {
        if (e.target.files.length > 0) {
            updateFileDisplay(e.target.files[0]);
        }
    });
    
    function preventDefaults(e) {
        e.preventDefault();
        e.stopPropagation();
    }
    
    function highlight(e) {
        uploadArea.classList.add('dragover');
        uploadArea.style.transform = 'scale(1.02)';
    }
    
    function unhighlight(e) {
        uploadArea.classList.remove('dragover');
        uploadArea.style.transform = 'scale(1)';
    }
    
    function handleDrop(e) {
        const dt = e.dataTransfer;
        const files = dt.files;
        
        if (files.length > 0) {
            const file = files[0];
            
            // Validate file type
            if (file.type.startsWith('image/')) {
                // Validate file size (max 10MB)
                if (file.size > 10 * 1024 * 1024) {
                    showAlert('warning', 'File size too large. Please upload an image smaller than 10MB.');
                    return;
                }
                
                fileInput.files = files;
                updateFileDisplay(file);
                
                // Create preview
                createImagePreview(file);
            } else {
                showAlert('warning', 'Please upload an image file (PNG, JPG, JPEG)');
            }
        }
    }
    
    function updateFileDisplay(file) {
        const uploadContent = uploadArea.querySelector('.upload-content');
        
        if (file) {
            uploadContent.innerHTML = `
                <i class="fas fa-check-circle display-4 text-success mb-3"></i>
                <p class="mb-2"><strong>${file.name}</strong></p>
                <small class="text-muted">${formatFileSize(file.size)} - Click to change</small>
            `;
            uploadArea.classList.add('border-success');
            uploadArea.classList.remove('border-danger');
            
            // Add success animation
            uploadArea.style.animation = 'pulse 0.5s ease-out';
            setTimeout(() => {
                uploadArea.style.animation = '';
            }, 500);
        }
    }
    
    function createImagePreview(file) {
        const reader = new FileReader();
        reader.onload = function(e) {
            // Remove existing preview
            const existingPreview = document.querySelector('.image-preview');
            if (existingPreview) {
                existingPreview.remove();
            }
            
            // Create new preview
            const preview = document.createElement('div');
            preview.className = 'image-preview mt-3';
            preview.innerHTML = `
                <div class="card">
                    <div class="card-body p-3">
                        <h6 class="card-title">Preview:</h6>
                        <img src="${e.target.result}" alt="Preview" class="img-fluid rounded" style="max-height: 200px;">
                        <button type="button" class="btn btn-sm btn-outline-danger mt-2" onclick="removePreview()">
                            <i class="fas fa-times me-1"></i>Remove
                        </button>
                    </div>
                </div>
            `;
            
            uploadArea.parentNode.insertBefore(preview, uploadArea.nextSibling);
        };
        reader.readAsDataURL(file);
    }
    
    // Make removePreview globally accessible
    window.removePreview = function() {
        const preview = document.querySelector('.image-preview');
        if (preview) {
            preview.remove();
        }
        fileInput.value = '';
        resetUploadArea();
    };
    
    function resetUploadArea() {
        const uploadContent = uploadArea.querySelector('.upload-content');
        uploadContent.innerHTML = `
            <i class="fas fa-cloud-upload-alt display-4 text-muted mb-3"></i>
            <p class="mb-2">Click to upload or drag and drop</p>
            <small class="text-muted">PNG, JPG, JPEG files are allowed</small>
        `;
        uploadArea.classList.remove('border-success', 'border-danger');
    }
    
    function formatFileSize(bytes) {
        if (bytes === 0) return '0 Bytes';
        const k = 1024;
        const sizes = ['Bytes', 'KB', 'MB', 'GB'];
        const i = Math.floor(Math.log(bytes) / Math.log(k));
        return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
    }
}

// Enhanced form toggling with smooth animations
function initFormToggling() {
    const personalizedRadios = document.querySelectorAll('input[name="personalizedCheck"]');
    const healthConditionsDiv = document.getElementById('healthConditions');
    
    if (!personalizedRadios.length || !healthConditionsDiv) return;
    
    personalizedRadios.forEach(radio => {
        radio.addEventListener('change', function() {
            if (this.value === 'yes' && this.checked) {
                healthConditionsDiv.classList.remove('d-none');
                healthConditionsDiv.style.opacity = '0';
                healthConditionsDiv.style.transform = 'translateY(-20px)';
                healthConditionsDiv.style.display = 'block';
                
                // Smooth animation
                setTimeout(() => {
                    healthConditionsDiv.style.transition = 'all 0.3s ease-out';
                    healthConditionsDiv.style.opacity = '1';
                    healthConditionsDiv.style.transform = 'translateY(0)';
                }, 10);
                
            } else if (this.value === 'no' && this.checked) {
                healthConditionsDiv.style.transition = 'all 0.3s ease-out';
                healthConditionsDiv.style.opacity = '0';
                healthConditionsDiv.style.transform = 'translateY(-20px)';
                
                setTimeout(() => {
                    healthConditionsDiv.classList.add('d-none');
                    healthConditionsDiv.style.display = 'none';
                    
                    // Clear all health condition checkboxes
                    const checkboxes = healthConditionsDiv.querySelectorAll('input[type="checkbox"]');
                    checkboxes.forEach(cb => cb.checked = false);
                }, 300);
            }
        });
    });
}

// Enhanced form validation with real-time feedback
function initFormValidation() {
    const vitascanForm = document.getElementById('vitascanForm');
    const contactForm = document.getElementById('contactForm');
    
    if (vitascanForm) {
        vitascanForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            if (validateVitascanForm()) {
                submitVitascanForm();
            }
        });
        
        // Real-time validation
        const fileInput = document.getElementById('productImage');
        if (fileInput) {
            fileInput.addEventListener('change', function() {
                validateFileInput();
            });
        }
    }
    
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            if (validateContactForm()) {
                submitContactForm();
            }
        });
        
        // Real-time validation for contact form
        ['contactName', 'contactEmail', 'contactMessage'].forEach(id => {
            const element = document.getElementById(id);
            if (element) {
                element.addEventListener('blur', function() {
                    validateContactField(this);
                });
                
                element.addEventListener('input', debounce(function() {
                    validateContactField(this);
                }, 500));
            }
        });
    }
}

function validateFileInput() {
    const fileInput = document.getElementById('productImage');
    const uploadArea = document.querySelector('.upload-area');
    
    if (fileInput.files.length > 0) {
        const file = fileInput.files[0];
        
        if (!file.type.startsWith('image/')) {
            showValidationError(fileInput, 'Please upload an image file');
            if (uploadArea) {
                uploadArea.classList.add('border-danger');
                uploadArea.classList.remove('border-success');
            }
            return false;
        }
        
        if (file.size > 10 * 1024 * 1024) {
            showValidationError(fileInput, 'File size must be less than 10MB');
            if (uploadArea) {
                uploadArea.classList.add('border-danger');
                uploadArea.classList.remove('border-success');
            }
            return false;
        }
        
        // File is valid
        if (uploadArea) {
            uploadArea.classList.remove('border-danger');
            uploadArea.classList.add('border-success');
        }
        return true;
    }
    
    return false;
}

function validateContactField(field) {
    const fieldId = field.id;
    const value = field.value.trim();
    
    switch (fieldId) {
        case 'contactName':
            if (!value) {
                showValidationError(field, 'Name is required');
                return false;
            } else if (value.length < 2) {
                showValidationError(field, 'Name must be at least 2 characters');
                return false;
            } else {
                showValidationSuccess(field);
                return true;
            }
            
        case 'contactEmail':
            if (!value) {
                showValidationError(field, 'Email is required');
                return false;
            } else if (!isValidEmail(value)) {
                showValidationError(field, 'Please enter a valid email');
                return false;
            } else {
                showValidationSuccess(field);
                return true;
            }
            
        case 'contactMessage':
            if (!value) {
                showValidationError(field, 'Message is required');
                return false;
            } else if (value.length < 10) {
                showValidationError(field, 'Message must be at least 10 characters');
                return false;
            } else {
                showValidationSuccess(field);
                return true;
            }
            
        default:
            return true;
    }
}

function validateVitascanForm() {
    const form = document.getElementById('vitascanForm');
    const fileInput = document.getElementById('productImage');
    const personalizedRadios = document.querySelectorAll('input[name="personalizedCheck"]');
    
    let isValid = true;
    
    // Clear previous validation
    clearValidationMessages();
    
    // Validate file upload
    if (!validateFileInput()) {
        isValid = false;
    }
    
    // Validate personalized check selection
    const isPersonalizedSelected = Array.from(personalizedRadios).some(radio => radio.checked);
    if (!isPersonalizedSelected) {
        showValidationError(personalizedRadios[0], 'Please select whether you want personalized health check');
        isValid = false;
    }
    
    // Validate health conditions if personalized check is yes
    const personalizedYes = document.getElementById('personalizedYes');
    if (personalizedYes && personalizedYes.checked) {
        const healthCheckboxes = document.querySelectorAll('input[name="conditions"]:checked');
        if (healthCheckboxes.length === 0) {
            showValidationError(personalizedYes, 'Please select at least one health condition for personalized analysis');
            isValid = false;
        }
    }
    
    if (isValid) {
        form.classList.add('was-validated');
    }
    
    return isValid;
}

function validateContactForm() {
    const name = document.getElementById('contactName');
    const email = document.getElementById('contactEmail');
    const message = document.getElementById('contactMessage');
    
    let isValid = true;
    
    // Clear previous validation
    clearValidationMessages();
    
    // Validate all fields
    if (!validateContactField(name)) isValid = false;
    if (!validateContactField(email)) isValid = false;
    if (!validateContactField(message)) isValid = false;
    
    return isValid;
}

function showValidationError(element, message) {
    element.classList.add('is-invalid');
    element.classList.remove('is-valid');
    
    // Remove existing feedback
    const existingFeedback = element.parentNode.querySelector('.invalid-feedback, .valid-feedback');
    if (existingFeedback) {
        existingFeedback.remove();
    }
    
    // Add new feedback
    const feedback = document.createElement('div');
    feedback.className = 'invalid-feedback';
    feedback.innerHTML = `<i class="fas fa-exclamation-circle me-1"></i>${message}`;
    element.parentNode.appendChild(feedback);
    
    // Add shake animation
    element.style.animation = 'shake 0.5s ease-out';
    setTimeout(() => {
        element.style.animation = '';
    }, 500);
}

function showValidationSuccess(element) {
    element.classList.add('is-valid');
    element.classList.remove('is-invalid');
    
    // Remove existing feedback
    const existingFeedback = element.parentNode.querySelector('.invalid-feedback, .valid-feedback');
    if (existingFeedback) {
        existingFeedback.remove();
    }
    
    // Add success feedback
    const feedback = document.createElement('div');
    feedback.className = 'valid-feedback';
    feedback.innerHTML = '<i class="fas fa-check-circle me-1"></i>Looks good!';
    element.parentNode.appendChild(feedback);
}

function clearValidationMessages() {
    const invalidElements = document.querySelectorAll('.is-invalid, .is-valid');
    const feedbackElements = document.querySelectorAll('.invalid-feedback, .valid-feedback');
    
    invalidElements.forEach(el => {
        el.classList.remove('is-invalid', 'is-valid');
    });
    feedbackElements.forEach(el => el.remove());
    
    // Clear upload area validation
    const uploadArea = document.querySelector('.upload-area');
    if (uploadArea) {
        uploadArea.classList.remove('border-danger', 'border-success');
    }
}

function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

// Enhanced form submission with progress tracking
function submitVitascanForm() {
    const submitBtn = document.querySelector('#vitascanForm button[type="submit"]');
    const originalText = submitBtn.innerHTML;
    
    // Show loading state with progress
    submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin me-2"></i>Analyzing Product...';
    submitBtn.classList.add('loading');
    submitBtn.disabled = true;
    
    // Create progress bar
    const progressBar = createProgressBar();
    
    // Get form data
    const formData = getFormData(document.getElementById('vitascanForm'));
    console.log('Form submitted with data:', formData);
    
    // Simulate progressive analysis
    let progress = 0;
    const progressInterval = setInterval(() => {
        progress += Math.random() * 30;
        if (progress > 90) progress = 90;
        updateProgress(progressBar, progress);
        
        if (progress >= 90) {
            clearInterval(progressInterval);
            // Complete the process
            setTimeout(() => {
                updateProgress(progressBar, 100);
                
                setTimeout(() => {
                    // Reset button
                    submitBtn.innerHTML = originalText;
                    submitBtn.classList.remove('loading');
                    submitBtn.disabled = false;
                    
                    // Remove progress bar
                    progressBar.remove();
                    
                    // Show detailed success message
                    showEnhancedAlert('success', {
                        title: 'Analysis Complete!',
                        message: 'Your product has been successfully analyzed. The ingredients are safe for your selected health conditions.',
                        details: [
                            '✅ No harmful ingredients detected',
                            '✅ Compatible with your dietary preferences',
                            '✅ Child-safe ingredients verified',
                            '📧 Detailed report sent to your email'
                        ]
                    });
                    
                    // Scroll to top to show the alert
                    window.scrollTo({
                        top: 0,
                        behavior: 'smooth'
                    });
                }, 500);
            }, 1000);
        }
    }, 200);
}

function submitContactForm() {
    const submitBtn = document.querySelector('#contactForm button[type="submit"]');
    const originalText = submitBtn.innerHTML;
    
    // Show loading state
    submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin me-2"></i>Sending Message...';
    submitBtn.classList.add('loading');
    submitBtn.disabled = true;
    
    // Get form data
    const formData = getFormData(document.getElementById('contactForm'));
    console.log('Contact form submitted with data:', formData);
    
    // Simulate form submission
    setTimeout(() => {
        // Reset button
        submitBtn.innerHTML = originalText;
        submitBtn.classList.remove('loading');
        submitBtn.disabled = false;
        
        // Show success message
        showEnhancedAlert('success', {
            title: 'Message Sent!',
            message: 'Thank you for contacting us. Our team will get back to you within 24 hours.',
            details: ['📧 Confirmation email sent', '⏰ Expected response time: 24 hours']
        });
        
        // Reset form
        document.getElementById('contactForm').reset();
        clearValidationMessages();
        
    }, 2000);
}

// Enhanced AI Bot modal with conversation history - FIXED VALIDATION ISSUE
function initAIBotModal() {
    const aiModalButton = document.querySelector('[data-bs-target="#aiChatModal"]');
    const aiModal = document.getElementById('aiChatModal');
    const aiQuestionInput = document.getElementById('aiQuestion');
    const askButton = aiModal ? aiModal.querySelector('.modal-footer .btn-primary') : null;
    
    if (!aiModal || !aiQuestionInput || !askButton) {
        console.warn('AI Modal elements not found');
        return;
    }
    
    let conversationHistory = [];
    
    // Ensure modal can be opened
    if (aiModalButton) {
        aiModalButton.addEventListener('click', function(e) {
            e.preventDefault();
            const modal = new bootstrap.Modal(aiModal);
            modal.show();
        });
    }
    
    // Clear input when modal opens
    aiModal.addEventListener('show.bs.modal', function() {
        if (conversationHistory.length === 0) {
            aiQuestionInput.value = '';
            showWelcomeMessage();
        }
    });
    
    // Handle ask button click - FIXED VALIDATION
    askButton.addEventListener('click', function() {
        // Get the question and trim whitespace
        const question = aiQuestionInput.value.trim();
        
        // More lenient validation - accept any non-empty string after trimming
        if (!question || question.length === 0) {
            showAlert('warning', 'Please enter a question first.');
            aiQuestionInput.focus();
            return;
        }
        
        // Add user message to conversation
        addUserMessage(question);
        
        // Clear input
        aiQuestionInput.value = '';
        
        // Show loading state
        const originalText = askButton.innerHTML;
        askButton.innerHTML = '<i class="fas fa-spinner fa-spin me-1"></i> AI is thinking...';
        askButton.disabled = true;
        
        // Simulate AI response with typing indicator
        showTypingIndicator();
        
        setTimeout(() => {
            // Reset button
            askButton.innerHTML = originalText;
            askButton.disabled = false;
            
            // Remove typing indicator
            removeTypingIndicator();
            
            // Show AI response
            const response = generateAIResponse(question);
            addAIMessage(response);
            
            // Add to conversation history
            conversationHistory.push({ type: 'user', message: question });
            conversationHistory.push({ type: 'ai', message: response });
            
            // Focus back on input for next question
            aiQuestionInput.focus();
            
        }, 2000);
    });
    
    // Handle Enter key in textarea - IMPROVED
    aiQuestionInput.addEventListener('keypress', function(e) {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            // Only trigger if there's actual content
            if (this.value.trim().length > 0) {
                askButton.click();
            }
        }
    });
    
    // Add placeholder suggestions
    aiQuestionInput.addEventListener('focus', function() {
        if (!this.value) {
            this.placeholder = 'Try: "How does VitaScan help with diabetes?" or "Is the app safe?"';
        }
    });
    
    aiQuestionInput.addEventListener('blur', function() {
        this.placeholder = 'How can VitaScan help me with my health conditions?';
    });
    
    function showWelcomeMessage() {
        const modalBody = aiModal.querySelector('.modal-body');
        const welcomeMsg = document.createElement('div');
        welcomeMsg.className = 'ai-welcome mb-3';
        welcomeMsg.innerHTML = `
            <div class="alert alert-info border-0">
                <div class="d-flex align-items-start">
                    <i class="fas fa-robot me-2 text-primary mt-1 fs-5"></i>
                    <div>
                        <strong>VitaScan AI Assistant</strong><br>
                        Hi! I'm here to help you with any questions about VitaScan. I can explain how our features work, help with health conditions, or guide you through using the app.
                        <div class="mt-2">
                            <small class="text-muted">Try asking: "How does VitaScan help with diabetes?" or "Is the app safe to use?"</small>
                        </div>
                    </div>
                </div>
            </div>
        `;
        
        const existingWelcome = modalBody.querySelector('.ai-welcome');
        if (!existingWelcome) {
            modalBody.appendChild(welcomeMsg);
        }
    }
    
    function addUserMessage(message) {
        const modalBody = aiModal.querySelector('.modal-body');
        const messageDiv = document.createElement('div');
        messageDiv.className = 'user-message mb-3';
        messageDiv.innerHTML = `
            <div class="d-flex justify-content-end">
                <div class="bg-primary text-white rounded-3 p-3" style="max-width: 80%;">
                    <strong>You:</strong><br>${message}
                </div>
            </div>
        `;
        modalBody.appendChild(messageDiv);
        modalBody.scrollTop = modalBody.scrollHeight;
    }
    
    function addAIMessage(message) {
        const modalBody = aiModal.querySelector('.modal-body');
        const messageDiv = document.createElement('div');
        messageDiv.className = 'ai-message mb-3';
        messageDiv.innerHTML = `
            <div class="d-flex align-items-start">
                <i class="fas fa-robot me-2 text-primary mt-1 fs-5"></i>
                <div class="bg-light rounded-3 p-3" style="max-width: 80%;">
                    <strong>VitaScan AI:</strong><br>${message}
                </div>
            </div>
        `;
        modalBody.appendChild(messageDiv);
        modalBody.scrollTop = modalBody.scrollHeight;
    }
    
    function showTypingIndicator() {
        const modalBody = aiModal.querySelector('.modal-body');
        const typingDiv = document.createElement('div');
        typingDiv.className = 'typing-indicator mb-3';
        typingDiv.innerHTML = `
            <div class="d-flex align-items-start">
                <i class="fas fa-robot me-2 text-primary mt-1 fs-5"></i>
                <div class="bg-light rounded-3 p-3">
                    <div class="typing-animation">
                        <span></span>
                        <span></span>
                        <span></span>
                    </div>
                </div>
            </div>
        `;
        modalBody.appendChild(typingDiv);
        modalBody.scrollTop = modalBody.scrollHeight;
        
        // Add typing animation CSS if not exists
        if (!document.querySelector('#typing-animation-styles')) {
            const style = document.createElement('style');
            style.id = 'typing-animation-styles';
            style.textContent = `
                .typing-animation {
                    display: flex;
                    gap: 4px;
                }
                .typing-animation span {
                    width: 8px;
                    height: 8px;
                    border-radius: 50%;
                    background: #6c757d;
                    animation: typing 1.5s infinite;
                }
                .typing-animation span:nth-child(2) { animation-delay: 0.2s; }
                .typing-animation span:nth-child(3) { animation-delay: 0.4s; }
                @keyframes typing {
                    0%, 60%, 100% { transform: translateY(0); }
                    30% { transform: translateY(-10px); }
                }
            `;
            document.head.appendChild(style);
        }
    }
    
    function removeTypingIndicator() {
        const typingIndicator = aiModal.querySelector('.typing-indicator');
        if (typingIndicator) {
            typingIndicator.remove();
        }
    }
}

function generateAIResponse(question) {
    // Enhanced AI responses with more detail
    const responses = {
        'diabetes': '🩺 VitaScan is particularly helpful for diabetes management! Our AI scans ingredient labels and identifies hidden sugars, carbohydrates, artificial sweeteners, and glycemic index information. We provide instant alerts about high-sugar content and suggest diabetes-friendly alternatives. The app also tracks your daily carb intake and provides personalized recommendations based on Type 1 or Type 2 diabetes management needs.',
        'diabetic': '🩺 VitaScan is particularly helpful for diabetes management! Our AI scans ingredient labels and identifies hidden sugars, carbohydrates, artificial sweeteners, and glycemic index information. We provide instant alerts about high-sugar content and suggest diabetes-friendly alternatives. The app also tracks your daily carb intake and provides personalized recommendations based on Type 1 or Type 2 diabetes management needs.',
        'heart': '❤️ For heart patients, VitaScan provides comprehensive cardiovascular health support. We identify high sodium content, trans fats, saturated fats, cholesterol levels, and other ingredients that may affect heart health. Our database includes over 50,000 heart-harmful ingredients and provides instant warnings. We also suggest heart-healthy alternatives and can connect you with our network of cardiologist-approved products.',
        'safe': '🔒 VitaScan prioritizes your safety and privacy. We use bank-level encryption for all data transmission, and your personal health information is stored locally on your device. Our AI analysis is performed on secure cloud servers with zero data retention policy. We\'re HIPAA-compliant and regularly audited by third-party security firms. Your scan history can be completely deleted at any time.',
        'accuracy': '📊 Our accuracy rates are industry-leading: OCR text recognition achieves 97.5% accuracy, ingredient analysis is based on FDA, WHO, and 15+ international health databases updated daily. Our AI has been trained on over 2 million product labels and validated by medical professionals. However, we always recommend consulting healthcare providers for critical medical decisions.',
        'offline': '📱 VitaScan works in hybrid mode - basic OCR scanning works offline using on-device processing, but for comprehensive AI analysis, real-time ingredient database updates, and personalized health insights, internet connection is required. Your personal preferences and scan history are cached locally for offline access.',
        'work': '🔬 VitaScan uses advanced computer vision and natural language processing. Here\'s how: 1) Camera captures product label, 2) OCR extracts text with 97.5% accuracy, 3) AI identifies ingredients and quantities, 4) Cross-references with medical databases, 5) Analyzes against your health profile, 6) Provides instant safety score and recommendations, 7) Suggests alternatives if needed. The entire process takes 2-3 seconds.',
        'free': '💰 VitaScan offers a comprehensive free tier including: unlimited scanning, basic health alerts, and safety scores. Premium features ($4.99/month) include: detailed nutritional analysis, meal planning, priority support, advanced health insights, family sharing, and integration with fitness trackers. We also offer a free 7-day premium trial.',
        'children': '👶 Child safety is our priority! VitaScan includes an extensive pediatric database covering: choking hazards for different age groups, allergens, age-inappropriate additives, artificial colors/preservatives harmful to children, and ingredients that may cause hyperactivity. We provide age-specific safety ratings from 6 months to 18 years.',
        'vegan': '🌱 VitaScan supports comprehensive dietary filtering including: Vegan, Vegetarian, Pescatarian, Halal, Kosher, Jain, Keto, Paleo, and custom dietary restrictions. Our database includes over 10,000 non-obvious animal-derived ingredients and provides instant alerts with suggested plant-based alternatives.',
        'languages': '🌍 VitaScan currently supports ingredient scanning in 15 languages including English, Hindi, Spanish, French, German, Italian, Portuguese, Arabic, Chinese, Japanese, Korean, and Russian. Our AI can translate ingredient names and provide health analysis in your preferred language.',
        'cost': '💰 VitaScan offers a comprehensive free tier and premium subscription at $4.99/month or $49.99/year (save 17%). Free features include unlimited scanning and basic health alerts. Premium adds detailed nutrition analysis, meal planning, family sharing, and priority support.',
        'support': '🤝 Our support team is available 24/7 through in-app chat, email (support@vitascan.com), and phone (+1-555-VITASCAN). Premium users get priority support with average response time under 2 hours. We also have extensive video tutorials and a community forum.',
        'default': '🤖 I\'m VitaScan\'s AI assistant, here to help you make healthier choices! I can explain our features, help with specific health conditions, guide you through the app, or answer questions about ingredient safety. What would you like to know more about? Try asking about diabetes management, heart health, child safety, or how our scanning technology works!'
    };
    
    // Enhanced keyword matching
    const lowerQuestion = question.toLowerCase();
    for (const [keyword, response] of Object.entries(responses)) {
        if (lowerQuestion.includes(keyword)) {
            return response;
        }
    }
    
    // Context-aware responses
    if (lowerQuestion.includes('how') && lowerQuestion.includes('work')) {
        return responses.work;
    }
    if (lowerQuestion.includes('price') || lowerQuestion.includes('cost') || lowerQuestion.includes('money')) {
        return responses.cost;
    }
    if (lowerQuestion.includes('help') || lowerQuestion.includes('support')) {
        return responses.support;
    }
    if (lowerQuestion.includes('language')) {
        return responses.languages;
    }
    
    return responses.default;
}

// Contact form initialization
function initContactForm() {
    // Already handled in initFormValidation
}

// Enhanced navigation highlighting with smooth transitions
function initNavigationHighlight() {
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.navbar-nav .nav-link[href^="#"]');
    
    if (!sections.length || !navLinks.length) return;
    
    const observerOptions = {
        rootMargin: '-20% 0px -70% 0px',
        threshold: 0
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const current = entry.target.getAttribute('id');
                updateActiveNavLink(`#${current}`);
            }
        });
    }, observerOptions);
    
    sections.forEach(section => {
        observer.observe(section);
    });
}

function updateActiveNavLink(targetId) {
    const navLinks = document.querySelectorAll('.navbar-nav .nav-link[href^="#"]');
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === targetId) {
            link.classList.add('active');
        }
    });
}

// Enhanced scroll to top with progress indicator
function initScrollToTop() {
    // Create scroll to top button with progress
    const scrollTopBtn = document.createElement('button');
    scrollTopBtn.innerHTML = `
        <svg class="progress-ring" width="50" height="50">
            <circle class="progress-ring-circle" stroke="currentColor" stroke-width="2" fill="transparent" r="22" cx="25" cy="25"/>
        </svg>
        <i class="fas fa-arrow-up position-absolute"></i>
    `;
    scrollTopBtn.className = 'btn btn-primary position-fixed scroll-to-top';
    scrollTopBtn.style.cssText = `
        bottom: 20px;
        right: 20px;
        z-index: 1000;
        border-radius: 50%;
        width: 50px;
        height: 50px;
        display: none;
        justify-content: center;
        align-items: center;
        box-shadow: 0 4px 12px rgba(40, 167, 69, 0.3);
        transition: all 0.3s ease;
        border: none;
        overflow: visible;
    `;
    scrollTopBtn.setAttribute('aria-label', 'Scroll to top');
    scrollTopBtn.setAttribute('title', 'Back to top');
    
    document.body.appendChild(scrollTopBtn);
    
    const circle = scrollTopBtn.querySelector('.progress-ring-circle');
    const radius = circle.r.baseVal.value;
    const circumference = radius * 2 * Math.PI;
    
    circle.style.strokeDasharray = `${circumference} ${circumference}`;
    circle.style.strokeDashoffset = circumference;
    
    // Show/hide scroll to top button with progress
    window.addEventListener('scroll', debounce(function() {
        const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
        const scrollHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
        const scrollPercent = scrollTop / scrollHeight;
        
        if (scrollTop > 300) {
            scrollTopBtn.style.display = 'flex';
            
            // Update progress ring
            const offset = circumference - scrollPercent * circumference;
            circle.style.strokeDashoffset = offset;
        } else {
            scrollTopBtn.style.display = 'none';
        }
    }, 10));
    
    // Scroll to top functionality
    scrollTopBtn.addEventListener('click', function() {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
    
    // Hover effects
    scrollTopBtn.addEventListener('mouseenter', function() {
        this.style.transform = 'translateY(-3px) scale(1.05)';
        this.style.boxShadow = '0 6px 20px rgba(40, 167, 69, 0.4)';
    });
    
    scrollTopBtn.addEventListener('mouseleave', function() {
        this.style.transform = 'translateY(0) scale(1)';
        this.style.boxShadow = '0 4px 12px rgba(40, 167, 69, 0.3)';
    });
}

// Enhanced animations with Intersection Observer
function initAnimationsOnScroll() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -100px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-in');
                
                // Special handling for cards
                if (entry.target.classList.contains('card')) {
                    const delay = Array.from(entry.target.parentNode.children).indexOf(entry.target) * 100;
                    setTimeout(() => {
                        entry.target.style.transform = 'translateY(0)';
                        entry.target.style.opacity = '1';
                    }, delay);
                }
            }
        });
    }, observerOptions);
    
    // Observe elements for animation
    const elementsToAnimate = document.querySelectorAll('.card, .user-card, .feature-card, .testimonial-card');
    elementsToAnimate.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });
}

// Hero section animations
function initHeroAnimations() {
    // Animate hero elements on load
    const heroElements = [
        { selector: '.hero-badge', delay: 200 },
        { selector: '.hero-title', delay: 400 },
        { selector: '.hero-subtitle', delay: 600 },
        { selector: '.hero-buttons', delay: 800 },
        { selector: '.hero-stats', delay: 1000 },
        { selector: '.hero-image-container', delay: 500 }
    ];
    
    heroElements.forEach(({ selector, delay }) => {
        const element = document.querySelector(selector);
        if (element) {
            element.style.opacity = '0';
            element.style.transform = 'translateY(30px)';
            
            setTimeout(() => {
                element.style.transition = 'all 0.6s ease';
                element.style.opacity = '1';
                element.style.transform = 'translateY(0)';
            }, delay);
        }
    });
}

// Parallax effects for modern feel
function initParallaxEffects() {
    const parallaxElements = document.querySelectorAll('.hero-background');
    
    if (!parallaxElements.length) return;
    
    window.addEventListener('scroll', debounce(function() {
        const scrolled = window.pageYOffset;
        const rate = scrolled * -0.5;
        
        parallaxElements.forEach(element => {
            element.style.transform = `translateY(${rate}px)`;
        });
    }, 10));
}

// Enhanced intersection observer for better performance
function initIntersectionObserver() {
    // Add CSS for smooth transitions
    if (!document.querySelector('#enhanced-animations')) {
        const style = document.createElement('style');
        style.id = 'enhanced-animations';
        style.textContent = `
            .animate-in {
                opacity: 1 !important;
                transform: translateY(0) !important;
            }
            
            .fade-in {
                animation: fadeInUp 0.6s ease-out forwards;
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
            
            @keyframes shake {
                0%, 100% { transform: translateX(0); }
                25% { transform: translateX(-5px); }
                75% { transform: translateX(5px); }
            }
            
            .progress-ring-circle {
                transition: stroke-dashoffset 0.1s ease;
                transform: rotate(-90deg);
                transform-origin: 50% 50%;
            }
        `;
        document.head.appendChild(style);
    }
}

// Utility functions
function createProgressBar() {
    const progressContainer = document.createElement('div');
    progressContainer.className = 'progress-container mt-3';
    progressContainer.innerHTML = `
        <div class="progress" style="height: 6px;">
            <div class="progress-bar bg-success" role="progressbar" style="width: 0%"></div>
        </div>
        <small class="text-muted mt-1 d-block">Analyzing ingredients...</small>
    `;
    
    const form = document.getElementById('vitascanForm');
    form.appendChild(progressContainer);
    
    return progressContainer;
}

function updateProgress(progressContainer, percent) {
    const progressBar = progressContainer.querySelector('.progress-bar');
    const textElement = progressContainer.querySelector('small');
    
    progressBar.style.width = `${percent}%`;
    
    if (percent < 30) {
        textElement.textContent = 'Scanning image...';
    } else if (percent < 60) {
        textElement.textContent = 'Extracting ingredients...';
    } else if (percent < 90) {
        textElement.textContent = 'Analyzing health impact...';
    } else {
        textElement.textContent = 'Generating report...';
    }
}

function showEnhancedAlert(type, options) {
    // Remove existing alerts
    const existingAlert = document.querySelector('.enhanced-alert');
    if (existingAlert) {
        existingAlert.remove();
    }
    
    const { title, message, details = [] } = options;
    
    // Create enhanced alert
    const alert = document.createElement('div');
    alert.className = `alert alert-${type} enhanced-alert position-fixed`;
    alert.style.cssText = `
        top: 100px;
        right: 20px;
        z-index: 1055;
        min-width: 350px;
        max-width: 500px;
        box-shadow: 0 8px 25px rgba(0, 0, 0, 0.15);
        border: none;
        border-radius: 12px;
        opacity: 0;
        transform: translateX(100%);
        transition: all 0.3s ease;
    `;
    
    const iconMap = {
        'success': 'fas fa-check-circle',
        'danger': 'fas fa-exclamation-circle',
        'warning': 'fas fa-exclamation-triangle',
        'info': 'fas fa-info-circle'
    };
    
    const detailsHtml = details.length > 0 ? 
        `<ul class="mb-0 mt-2 ps-3">${details.map(detail => `<li>${detail}</li>`).join('')}</ul>` : '';
    
    alert.innerHTML = `
        <div class="d-flex align-items-start">
            <i class="${iconMap[type] || iconMap.info} me-3 mt-1 fs-4"></i>
            <div class="flex-grow-1">
                <h6 class="mb-1">${title}</h6>
                <p class="mb-0">${message}</p>
                ${detailsHtml}
            </div>
            <button type="button" class="btn-close ms-2" aria-label="Close"></button>
        </div>
    `;
    
    document.body.appendChild(alert);
    
    // Handle close button
    const closeBtn = alert.querySelector('.btn-close');
    closeBtn.addEventListener('click', function() {
        alert.style.opacity = '0';
        alert.style.transform = 'translateX(100%)';
        setTimeout(() => {
            if (alert.parentNode) {
                alert.remove();
            }
        }, 300);
    });
    
    // Animate in
    setTimeout(() => {
        alert.style.opacity = '1';
        alert.style.transform = 'translateX(0)';
    }, 10);
    
    // Auto remove after 8 seconds for enhanced alerts
    setTimeout(() => {
        if (alert.parentNode) {
            closeBtn.click();
        }
    }, 8000);
}

function showAlert(type, message, duration = 5000) {
    showEnhancedAlert(type, {
        title: type.charAt(0).toUpperCase() + type.slice(1),
        message: message
    });
}

function getFormData(form) {
    const formData = new FormData(form);
    const data = {};
    
    // Handle regular fields
    for (let [key, value] of formData.entries()) {
        if (data[key]) {
            // Handle multiple values (like checkboxes)
            if (Array.isArray(data[key])) {
                data[key].push(value);
            } else {
                data[key] = [data[key], value];
            }
        } else {
            data[key] = value;
        }
    }
    
    // Handle checkboxes specifically
    const checkboxes = form.querySelectorAll('input[type="checkbox"]');
    checkboxes.forEach(checkbox => {
        const name = checkbox.name;
        if (!data[name]) {
            data[name] = [];
        }
        if (checkbox.checked && Array.isArray(data[name])) {
            if (!data[name].includes(checkbox.value)) {
                data[name].push(checkbox.value);
            }
        }
    });
    
    return data;
}

// Enhanced debounce function
function debounce(func, wait, immediate) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            timeout = null;
            if (!immediate) func(...args);
        };
        const callNow = immediate && !timeout;
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
        if (callNow) func(...args);
    };
}

// Error handling
window.addEventListener('error', function(e) {
    console.error('Application Error:', e.error);
    showAlert('danger', 'An unexpected error occurred. Please refresh the page and try again.');
});

window.addEventListener('unhandledrejection', function(e) {
    console.error('Unhandled Promise Rejection:', e.reason);
    showAlert('warning', 'Something went wrong. Please check your connection and try again.');
});

// Performance monitoring
const perfObserver = new PerformanceObserver((list) => {
    list.getEntries().forEach((entry) => {
        if (entry.duration > 100) {
            console.warn(`Slow operation detected: ${entry.name} took ${entry.duration}ms`);
        }
    });
});

if (typeof PerformanceObserver !== 'undefined') {
    perfObserver.observe({ entryTypes: ['measure', 'navigation'] });
}

// Export enhanced functions
window.VitaScanApp = {
    showAlert,
    showEnhancedAlert,
    getFormData,
    debounce,
    updateActiveNavLink,
    createProgressBar,
    updateProgress
};

// Initialize Bootstrap components
document.addEventListener('DOMContentLoaded', function() {
    // Initialize tooltips
    const tooltipTriggerList = [].slice.call(document.querySelectorAll('[data-bs-toggle="tooltip"]'));
    tooltipTriggerList.map(function (tooltipTriggerEl) {
        return new bootstrap.Tooltip(tooltipTriggerEl);
    });
    
    // Initialize popovers
    const popoverTriggerList = [].slice.call(document.querySelectorAll('[data-bs-toggle="popover"]'));
    popoverTriggerList.map(function (popoverTriggerEl) {
        return new bootstrap.Popover(popoverTriggerEl);
    });
});

console.log('✅ Enhanced VitaScan JavaScript loaded successfully with professional features and fixed AI validation');