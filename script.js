// Smooth scroll for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            const offset = 100;
            const targetPosition = target.offsetTop - offset;
            window.scrollTo({
                top: targetPosition,
                behavior: 'smooth'
            });
        }
    });
});

// Navbar scroll effect
let lastScroll = 0;
const navbar = document.querySelector('.navbar');

window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;
    
    if (currentScroll <= 0) {
        navbar.style.boxShadow = '0 4px 20px rgba(0, 0, 0, 0.1)';
    } else {
        navbar.style.boxShadow = '0 4px 25px rgba(0, 0, 0, 0.2)';
    }
    
    lastScroll = currentScroll;
});

// Active navigation highlight
const sections = document.querySelectorAll('section');
const navLinks = document.querySelectorAll('.nav-link');

window.addEventListener('scroll', () => {
    let current = '';
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (pageYOffset >= (sectionTop - 150)) {
            current = section.getAttribute('id');
        }
    });
    
    navLinks.forEach(link => {
        link.style.backgroundColor = '';
        if (link.getAttribute('href') === `#${current}`) {
            link.style.backgroundColor = 'rgba(255, 255, 255, 0.15)';
        }
    });
});

// Certificate pagination functionality
const certPages = document.querySelectorAll('.certificate-page');
const certDots = document.querySelectorAll('.cert-dot');
let currentCertPage = 0;

// Show first page on load
if (certPages.length > 0) {
    certPages[0].classList.add('active');
}

// Dots click handler
certDots.forEach((dot, index) => {
    dot.addEventListener('click', () => {
        // Remove active from all
        certPages.forEach(page => page.classList.remove('active'));
        certDots.forEach(d => d.classList.remove('active'));
        
        // Add active to clicked
        certPages[index].classList.add('active');
        dot.classList.add('active');
        currentCertPage = index;
    });
});

// Modal for both projects and certificates
const modal = document.getElementById('projectModal');
const modalImage = document.getElementById('modalImage');
const closeBtn = document.querySelector('.close');

// Certificate item click to show in modal
const certificateItems = document.querySelectorAll('.certificate-item');

certificateItems.forEach(item => {
    item.addEventListener('click', function() {
        const img = this.querySelector('img');
        modalImage.src = img.src;
        modal.style.display = 'block';
        document.body.style.overflow = 'hidden';
    });
});

// Project modal functionality
const projectButtons = document.querySelectorAll('.btn-project');

projectButtons.forEach(button => {
    button.addEventListener('click', function() {
        const projectNumber = this.getAttribute('data-project');
        const projectImg = this.previousElementSibling.querySelector('img');
        
        modalImage.src = projectImg.src;
        modal.style.display = 'block';
        document.body.style.overflow = 'hidden';
    });
});

if (closeBtn) {
    closeBtn.addEventListener('click', () => {
        modal.style.display = 'none';
        document.body.style.overflow = 'auto';
    });
}

window.addEventListener('click', (e) => {
    if (e.target === modal) {
        modal.style.display = 'none';
        document.body.style.overflow = 'auto';
    }
});

// Close modal with ESC key
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.style.display === 'block') {
        modal.style.display = 'none';
        document.body.style.overflow = 'auto';
    }
});

// Auto-switch certificate pages every 5 seconds
let autoSwitch = setInterval(() => {
    if (certPages.length > 0) {
        currentCertPage = (currentCertPage + 1) % certPages.length;
        
        certPages.forEach(page => page.classList.remove('active'));
        certDots.forEach(d => d.classList.remove('active'));
        
        if (certPages[currentCertPage]) {
            certPages[currentCertPage].classList.add('active');
            certDots[currentCertPage].classList.add('active');
        }
    }
}, 5000);

// Pause auto-switch when hovering over certificates
const certificateSection = document.querySelector('.certificate-section');
if (certificateSection) {
    certificateSection.addEventListener('mouseenter', () => {
        clearInterval(autoSwitch);
    });
    
    certificateSection.addEventListener('mouseleave', () => {
        autoSwitch = setInterval(() => {
            if (certPages.length > 0) {
                currentCertPage = (currentCertPage + 1) % certPages.length;
                
                certPages.forEach(page => page.classList.remove('active'));
                certDots.forEach(d => d.classList.remove('active'));
                
                if (certPages[currentCertPage]) {
                    certPages[currentCertPage].classList.add('active');
                    certDots[currentCertPage].classList.add('active');
                }
            }
        }, 5000);
    });
}

