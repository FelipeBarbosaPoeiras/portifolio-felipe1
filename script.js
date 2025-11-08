// Theme Toggle
const btntema = document.getElementById('btn-tema');
const themeIcon = btntema.querySelector('i');

// ve o tema setado ou de preferencia
function temasetado() {
    const darkThemeSelected = localStorage.getItem('darkMode') === 'true';
    const systemPrefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    
    if (darkThemeSelected || (!('darkMode' in localStorage) && systemPrefersDark)) {
        document.body.classList.add('dark-mode');
        themeIcon.classList.remove('fa-moon');
        themeIcon.classList.add('fa-sun');
    } else {
        document.body.classList.remove('dark-mode');
        themeIcon.classList.remove('fa-sun');
        themeIcon.classList.add('fa-moon');
    }
}

// muda o tema
btntema.addEventListener('click', () => {
    document.body.classList.toggle('dark-mode');
    
    if (document.body.classList.contains('dark-mode')) {
        themeIcon.classList.remove('fa-moon');
        themeIcon.classList.add('fa-sun');
        localStorage.setItem('darkMode', 'true');
    } else {
        themeIcon.classList.remove('fa-sun');
        themeIcon.classList.add('fa-moon');
        localStorage.setItem('darkMode', 'false');
    }
});

// Inicia o tema
temasetado();

// Mobile Menu tema
const mobileMenu = document.querySelector('.mobile-menu');
const nav = document.querySelector('nav ul');

if (mobileMenu) {
    mobileMenu.addEventListener('click', () => {
        nav.classList.toggle('active');
    });
}

// movimentação suave
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        
        const targetId = this.getAttribute('href');
        if (targetId === '#') return;
        
        const targetElement = document.querySelector(targetId);
        if (targetElement) {
            // Close mobile menu if open
            if (nav.classList.contains('active')) {
                nav.classList.remove('active');
            }
            
            window.scrollTo({
                top: targetElement.offsetTop - 80,
                behavior: 'smooth'
            });
        }
    });
});

