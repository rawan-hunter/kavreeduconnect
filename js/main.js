/**
 * Kavre Educational Consultancy - Main JavaScript File
 * Handles form submissions, animations, and interactive features
 */

(function() {
    'use strict';

    // DOM Content Loaded
    document.addEventListener('DOMContentLoaded', function() {
        initializeWebsite();
    });

    /**
     * Initialize all website functionality
     */
    function initializeWebsite() {
        initNavbar();
        initAnimations();
        initForms();
        initSmoothScrolling();
        initTooltips();
        initModals();
        initCounters();
        initLazyLoading();
        
        console.log('Kavre Educational Consultancy website initialized successfully');
    }

    /**
     * Initialize Navbar functionality
     */
    function initNavbar() {
        const navbar = document.querySelector('.navbar');
        const navbarToggler = document.querySelector('.navbar-toggler');
        const navbarCollapse = document.querySelector('.navbar-collapse');
        
        // Navbar scroll effect
        window.addEventListener('scroll', function() {
            if (window.scrollY > 50) {
                navbar.classList.add('scrolled');
            } else {
                navbar.classList.remove('scrolled');
            }
        });

        // Close mobile menu when clicking on links
        const navLinks = document.querySelectorAll('.nav-link');
        navLinks.forEach(function(link) {
            link.addEventListener('click', function() {
                if (window.innerWidth < 992) {
                    const bsCollapse = new bootstrap.Collapse(navbarCollapse, {
                        toggle: false
                    });
                    bsCollapse.hide();
                }
            });
        });

        // Update active nav link based on current page
        updateActiveNavLink();
    }

    /**
     * Update active navigation link
     */
    function updateActiveNavLink() {
        const currentPath = window.location.pathname;
        const navLinks = document.querySelectorAll('.nav-link');
        
        navLinks.forEach(function(link) {
            const href = link.getAttribute('href');
            if (currentPath.includes(href) || (currentPath === '/' && href === 'index.html')) {
                link.classList.add('active');
            } else {
                link.classList.remove('active');
            }
        });
    }

    /**
     * Initialize scroll animations
     */
    function initAnimations() {
        // Intersection Observer for scroll animations
        const observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        };

        const observer = new IntersectionObserver(function(entries) {
            entries.forEach(function(entry) {
                if (entry.isIntersecting) {
                    entry.target.classList.add('animated');
                }
            });
        }, observerOptions);

        // Observe elements for animation
        const animatedElements = document.querySelectorAll('.animate-on-scroll');
        animatedElements.forEach(function(element) {
            observer.observe(element);
        });

        // Add animation classes to elements
        addAnimationClasses();
    }

    /**
     * Add animation classes to elements
     */
    function addAnimationClasses() {
        // Service cards
        const serviceCards = document.querySelectorAll('.service-card');
        serviceCards.forEach(function(card, index) {
            card.classList.add('animate-on-scroll');
            card.style.animationDelay = (index * 0.1) + 's';
        });

        // Destination cards
        const destinationCards = document.querySelectorAll('.destination-card, .destination-detail-card');
        destinationCards.forEach(function(card, index) {
            card.classList.add('animate-on-scroll');
            card.style.animationDelay = (index * 0.1) + 's';
        });

        // Feature cards
        const featureCards = document.querySelectorAll('.feature-card');
        featureCards.forEach(function(card, index) {
            card.classList.add('animate-on-scroll');
            card.style.animationDelay = (index * 0.1) + 's';
        });
    }

    /**
     * Initialize form handling
     */
    function initForms() {
        // Application form
        const applicationForm = document.getElementById('applicationForm');
        if (applicationForm) {
            initApplicationForm(applicationForm);
        }

        // Contact form
        const contactForm = document.getElementById('contactForm');
        if (contactForm) {
            initContactForm(contactForm);
        }

        // General form validation
        initFormValidation();
    }

    /**
     * Initialize application form
     */
    function initApplicationForm(form) {
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            
            if (validateApplicationForm(form)) {
                submitApplicationForm(form);
            }
        });

        // Real-time validation
        const inputs = form.querySelectorAll('input, select, textarea');
        inputs.forEach(function(input) {
            input.addEventListener('blur', function() {
                validateField(input);
            });
        });

        // Phone number formatting
        const phoneInput = form.querySelector('#phone');
        if (phoneInput) {
            phoneInput.addEventListener('input', function(e) {
                formatPhoneNumber(e.target);
            });
        }

        // Date validation
        const dobInput = form.querySelector('#dateOfBirth');
        if (dobInput) {
            // Set max date to 18 years ago
            const maxDate = new Date();
            maxDate.setFullYear(maxDate.getFullYear() - 16);
            dobInput.setAttribute('max', maxDate.toISOString().split('T')[0]);
        }
    }

    /**
     * Initialize contact form
     */
    function initContactForm(form) {
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            
            if (validateContactForm(form)) {
                submitContactForm(form);
            }
        });

        // Real-time validation
        const inputs = form.querySelectorAll('input, select, textarea');
        inputs.forEach(function(input) {
            input.addEventListener('blur', function() {
                validateField(input);
            });
        });
    }

    /**
     * Validate application form
     */
    function validateApplicationForm(form) {
        let isValid = true;
        const requiredFields = form.querySelectorAll('[required]');
        
        requiredFields.forEach(function(field) {
            if (!validateField(field)) {
                isValid = false;
            }
        });

        // Custom validations
        const email = form.querySelector('#email');
        if (email && !validateEmail(email.value)) {
            showFieldError(email, 'Please enter a valid email address');
            isValid = false;
        }

        const phone = form.querySelector('#phone');
        if (phone && !validatePhone(phone.value)) {
            showFieldError(phone, 'Please enter a valid phone number');
            isValid = false;
        }

        const agreeTerms = form.querySelector('#agreeTerms');
        if (agreeTerms && !agreeTerms.checked) {
            showFieldError(agreeTerms, 'You must agree to the terms and conditions');
            isValid = false;
        }

        return isValid;
    }

    /**
     * Validate contact form
     */
    function validateContactForm(form) {
        let isValid = true;
        const requiredFields = form.querySelectorAll('[required]');
        
        requiredFields.forEach(function(field) {
            if (!validateField(field)) {
                isValid = false;
            }
        });

        // Email validation
        const email = form.querySelector('#contactEmail');
        if (email && !validateEmail(email.value)) {
            showFieldError(email, 'Please enter a valid email address');
            isValid = false;
        }

        return isValid;
    }

    /**
     * Validate individual field
     */
    function validateField(field) {
        const value = field.value.trim();
        let isValid = true;

        // Clear previous errors
        clearFieldError(field);

        // Required field validation
        if (field.hasAttribute('required') && !value) {
            showFieldError(field, 'This field is required');
            isValid = false;
        }

        // Type-specific validation
        if (value) {
            switch (field.type) {
                case 'email':
                    if (!validateEmail(value)) {
                        showFieldError(field, 'Please enter a valid email address');
                        isValid = false;
                    }
                    break;
                case 'tel':
                    if (!validatePhone(value)) {
                        showFieldError(field, 'Please enter a valid phone number');
                        isValid = false;
                    }
                    break;
                case 'date':
                    if (!validateDate(field)) {
                        showFieldError(field, 'Please enter a valid date');
                        isValid = false;
                    }
                    break;
            }
        }

        return isValid;
    }

    /**
     * Show field error
     */
    function showFieldError(field, message) {
        field.classList.add('is-invalid');
        
        let feedback = field.parentNode.querySelector('.invalid-feedback');
        if (feedback) {
            feedback.textContent = message;
        }
    }

    /**
     * Clear field error
     */
    function clearFieldError(field) {
        field.classList.remove('is-invalid');
        field.classList.add('is-valid');
    }

    /**
     * Email validation
     */
    function validateEmail(email) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    }

    /**
     * Phone validation (Nepal format)
     */
    function validatePhone(phone) {
        const phoneRegex = /^(\+977)?[9][6-9]\d{8}$/;
        return phoneRegex.test(phone.replace(/\s+/g, ''));
    }

    /**
     * Date validation
     */
    function validateDate(dateField) {
        const date = new Date(dateField.value);
        const today = new Date();
        const minAge = new Date();
        minAge.setFullYear(today.getFullYear() - 16);

        return date <= minAge && date >= new Date('1950-01-01');
    }

    /**
     * Format phone number
     */
    function formatPhoneNumber(input) {
        let value = input.value.replace(/\D/g, '');
        
        if (value.startsWith('977')) {
            value = '+' + value;
        } else if (value.startsWith('9') && value.length === 10) {
            value = '+977' + value;
        }
        
        input.value = value;
    }

    /**
     * Submit application form
     */
    async function submitApplicationForm(form) {
        const submitBtn = form.querySelector('#submitBtn');
        const originalText = submitBtn.innerHTML;
        
        try {
            // Show loading state
            submitBtn.disabled = true;
            submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin me-2"></i>Submitting...';

            // Prepare form data
            const formData = new FormData(form);
            
            // Add selected services
            const services = [];
            form.querySelectorAll('input[name="services"]:checked').forEach(function(checkbox) {
                services.push(checkbox.value);
            });
            formData.set('services', services.join(', '));

            // Submit to Formspree
            const response = await fetch(form.action, {
                method: 'POST',
                body: formData,
                headers: {
                    'Accept': 'application/json'
                }
            });

            if (response.ok) {
                showSuccessMessage('applicationForm', 'Thank you! Your application has been submitted successfully. We will contact you within 24-48 hours.');
                form.reset();
                
                // Track conversion (if analytics is set up)
                trackConversion('application_submitted');
                
                // Scroll to success message
                document.getElementById('successMessage').scrollIntoView({ behavior: 'smooth' });
            } else {
                throw new Error('Submission failed');
            }
        } catch (error) {
            console.error('Form submission error:', error);
            showErrorMessage('applicationForm', 'There was an error submitting your application. Please try again or contact us directly.');
        } finally {
            // Reset button
            submitBtn.disabled = false;
            submitBtn.innerHTML = originalText;
        }
    }

    /**
     * Submit contact form
     */
    async function submitContactForm(form) {
        const submitBtn = form.querySelector('#contactSubmitBtn');
        const originalText = submitBtn.innerHTML;
        
        try {
            // Show loading state
            submitBtn.disabled = true;
            submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin me-2"></i>Sending...';

            // Submit to Formspree
            const response = await fetch(form.action, {
                method: 'POST',
                body: new FormData(form),
                headers: {
                    'Accept': 'application/json'
                }
            });

            if (response.ok) {
                showSuccessMessage('contactForm', 'Thank you! Your message has been sent successfully. We\'ll get back to you soon.');
                form.reset();
                
                // Track conversion
                trackConversion('contact_submitted');
                
                // Scroll to success message
                document.getElementById('contactSuccessMessage').scrollIntoView({ behavior: 'smooth' });
            } else {
                throw new Error('Submission failed');
            }
        } catch (error) {
            console.error('Contact form submission error:', error);
            showErrorMessage('contactForm', 'There was an error sending your message. Please try again or contact us directly.');
        } finally {
            // Reset button
            submitBtn.disabled = false;
            submitBtn.innerHTML = originalText;
        }
    }

    /**
     * Show success message
     */
    function showSuccessMessage(formId, message) {
        const successDiv = document.getElementById(formId === 'applicationForm' ? 'successMessage' : 'contactSuccessMessage');
        if (successDiv) {
            successDiv.querySelector('strong').nextSibling.textContent = ' ' + message.split('!')[1];
            successDiv.classList.remove('d-none');
            
            // Hide error message if visible
            const errorDiv = document.getElementById(formId === 'applicationForm' ? 'errorMessage' : 'contactErrorMessage');
            if (errorDiv) {
                errorDiv.classList.add('d-none');
            }
        }
    }

    /**
     * Show error message
     */
    function showErrorMessage(formId, message) {
        const errorDiv = document.getElementById(formId === 'applicationForm' ? 'errorMessage' : 'contactErrorMessage');
        if (errorDiv) {
            errorDiv.querySelector('#' + (formId === 'applicationForm' ? 'errorText' : 'contactErrorText')).textContent = message;
            errorDiv.classList.remove('d-none');
            
            // Hide success message if visible
            const successDiv = document.getElementById(formId === 'applicationForm' ? 'successMessage' : 'contactSuccessMessage');
            if (successDiv) {
                successDiv.classList.add('d-none');
            }
        }
    }

    /**
     * Initialize form validation styling
     */
    function initFormValidation() {
        // Bootstrap validation
        const forms = document.querySelectorAll('.needs-validation');
        forms.forEach(function(form) {
            form.addEventListener('submit', function(event) {
                if (!form.checkValidity()) {
                    event.preventDefault();
                    event.stopPropagation();
                }
                form.classList.add('was-validated');
            });
        });
    }

    /**
     * Initialize smooth scrolling
     */
    function initSmoothScrolling() {
        // Smooth scrolling for anchor links
        const anchorLinks = document.querySelectorAll('a[href^="#"]');
        anchorLinks.forEach(function(link) {
            link.addEventListener('click', function(e) {
                const href = this.getAttribute('href');
                if (href === '#') return;
                
                const target = document.querySelector(href);
                if (target) {
                    e.preventDefault();
                    const offsetTop = target.offsetTop - 80; // Account for fixed navbar
                    
                    window.scrollTo({
                        top: offsetTop,
                        behavior: 'smooth'
                    });
                }
            });
        });
    }

    /**
     * Initialize tooltips
     */
    function initTooltips() {
        const tooltipTriggerList = [].slice.call(document.querySelectorAll('[data-bs-toggle="tooltip"]'));
        tooltipTriggerList.map(function(tooltipTriggerEl) {
            return new bootstrap.Tooltip(tooltipTriggerEl);
        });
    }

    /**
     * Initialize modals
     */
    function initModals() {
        // Auto-focus on modal inputs when opened
        const modals = document.querySelectorAll('.modal');
        modals.forEach(function(modal) {
            modal.addEventListener('shown.bs.modal', function() {
                const firstInput = modal.querySelector('input, textarea, select');
                if (firstInput) {
                    firstInput.focus();
                }
            });
        });
    }

    /**
     * Initialize counters
     */
    function initCounters() {
        const counters = document.querySelectorAll('.counter');
        const observerOptions = {
            threshold: 0.5
        };

        const counterObserver = new IntersectionObserver(function(entries) {
            entries.forEach(function(entry) {
                if (entry.isIntersecting) {
                    animateCounter(entry.target);
                    counterObserver.unobserve(entry.target);
                }
            });
        }, observerOptions);

        counters.forEach(function(counter) {
            counterObserver.observe(counter);
        });
    }

    /**
     * Animate counter
     */
    function animateCounter(element) {
        const target = parseInt(element.textContent);
        const duration = 2000;
        const step = target / (duration / 16);
        let current = 0;

        const timer = setInterval(function() {
            current += step;
            if (current >= target) {
                element.textContent = target;
                clearInterval(timer);
            } else {
                element.textContent = Math.floor(current);
            }
        }, 16);
    }

    /**
     * Initialize lazy loading for images
     */
    function initLazyLoading() {
        if ('IntersectionObserver' in window) {
            const imageObserver = new IntersectionObserver(function(entries) {
                entries.forEach(function(entry) {
                    if (entry.isIntersecting) {
                        const img = entry.target;
                        const src = img.getAttribute('data-src');
                        if (src) {
                            img.setAttribute('src', src);
                            img.removeAttribute('data-src');
                            img.classList.add('loaded');
                        }
                        imageObserver.unobserve(img);
                    }
                });
            });

            const lazyImages = document.querySelectorAll('img[data-src]');
            lazyImages.forEach(function(img) {
                imageObserver.observe(img);
            });
        }
    }

    /**
     * Track conversions for analytics
     */
    function trackConversion(eventName) {
        // Google Analytics 4
        if (typeof gtag !== 'undefined') {
            gtag('event', eventName, {
                event_category: 'form_submission',
                event_label: 'kavre_educational'
            });
        }

        // Facebook Pixel
        if (typeof fbq !== 'undefined') {
            fbq('track', 'Lead');
        }

        console.log('Conversion tracked:', eventName);
    }

    /**
     * Utility function to debounce events
     */
    function debounce(func, wait) {
        let timeout;
        return function executedFunction(...args) {
            const later = function() {
                clearTimeout(timeout);
                func(...args);
            };
            clearTimeout(timeout);
            timeout = setTimeout(later, wait);
        };
    }

    /**
     * Utility function to throttle events
     */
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
        };
    }

    /**
     * Handle window resize events
     */
    window.addEventListener('resize', debounce(function() {
        // Recalculate any layouts that depend on window size
        updateActiveNavLink();
    }, 250));

    /**
     * Handle page visibility changes
     */
    document.addEventListener('visibilitychange', function() {
        if (document.hidden) {
            // Page is hidden - pause any animations or videos
            console.log('Page hidden');
        } else {
            // Page is visible - resume animations or videos
            console.log('Page visible');
        }
    });

    /**
     * Handle online/offline status
     */
    window.addEventListener('online', function() {
        console.log('Connection restored');
        // Show connection restored message
    });

    window.addEventListener('offline', function() {
        console.log('Connection lost');
        // Show offline message
    });

    /**
     * Keyboard navigation support
     */
    document.addEventListener('keydown', function(e) {
        // Escape key closes modals
        if (e.key === 'Escape') {
            const openModal = document.querySelector('.modal.show');
            if (openModal) {
                const modalInstance = bootstrap.Modal.getInstance(openModal);
                if (modalInstance) {
                    modalInstance.hide();
                }
            }
        }
    });

    /**
     * Service Worker Registration (for PWA features)
     */
    if ('serviceWorker' in navigator) {
        window.addEventListener('load', function() {
            navigator.serviceWorker.register('/sw.js')
                .then(function(registration) {
                    console.log('SW registered: ', registration);
                })
                .catch(function(registrationError) {
                    console.log('SW registration failed: ', registrationError);
                });
        });
    }

    // Export functions for global access if needed
    window.KavreEducational = {
        validateEmail: validateEmail,
        validatePhone: validatePhone,
        trackConversion: trackConversion,
        showSuccessMessage: showSuccessMessage,
        showErrorMessage: showErrorMessage
    };

})();
