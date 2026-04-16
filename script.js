// Navigation menu toggle
function toggleNav() {
    const navLinks = document.getElementById('navLinks');
    const navToggle = document.querySelector('.nav-toggle');
    
    navLinks.classList.toggle('active');
    
    // Update button text and icon
    const navText = navToggle.querySelector('.nav-text');
    const navIcon = navToggle.querySelector('.nav-icon');
    
    if (navLinks.classList.contains('active')) {
        navText.textContent = 'Close';
        navIcon.textContent = '✕';
    } else {
        navText.textContent = 'Menu';
        navIcon.textContent = '☰';
    }
}

// Smooth scroll to sections
function scrollToSection(sectionId) {
    const section = document.getElementById(sectionId);
    if (section) {
        section.scrollIntoView({ 
            behavior: 'smooth',
            block: 'start'
        });
        
        // Close navigation menu after clicking (mobile)
        const navLinks = document.getElementById('navLinks');
        const navToggle = document.querySelector('.nav-toggle');
        
        if (navLinks.classList.contains('active')) {
            navLinks.classList.remove('active');
            const navText = navToggle.querySelector('.nav-text');
            const navIcon = navToggle.querySelector('.nav-icon');
            navText.textContent = 'Menu';
            navIcon.textContent = '☰';
        }
    }
}

// Project toggle functionality
function toggleProject(projectId, button) {
    const projectDetails = document.getElementById(projectId);
    
    if (projectDetails.classList.contains('expanded')) {
        // Collapse
        projectDetails.classList.remove('expanded');
        button.textContent = 'View Details';
        button.style.background = '#667eea';
    } else {
        // Expand
        projectDetails.classList.add('expanded');
        button.textContent = 'Hide Details';
        button.style.background = '#28a745';
    }
}

// Close navigation when clicking outside
document.addEventListener('click', function(event) {
    const navMenu = document.querySelector('.nav-menu');
    const navLinks = document.getElementById('navLinks');
    
    if (!navMenu.contains(event.target) && navLinks.classList.contains('active')) {
        const navToggle = document.querySelector('.nav-toggle');
        const navText = navToggle.querySelector('.nav-text');
        const navIcon = navToggle.querySelector('.nav-icon');
        
        navLinks.classList.remove('active');
        navText.textContent = 'Menu';
        navIcon.textContent = '☰';
    }
});

// Smooth scrolling for internal links
document.addEventListener('DOMContentLoaded', function() {
    // Add animation delays to sections
    const sections = document.querySelectorAll('.section');
    sections.forEach((section, index) => {
        section.style.animationDelay = `${index * 0.1}s`;
    });

    // Add intersection observer for animations
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    // Observe all sections
    sections.forEach(section => {
        observer.observe(section);
    });

    // Add hover effects to project cards
    const projectCards = document.querySelectorAll('.project-card');
    projectCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-8px)';
            this.style.boxShadow = '0 20px 40px rgba(0, 0, 0, 0.15)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
            this.style.boxShadow = '0 8px 32px rgba(0, 0, 0, 0.1)';
        });
    });

    // Add hover effects to skill tags
    const skillTags = document.querySelectorAll('.skill-tag');
    skillTags.forEach(tag => {
        tag.addEventListener('mouseenter', function() {
            this.style.transform = 'scale(1.1)';
            this.style.boxShadow = '0 4px 15px rgba(102, 126, 234, 0.3)';
        });
        
        tag.addEventListener('mouseleave', function() {
            this.style.transform = 'scale(1)';
            this.style.boxShadow = 'none';
        });
    });

    // Add typing effect to the main title
    const title = document.querySelector('h1');
    const titleText = title.textContent;
    title.textContent = '';
    
    let i = 0;
    function typeTitle() {
        if (i < titleText.length) {
            title.textContent += titleText.charAt(i);
            i++;
            setTimeout(typeTitle, 100);
        }
    }
    
    // Start typing effect after a delay
    setTimeout(typeTitle, 500);

    // Add click tracking for analytics (if needed)
    const trackableElements = document.querySelectorAll('.contact-link, .project-link, .expand-btn, .nav-link');
    trackableElements.forEach(element => {
        element.addEventListener('click', function(e) {
            const elementType = this.className;
            const elementText = this.textContent.trim();
            
            // Console log for debugging (replace with actual analytics)
            console.log(`Clicked: ${elementType} - ${elementText}`);
            
            // If it's an external link, add small delay for tracking
            if (this.hasAttribute('target') && this.getAttribute('target') === '_blank') {
                e.preventDefault();
                setTimeout(() => {
                    window.open(this.href, '_blank');
                }, 100);
            }
        });
    });

    // Add active navigation highlighting
    const navLinks = document.querySelectorAll('.nav-link');
    const sectionIds = ['home', 'about', 'skills', 'projects', 'achievements', 'education', 'contact'];
    
    function updateActiveNav() {
        const scrollPosition = window.scrollY + 150;
        
        sectionIds.forEach((sectionId, index) => {
            const section = document.getElementById(sectionId);
            const navLink = document.querySelector(`[onclick="scrollToSection('${sectionId}')"]`);
            
            if (section && navLink) {
                const sectionTop = section.offsetTop;
                const sectionBottom = sectionTop + section.offsetHeight;
                
                if (scrollPosition >= sectionTop && scrollPosition < sectionBottom) {
                    // Remove active class from all nav links
                    navLinks.forEach(link => link.classList.remove('active-nav'));
                    // Add active class to current nav link
                    navLink.classList.add('active-nav');
                }
            }
        });
    }
    
    // Listen for scroll events
    window.addEventListener('scroll', updateActiveNav);
    
    // Initial call to set active nav
    updateActiveNav();
});