// Ativa a linha baseado onde esta esta a pagina
function ativalinha() {
    const sections = document.querySelectorAll('.section, .area');
    const navLinks = document.querySelectorAll('.nav-link');
    
    let currentSection = '';
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop - 100;
        const sectionHeight = section.clientHeight;
        
        if (window.scrollY >= sectionTop && window.scrollY < sectionTop + sectionHeight) {
            currentSection = section.getAttribute('id');
        }
    });
    
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${currentSection}`) {
            link.classList.add('active');
        }
    });
}


window.addEventListener('scroll', ativalinha);

// Mascara
document.addEventListener('DOMContentLoaded', function() {
    const contactForm = document.getElementById('form-contato');
    
    if (contactForm) {
        // mascara Telefone
        const phoneInput = document.getElementById('phone');
        if (phoneInput) {
            phoneInput.addEventListener('input', function(e) {
                let value = e.target.value.replace(/\D/g, '');
                if (value.length > 11) value = value.substring(0, 11);
                
                if (value.length > 0) {
                    if (value.length <= 2) {
                        value = `(${value}`;
                    } else if (value.length <= 7) {
                        value = `(${value.substring(0,2)}) ${value.substring(2)}`;
                    } else {
                        value = `(${value.substring(0,2)}) ${value.substring(2,7)}-${value.substring(7)}`;
                    }
                }
                
                e.target.value = value;
            });
        }
        
        // mascara email
        const emailInput = document.getElementById('email');
        if (emailInput) {
            emailInput.addEventListener('blur', function() {
                const email = this.value;
                const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
                
                if (email && !emailRegex.test(email)) {
                    this.style.borderColor = '#e53e3e';
                    Mostarerro(this, 'Por favor, insira um email válido.');
                } else {
                    this.style.borderColor = '#e2e8f0';
                    Limpaerro(this);
                }
            });
        }
        
        // mandar form
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
          
            const name = document.getElementById('name').value;
            const email = document.getElementById('email').value;
            const phone = document.getElementById('phone').value;
            const message = document.getElementById('message').value;
            
            let isValid = true;
            
            if (!name) {
                Mostarerro(document.getElementById('name'), 'Por favor, insira seu nome.');
                isValid = false;
            }
            
            if (!email) {
                Mostarerro(document.getElementById('email'), 'Por favor, insira seu email.');
                isValid = false;
            } else {
                const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
                if (!emailRegex.test(email)) {
                    Mostarerro(document.getElementById('email'), 'Por favor, insira um email válido.');
                    isValid = false;
                }
            }
            
            if (!phone) {
                Mostarerro(document.getElementById('phone'), 'Por favor, insira seu telefone.');
                isValid = false;
            } else if (phone.replace(/\D/g, '').length < 10) {
                Mostarerro(document.getElementById('phone'), 'Por favor, insira um telefone válido.');
                isValid = false;
            }
            
            if (!message) {
                Mostarerro(document.getElementById('message'), 'Por favor, insira sua mensagem.');
                isValid = false;
            }
            
            if (isValid) {
               
                showModal('Mensagem Enviada!', 'Obrigado pelo seu contato. Responderei em breve.');
                contactForm.reset();
            }
        });
    }
    
    // Erro display 
    function Mostarerro(input, message) {
       Limpaerro(input);
        
        const error = document.createElement('div');
        error.className = 'error-message';
        error.style.color = '#e53e3e';
        error.style.fontSize = '0.875rem';
        error.style.marginTop = '5px';
        error.textContent = message;
        
        input.parentNode.appendChild(error);
        input.style.borderColor = '#e53e3e';
    }
    
    
    function Limpaerro(input) {
        const error = input.parentNode.querySelector('.error-message');
        if (error) {
            error.remove();
        }
        input.style.borderColor = '#e2e8f0';
    }
});

// Função modal
function showModal(title, content) {
    const modal = document.getElementById('modal-custom');
    const modalTitle = document.getElementById('titulo-modal');
    const modalContent = document.getElementById('conteudo-modal');
    
    if (modal && modalTitle && modalContent) {
        modalTitle.textContent = title;
        modalContent.textContent = content;
        modal.style.display = 'flex';
        

        const closeBtn = modal.querySelector('.fechar-modal');
        const closeModalBtn = modal.querySelector('#btnfechar');
        
        const closeModal = function() {
            modal.style.display = 'none';
        };
        
        closeBtn.onclick = closeModal;
        closeModalBtn.onclick = closeModal;
        
        // Fechar modal se clicar fora
        modal.onclick = function(e) {
            if (e.target === modal) {
                closeModal();
            }
        };
    }
}

function efeitoescrevendo() {
    const heroTitle = document.querySelector('.texto-inicio h1');
    
    if (heroTitle) {
        const text = heroTitle.textContent;
        heroTitle.textContent = '';
        heroTitle.style.borderRight = '2px solid ' + getComputedStyle(document.documentElement).getPropertyValue('--accent-color');
        
        let i = 0;
        const typeWriter = () => {
            if (i < text.length) {
                heroTitle.textContent += text.charAt(i);
                i++;
                setTimeout(typeWriter, 100);
            } else {
                setInterval(() => {
                    heroTitle.style.borderRightColor = heroTitle.style.borderRightColor === 'transparent' ? 
                        getComputedStyle(document.documentElement).getPropertyValue('--accent-color') : 'transparent';
                }, 500);
            }
        };
        
       
        setTimeout(typeWriter, 500);
    }
}


document.addEventListener('DOMContentLoaded', efeitoescrevendo);


function Scrollanimacao() {
    const animateElements = document.querySelectorAll('.quadrado-habilidades, .quadrado-projeto');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, { threshold: 0.1 });
    
    animateElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        el.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
        observer.observe(el);
    });
}


document.addEventListener('DOMContentLoaded', Scrollanimacao);


function initParallax() {
    const hero = document.querySelector('.inicio');
    if (hero) {
        window.addEventListener('scroll', () => {
            const scrolled = window.pageYOffset;
            const rate = scrolled * -0.5;
            hero.style.transform = `translateY(${rate}px)`;
        });
    }
}


document.addEventListener('DOMContentLoaded', initParallax);




document.addEventListener('DOMContentLoaded', projetomodal);


document.addEventListener('DOMContentLoaded', function() {
    temasetado();
    efeitoescrevendo();
    Scrollanimacao();
    initParallax();
    projetomodal();
   ativalinha();
});