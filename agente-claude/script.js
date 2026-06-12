// ==================== VARIABLES GLOBALES ====================
const mobileMenuBtn = document.getElementById('mobileMenuBtn');
const navMenu = document.getElementById('navMenu');
const navLinks = document.querySelectorAll('.nav-link');
const contactForm = document.getElementById('contactForm');

// ==================== MENÚ RESPONSIVO ====================
/**
 * Alternar el menú móvil al hacer clic en el botón
 */
mobileMenuBtn.addEventListener('click', () => {
    mobileMenuBtn.classList.toggle('active');
    navMenu.classList.toggle('active');
});

/**
 * Cerrar el menú móvil al hacer clic en un enlace
 */
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        mobileMenuBtn.classList.remove('active');
        navMenu.classList.remove('active');
    });
});

// ==================== SMOOTH SCROLLING ====================
/**
 * Scroll suave automático cuando se hace clic en enlaces internos
 * (ya que utilizamos scroll-behavior: smooth en CSS, 
 * pero lo mejoramos con JavaScript para mayor compatibilidad)
 */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const href = this.getAttribute('href');
        
        // Solo prevenir comportamiento por defecto si es un enlace de anclaje válido
        if (href !== '#' && document.querySelector(href)) {
            e.preventDefault();
            
            const target = document.querySelector(href);
            const agentBar = document.querySelector('.agent-bar');
            const header = document.querySelector('.header');
            const offset = (agentBar ? agentBar.offsetHeight : 0) + (header ? header.offsetHeight : 0) + 16;
            const offsetTop = target.offsetTop - offset; // Ajustar por la barra superior y el header fijo
            
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
        }
    });
});

// ==================== VALIDACIÓN DE FORMULARIO ====================
/**
 * Validar campo de nombre
 */
function validateName(name) {
    const nameError = document.getElementById('nameError');
    const nameInput = document.getElementById('name');
    
    if (name.trim().length < 2) {
        nameError.textContent = 'El nombre debe tener al menos 2 caracteres';
        nameInput.classList.add('error');
        return false;
    } else if (!/^[a-zA-ZáéíóúÁÉÍÓÚñÑ\s]+$/.test(name)) {
        nameError.textContent = 'El nombre solo debe contener letras y espacios';
        nameInput.classList.add('error');
        return false;
    } else {
        nameError.textContent = '';
        nameInput.classList.remove('error');
        return true;
    }
}

/**
 * Validar campo de correo electrónico
 */
function validateEmail(email) {
    const emailError = document.getElementById('emailError');
    const emailInput = document.getElementById('email');
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    
    if (!emailRegex.test(email)) {
        emailError.textContent = 'Por favor ingresa un correo válido';
        emailInput.classList.add('error');
        return false;
    } else {
        emailError.textContent = '';
        emailInput.classList.remove('error');
        return true;
    }
}

/**
 * Validar campo de mensaje
 */
function validateMessage(message) {
    const messageError = document.getElementById('messageError');
    const messageInput = document.getElementById('message');
    
    if (message.trim().length < 10) {
        messageError.textContent = 'El mensaje debe tener al menos 10 caracteres';
        messageInput.classList.add('error');
        return false;
    } else if (message.trim().length > 1000) {
        messageError.textContent = 'El mensaje no puede exceder 1000 caracteres';
        messageInput.classList.add('error');
        return false;
    } else {
        messageError.textContent = '';
        messageInput.classList.remove('error');
        return true;
    }
}

/**
 * Validar todos los campos del formulario
 */
function validateForm() {
    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const message = document.getElementById('message').value;
    
    const isNameValid = validateName(name);
    const isEmailValid = validateEmail(email);
    const isMessageValid = validateMessage(message);
    
    return isNameValid && isEmailValid && isMessageValid;
}

/**
 * Manejar el envío del formulario
 */
contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    // Validar formulario
    if (validateForm()) {
        // Mostrar mensaje de éxito
        const formSuccess = document.getElementById('formSuccess');
        formSuccess.style.display = 'block';
        
        // Limpiar el formulario
        contactForm.reset();
        
        // Limpiar errores
        document.querySelectorAll('.error-message').forEach(error => {
            error.textContent = '';
        });
        document.querySelectorAll('input, textarea').forEach(input => {
            input.classList.remove('error');
        });
        
        // Ocultar mensaje de éxito después de 5 segundos
        setTimeout(() => {
            formSuccess.style.display = 'none';
        }, 5000);
        
        // Simulación: Aquí normalmente se enviaría el formulario a un servidor
        console.log('Formulario enviado exitosamente:', {
            name: document.getElementById('name').value,
            email: document.getElementById('email').value,
            message: document.getElementById('message').value
        });
    }
});

/**
 * Validar en tiempo real mientras el usuario escribe
 */
document.getElementById('name').addEventListener('blur', (e) => {
    validateName(e.target.value);
});

document.getElementById('email').addEventListener('blur', (e) => {
    validateEmail(e.target.value);
});

document.getElementById('message').addEventListener('blur', (e) => {
    validateMessage(e.target.value);
});

// ==================== EFECTOS VISUALES ====================
/**
 * Agregar clase de animación cuando los elementos se hacen visibles
 */
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.animation = 'fadeIn 0.6s ease-out forwards';
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// Observar tarjetas de servicios y testimonios
document.querySelectorAll('.service-card, .testimonial-card, .stat').forEach(card => {
    observer.observe(card);
});

// ==================== EFECTOS DE HOVER EN BOTONES ====================
/**
 * Agregar efectos de ripple en botones
 */
document.querySelectorAll('.btn').forEach(button => {
    button.addEventListener('mouseenter', function() {
        // El efecto ya está definido en CSS con transform y box-shadow
    });
});

// ==================== HEADER STICKY ====================
/**
 * Cambiar estilo del header cuando se hace scroll
 */
let lastScroll = 0;

window.addEventListener('scroll', () => {
    const header = document.querySelector('.header');
    const currentScroll = window.pageYOffset;
    
    if (currentScroll > 50) {
        header.style.boxShadow = '0 8px 24px rgba(0, 0, 0, 0.12)';
        header.style.borderBottomColor = 'var(--border-color)';
    } else {
        header.style.boxShadow = 'none';
        header.style.borderBottomColor = 'transparent';
    }
    
    lastScroll = currentScroll;
});

// ==================== CONTADOR DE ESTADÍSTICAS ====================
/**
 * Animar números en la sección de estadísticas
 */
function animateCounter(element, finalValue, duration = 2000) {
    let currentValue = 0;
    const increment = finalValue / (duration / 16); // 60 FPS
    
    const counter = setInterval(() => {
        currentValue += increment;
        if (currentValue >= finalValue) {
            element.textContent = finalValue + (finalValue > 100 ? '+' : '');
            clearInterval(counter);
        } else {
            element.textContent = Math.floor(currentValue) + (Math.floor(currentValue) > 100 ? '+' : '');
        }
    }, 16);
}

// Observar la sección de estadísticas y animar al entrar en vista
const statsObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const statNumbers = entry.target.querySelectorAll('.stat-number');
            statNumbers.forEach(stat => {
                const value = parseInt(stat.textContent);
                animateCounter(stat, value);
            });
            statsObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.5 });

const statsSection = document.querySelector('.stats');
if (statsSection) {
    statsObserver.observe(statsSection);
}

// ==================== FUNCIONALIDADES ADICIONALES ====================
/**
 * Cerrar menú móvil cuando se hace clic fuera de él
 */
document.addEventListener('click', (e) => {
    if (!e.target.closest('.header')) {
        mobileMenuBtn.classList.remove('active');
        navMenu.classList.remove('active');
    }
});

/**
 * Agregar funcionalidad de teclado al menú
 */
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        mobileMenuBtn.classList.remove('active');
        navMenu.classList.remove('active');
    }
});

// ==================== INICIALIZACIÓN ====================
/**
 * Función de inicialización (ejecutada al cargar la página)
 */
function init() {
    console.log('Landing Page cargada correctamente');
    
    // Verificar soporte para algunas características
    if (!('IntersectionObserver' in window)) {
        console.warn('IntersectionObserver no es soportado en este navegador');
    }
}

// Ejecutar función de inicialización cuando el DOM esté listo
document.addEventListener('DOMContentLoaded', init);

// También ejecutar si el documento ya está completamente cargado
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
} else {
    init();
}