// Animate elements on scroll
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe all sections
document.querySelectorAll('section').forEach(section => {
    section.style.opacity = '0';
    section.style.transform = 'translateY(30px)';
    section.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(section);
});

// Download CV button functionality
const downloadBtn = document.querySelector('.btn-download');

if (downloadBtn) {
    downloadBtn.addEventListener('click', () => {
        // Ganti dengan link CV Anda
        const cvUrl = 'your-cv-file.pdf';
        const link = document.createElement('a');
        link.href = cvUrl;
        link.download = 'Nedyna_CV.pdf';
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    });
}

// Form submission handling with Formspree
const contactForm = document.querySelector('.contact-form');

if (contactForm) {
    contactForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        
        const formData = new FormData(contactForm);
        const submitButton = contactForm.querySelector('.btn-send');
        const originalText = submitButton.textContent;
        
        submitButton.textContent = 'Sending...';
        submitButton.disabled = true;
        
        try {
            const response = await fetch(contactForm.action, {
                method: 'POST',
                body: formData,
                headers: {
                    'Accept': 'application/json'
                }
            });
            
            if (response.ok) {
                submitButton.textContent = 'Sent Successfully!';
                submitButton.style.backgroundColor = '#4CAF50';
                contactForm.reset();
                
                setTimeout(() => {
                    submitButton.textContent = originalText;
                    submitButton.style.backgroundColor = '';
                    submitButton.disabled = false;
                }, 3000);
            } else {
                throw new Error('Form submission failed');
            }
        } catch (error) {
            submitButton.textContent = 'Failed to Send';
            submitButton.style.backgroundColor = '#f44336';
            
            setTimeout(() => {
                submitButton.textContent = originalText;
                submitButton.style.backgroundColor = '';
                submitButton.disabled = false;
            }, 3000);
        }
    });
}

// Add hover effect to project cards
const projectCards = document.querySelectorAll('.project-card');

projectCards.forEach(card => {
    card.addEventListener('mouseenter', function() {
        this.style.transform = 'translateY(-15px)';
    });
    
    card.addEventListener('mouseleave', function() {
        this.style.transform = 'translateY(0)';
    });
});

// Pause skills animation on hover
const skillIcons = document.querySelectorAll('.skill-icon');
const skillsTrack = document.querySelector('.skills-track');

if (skillsTrack) {
    skillIcons.forEach(icon => {
        icon.addEventListener('mouseenter', function() {
            skillsTrack.style.animationPlayState = 'paused';
        });
        
        icon.addEventListener('mouseleave', function() {
            skillsTrack.style.animationPlayState = 'running';
        });
    });
}

// Add loading animation
window.addEventListener('load', () => {
    document.body.style.opacity = '0';
    document.body.style.transition = 'opacity 0.5s ease';
    
    setTimeout(() => {
        document.body.style.opacity = '1';
    }, 100);
});

// Scroll to top button
const scrollToTopBtn = document.createElement('button');
scrollToTopBtn.innerHTML = '↑';
scrollToTopBtn.className = 'scroll-to-top';
scrollToTopBtn.style.cssText = `
    position: fixed;
    bottom: 30px;
    right: 30px;
    width: 50px;
    height: 50px;
    border-radius: 50%;
    background-color: #212845;
    color: white;
    border: none;
    font-size: 24px;
    cursor: pointer;
    display: none;
    z-index: 999;
    transition: all 0.3s ease;
    box-shadow: 0 4px 15px rgba(33, 40, 69, 0.3);
`;

document.body.appendChild(scrollToTopBtn);

window.addEventListener('scroll', () => {
    if (window.pageYOffset > 300) {
        scrollToTopBtn.style.display = 'block';
    } else {
        scrollToTopBtn.style.display = 'none';
    }
});

scrollToTopBtn.addEventListener('click', () => {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});

scrollToTopBtn.addEventListener('mouseenter', function() {
    this.style.transform = 'scale(1.1)';
    this.style.backgroundColor = '#2d3a5f';
});

scrollToTopBtn.addEventListener('mouseleave', function() {
    this.style.transform = 'scale(1)';
    this.style.backgroundColor = '#212845';
});

console.log('Portfolio Nedyna loaded successfully! 🚀');