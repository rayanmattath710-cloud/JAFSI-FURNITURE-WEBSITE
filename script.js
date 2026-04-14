// Navbar scroll effect
window.addEventListener('scroll', () => {
    const navbar = document.getElementById('navbar');
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// Animation observer for revealing elements on scroll
const fadeElements = document.querySelectorAll('.product-card, .feature');

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.animation = 'fadeInUp 0.8s cubic-bezier(0.16, 1, 0.3, 1) forwards';
            entry.target.style.opacity = '1';
            observer.unobserve(entry.target);
        }
    });
}, {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
});

fadeElements.forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    observer.observe(el);
});

// WhatsApp redirection logic
function openWhatsApp(itemName, itemPrice = null) {
    const phoneNumber = "9292946686";
    let message = `Hello JAFSI FURNITURE! 👋\n\nI am interested in your products.`;
    
    if (itemName && itemName !== 'General Inquiry') {
        message = `Hello JAFSI FURNITURE! 👋\n\nI would like to place an order or inquire about:\n\n*Product:* ${itemName}`;
        if (itemPrice) {
            message += `\n*Price:* ${itemPrice}`;
        }
    } else if (itemName === 'Custom Design Consultation') {
        message = `Hello JAFSI FURNITURE! 👋\n\nI would like to book a custom design consultation for my living space.`;
    }
    
    // Encode the message to URI format
    const encodedMessage = encodeURIComponent(message);
    
    // Create WhatsApp wa.me link
    const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodedMessage}`;
    
    // Open in new tab
    window.open(whatsappUrl, '_blank');
}
