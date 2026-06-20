/**
 * LUTFI BARBERSHOP (LB) - Core JavaScript Logic
 * Contains: Sticky Header, Mobile Navigation, Active Link Tracker, Form Validation,
 *           Intersection Observer for animations, and WhatsApp Booking Integration.
 */

document.addEventListener('DOMContentLoaded', () => {

    // ==========================================
    // 1. STICKY HEADER & NAVBAR EFFECTS
    // ==========================================
    const header = document.getElementById('header');
    
    const handleScroll = () => {
        if (window.scrollY > 50) {
            header.classList.add('sticky');
        } else {
            header.classList.remove('sticky');
        }
    };
    
    window.addEventListener('scroll', handleScroll);
    handleScroll(); // Initial check on page load


    // ==========================================
    // 2. MOBILE MENU DRAWER (HAMBURGER TOGGLE)
    // ==========================================
    const menuToggle = document.getElementById('menuToggle');
    const navMenu = document.getElementById('navMenu');
    const navLinks = document.querySelectorAll('.nav-link');
    
    if (menuToggle && navMenu) {
        menuToggle.addEventListener('click', () => {
            menuToggle.classList.toggle('open');
            navMenu.classList.toggle('open');
            // Toggle body scroll lock for a cleaner UX on mobile
            document.body.style.overflow = navMenu.classList.contains('open') ? 'hidden' : 'auto';
        });
    }
    
    // Close mobile menu when a nav link is clicked
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            if (navMenu.classList.contains('open')) {
                menuToggle.classList.remove('open');
                navMenu.classList.remove('open');
                document.body.style.overflow = 'auto';
            }
        });
    });


    // ==========================================
    // 3. ACTIVE NAVIGATION LINK ON SCROLL
    // ==========================================
    const sections = document.querySelectorAll('section[id]');
    
    const trackActiveSection = () => {
        const scrollY = window.pageYOffset;
        
        sections.forEach(current => {
            const sectionHeight = current.offsetHeight;
            const sectionTop = current.offsetTop - 120; // Offset for header height
            const sectionId = current.getAttribute('id');
            
            // Query the link that matches this section ID
            const targetLink = document.querySelector(`.nav-menu a[href*=${sectionId}]`);
            
            if (targetLink) {
                if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
                    navLinks.forEach(link => link.classList.remove('active'));
                    targetLink.classList.add('active');
                }
            }
        });
    };
    
    window.addEventListener('scroll', trackActiveSection);
    trackActiveSection();


    // ==========================================
    // 4. INTERSECTION OBSERVER FOR FADE-IN ANIMS
    // ==========================================
    const animateElements = document.querySelectorAll('.fade-in-element');
    
    if ('IntersectionObserver' in window) {
        const animationObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                    // Stop observing once animated
                    observer.unobserve(entry.target);
                }
            });
        }, {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        });
        
        animateElements.forEach(element => {
            animationObserver.observe(element);
        });
    } else {
        // Fallback for older browsers: show elements immediately
        animateElements.forEach(element => {
            element.classList.add('visible');
        });
    }


    // ==========================================
    // 5. CLIENT-SIDE VALIDATION & WHATSAPP REDIRECT
    // ==========================================
    const bookingForm = document.getElementById('bookingForm');
    const formStatus = document.getElementById('formStatus');
    const WHATSAPP_NUMBER = '628973899544'; // Target WhatsApp Number (Updated to 08973899544)
    
    if (bookingForm) {
        bookingForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            // Get form fields
            const namaInput = document.getElementById('inputNama');
            const hpInput = document.getElementById('inputHP');
            const layananSelect = document.getElementById('selectLayanan');
            const pesanInput = document.getElementById('inputPesan');
            
            let isValid = true;
            
            // Reset validation states
            document.querySelectorAll('.form-group').forEach(group => {
                group.classList.remove('has-error');
            });
            formStatus.style.display = 'none';
            formStatus.className = 'form-status';
            
            // 5.1 Validate Name
            if (!namaInput.value.trim()) {
                namaInput.parentElement.classList.add('has-error');
                isValid = false;
            }
            
            // 5.2 Validate Phone (Numeric, min 9 digits)
            const hpValue = hpInput.value.trim().replace(/\D/g, '');
            if (!hpValue || hpValue.length < 9) {
                hpInput.parentElement.classList.add('has-error');
                isValid = false;
            }
            
            // 5.3 Validate Service Select
            if (!layananSelect.value) {
                layananSelect.parentElement.classList.add('has-error');
                isValid = false;
            }
            
            // 5.4 Validate Message / Appointment Time
            if (!pesanInput.value.trim()) {
                pesanInput.parentElement.classList.add('has-error');
                isValid = false;
            }
            
            // If validation fails, stop execution
            if (!isValid) {
                return;
            }
            
            // If validation succeeds:
            // 1. Show elegant success notification
            formStatus.textContent = 'Memproses Booking... Anda akan dialihkan ke WhatsApp.';
            formStatus.classList.add('success');
            formStatus.style.display = 'block';
            
            // Disable submit button temporarily
            const submitBtn = document.getElementById('btnSubmitBooking');
            if (submitBtn) {
                submitBtn.disabled = true;
                submitBtn.textContent = 'Membuka WhatsApp...';
            }
            
            // 2. Construct WhatsApp Message text
            const formattedMessage = 
`Halo Lutfi Barbershop, saya ingin memesan layanan grooming premium:

*Nama:* ${namaInput.value.trim()}
*Nomor HP:* ${hpInput.value.trim()}
*Layanan:* ${layananSelect.value}
*Jadwal / Catatan:* ${pesanInput.value.trim()}

Terma kasih.`;

            // Encode text for URL safety
            const encodedText = encodeURIComponent(formattedMessage);
            const waUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodedText}`;
            
            // 3. Redirect after a small visual delay to let user see status
            setTimeout(() => {
                window.open(waUrl, '_blank');
                
                // Reset form and UI state
                bookingForm.reset();
                if (submitBtn) {
                    submitBtn.disabled = false;
                    submitBtn.textContent = 'Kirim via WhatsApp';
                }
                formStatus.style.display = 'none';
            }, 1500);
        });
    }

});