// Navbar scroll effect
function handleNavbarScroll() {
    const navbar = document.querySelector('.nav-menu');
    if (navbar) {
        window.addEventListener('scroll', function() {
            if (window.scrollY > 100) {
                navbar.style.background = 'rgba(255, 255, 255, 0.98)';
                navbar.style.boxShadow = '0 8px 32px rgba(0, 0, 0, 0.15)';
            } else {
                navbar.style.background = 'rgba(255, 255, 255, 0.95)';
                navbar.style.boxShadow = '0 8px 32px rgba(0, 0, 0, 0.1)';
            }
        });
    }
}

// Initialize navbar scroll effect
handleNavbarScroll();

// Utility function to copy email to clipboard
function copyEmail() {
    const email = 'santosha0404@gmail.com';
    
    if (navigator.clipboard) {
        navigator.clipboard.writeText(email).then(function() {
            showNotification('Email copied to clipboard!');
        });
    } else {
        // Fallback for older browsers
        const textArea = document.createElement('textarea');
        textArea.value = email;
        document.body.appendChild(textArea);
        textArea.select();
        document.execCommand('copy');
        document.body.removeChild(textArea);
        showNotification('Email copied to clipboard!');
    }
}

// Show notification function
function showNotification(message) {
    const notification = document.createElement('div');
    notification.className = 'notification';
    notification.textContent = message;
    notification.style.cssText = `
        position: fixed;
        top: 80px;
        right: 20px;
        background: #28a745;
        color: white;
        padding: 15px 20px;
        border-radius: 10px;
        z-index: 1001;
        animation: slideInRight 0.3s ease;
        font-weight: 500;
    `;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.animation = 'slideOutRight 0.3s ease';
        setTimeout(() => {
            notification.remove();
        }, 300);
    }, 3000);
}

// Add CSS for notifications and active nav
const additionalStyles = `
    @keyframes slideInRight {
        from {
            transform: translateX(100%);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes slideOutRight {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(100%);
            opacity: 0;
        }
    }
    
    .nav-link.active-nav {
        background: #667eea;
        color: white;
        transform: translateX(5px);
    }
`;

// Inject additional styles
const styleSheet = document.createElement('style');
styleSheet.textContent = additionalStyles;
document.head.appendChild(styleSheet);

// Performance optimization: Lazy load images if you add them later
function lazyLoadImages() {
    const images = document.querySelectorAll('img[data-src]');
    
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.classList.remove('lazy');
                imageObserver.unobserve(img);
            }
        });
    });
    
    images.forEach(img => imageObserver.observe(img));
}

// Initialize lazy loading
lazyLoadImages();

// Add keyboard navigation support
document.addEventListener('keydown', function(e) {
    // Add keyboard shortcuts
    if (e.ctrlKey || e.metaKey) {
        switch(e.key) {
            case 'k':
                e.preventDefault();
                // Focus on navigation
                document.querySelector('.nav-toggle').focus();
                break;
            case '/':
                e.preventDefault();
                // Toggle navigation
                toggleNav();
                break;
        }
    }
    
    // ESC to close navigation
    if (e.key === 'Escape') {
        const navLinks = document.getElementById('navLinks');
        if (navLinks.classList.contains('active')) {
            toggleNav();
        }
    }
});

// Handle window resize
window.addEventListener('resize', function() {
    const navLinks = document.getElementById('navLinks');
    const navToggle = document.querySelector('.nav-toggle');
    
    // Close navigation on larger screens
    if (window.innerWidth > 768 && navLinks.classList.contains('active')) {
        const navText = navToggle.querySelector('.nav-text');
        const navIcon = navToggle.querySelector('.nav-icon');
        
        navLinks.classList.remove('active');
        navText.textContent = 'Menu';
        navIcon.textContent = '☰';
    }
});

// Export functions for potential use in other scripts
window.portfolioFunctions = {
    toggleProject,
    toggleNav,
    scrollToSection,
    copyEmail,
    showNotification
};