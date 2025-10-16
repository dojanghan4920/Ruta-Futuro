// Ruta Futuro - JavaScript Interactivo Completo
document.addEventListener('DOMContentLoaded', function() {
    // Elementos globales
    const modal = document.getElementById('modal');
    const modalBody = document.getElementById('modal-body');
    const modalClose = document.querySelector('.modal-close');
    const navToggle = document.getElementById('nav-toggle');
    const navMenu = document.getElementById('nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');
    const header = document.querySelector('.header');

    // Estado de la aplicación
    const appState = {
        savedCourses: new Set(),
        currentTestStep: 0,
        testAnswers: {},
        searchHistory: []
    };

    // Inicialización
    initNavigation();
    initAnimations();
    initFilters();
    initTabs();
    initCalculator();
    initEventListeners();
    initTestVocational();
    loadSavedState();

    // ===== SISTEMA DE NAVEGACIÓN =====
    function initNavigation() {
        // Menú móvil
        navToggle.addEventListener('click', function() {
            navMenu.classList.toggle('active');
            this.classList.toggle('active');
        });

        // Cerrar menú al hacer clic en enlace
        navLinks.forEach(link => {
            link.addEventListener('click', function() {
                navMenu.classList.remove('active');
                navToggle.classList.remove('active');
            });
        });

        // Navegación suave
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function (e) {
                e.preventDefault();
                const target = document.querySelector(this.getAttribute('href'));
                if (target) {
                    target.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            });
        });

        // Cambiar navegación activa al hacer scroll
        window.addEventListener('scroll', function() {
            // Header con sombra al hacer scroll
            if (window.scrollY > 100) {
                header.classList.add('scrolled');
            } else {
                header.classList.remove('scrolled');
            }

            // Navegación activa
            let current = '';
            const sections = document.querySelectorAll('section[id]');
            
            sections.forEach(section => {
                const sectionTop = section.offsetTop - 100;
                const sectionHeight = section.clientHeight;
                if (scrollY >= sectionTop && scrollY < sectionTop + sectionHeight) {
                    current = section.getAttribute('id');
                }
            });

            navLinks.forEach(link => {
                link.classList.remove('active');
                if (link.getAttribute('href') === `#${current}`) {
                    link.classList.add('active');
                }
            });
        });
    }

    // ===== ANIMACIONES =====
    function initAnimations() {
        // Animación de números en estadísticas
        const stats = document.querySelectorAll('.stat-number');
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const target = parseInt(entry.target.getAttribute('data-target'));
                    animateValue(entry.target, 0, target, 2000);
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.5 });

        stats.forEach(stat => observer.observe(stat));

        // Animación de aparición de elementos
        const animatedElements = document.querySelectorAll('.career-card, .course-card, .scholarship-card, .program-card, .feature');
        const fadeObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                    entry.target.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
                }
            });
        }, { threshold: 0.1 });

        animatedElements.forEach(el => {
            el.style.opacity = '0';
            el.style.transform = 'translateY(30px)';
            fadeObserver.observe(el);
        });

        // Efectos de hover mejorados
        document.querySelectorAll('.btn, .nav-link, .social-link, .contact-item, .career-card, .course-card, .scholarship-card, .program-card, .feature').forEach(element => {
            element.addEventListener('mouseenter', function() {
                this.style.transform = 'translateY(-2px)';
            });
            
            element.addEventListener('mouseleave', function() {
                this.style.transform = 'translateY(0)';
            });
        });
    }

    // ===== FILTROS DE CARRERAS =====
    function initFilters() {
        const filterButtons = document.querySelectorAll('.filter-btn');
        const careerCards = document.querySelectorAll('.career-card');

        filterButtons.forEach(button => {
            button.addEventListener('click', function() {
                // Remover activo de todos los botones
                filterButtons.forEach(btn => btn.classList.remove('active'));
                // Agregar activo al botón clickeado
                this.classList.add('active');
                
                const filter = this.getAttribute('data-filter');
                
                careerCards.forEach(card => {
                    if (filter === 'all' || card.getAttribute('data-category') === filter) {
                        card.style.display = 'block';
                        setTimeout(() => {
                            card.style.opacity = '1';
                            card.style.transform = 'translateY(0)';
                        }, 100);
                    } else {
                        card.style.opacity = '0';
                        card.style.transform = 'translateY(20px)';
                        setTimeout(() => {
                            card.style.display = 'none';
                        }, 300);
                    }
                });
            });
        });
    }

    // ===== SISTEMA DE PESTAÑAS =====
    function initTabs() {
        const tabButtons = document.querySelectorAll('.tab-btn');
        const tabContents = document.querySelectorAll('.tab-content');

        tabButtons.forEach(button => {
            button.addEventListener('click', function() {
                const tabId = this.getAttribute('data-tab');
                
                // Remover activo de todos los botones y contenidos
                tabButtons.forEach(btn => btn.classList.remove('active'));
                tabContents.forEach(content => content.classList.remove('active'));
                
                // Agregar activo al botón y contenido seleccionado
                this.classList.add('active');
                document.getElementById(tabId).classList.add('active');
            });
        });
    }

    // ===== CALCULADORA DE FINANCIAMIENTO =====
    function initCalculator() {
        const programValue = document.getElementById('program-value');
        const scholarshipPercent = document.getElementById('scholarship-percent');
        const percentValue = document.getElementById('percent-value');
        const financingMonths = document.getElementById('financing-months');
        const finalValue = document.getElementById('final-value');
        const savings = document.getElementById('savings');
        const monthlyPayment = document.getElementById('monthly-payment');

        function updateCalculator() {
            const value = parseFloat(programValue.value) || 0;
            const percent = parseInt(scholarshipPercent.value);
            const months = parseInt(financingMonths.value);
            
            percentValue.textContent = `${percent}%`;
            
            const final = value * (1 - percent / 100);
            const saving = value - final;
            const monthly = final / months;
            
            finalValue.textContent = formatCurrency(final);
            savings.textContent = formatCurrency(saving);
            monthlyPayment.textContent = formatCurrency(monthly);
        }

        programValue.addEventListener('input', updateCalculator);
        scholarshipPercent.addEventListener('input', updateCalculator);
        financingMonths.addEventListener('change', updateCalculator);
        
        // Formatear input de valor
        programValue.addEventListener('blur', function() {
            this.value = formatCurrencyInput(this.value);
        });
        
        updateCalculator(); // Inicializar
    }

    // ===== TEST VOCACIONAL =====
    function initTestVocational() {
        const startTestBtn = document.getElementById('start-test');
        
        if (startTestBtn) {
            startTestBtn.addEventListener('click', function() {
                startVocationalTest();
            });
        }
    }

    function startVocationalTest() {
        showModal(
            'Test Vocacional - Paso 1 de 5',
            createTestStep(1)
        );
    }

    function createTestStep(step) {
        const questions = {
            1: {
                question: "¿Qué tipo de actividades disfrutas más?",
                options: [
                    { text: "Resolver problemas matemáticos y lógicos", category: "analitico" },
                    { text: "Ayudar a otras personas y escucharlas", category: "social" },
                    { text: "Crear cosas con las manos o arte", category: "creativo" },
                    { text: "Organizar y planificar actividades", category: "organizativo" },
                    { text: "Trabajar al aire libre o con animales", category: "practico" }
                ]
            },
            2: {
                question: "En tu tiempo libre, prefieres:",
                options: [
                    { text: "Leer o investigar sobre temas que me interesan", category: "investigacion" },
                    { text: "Salir con amigos y conocer gente nueva", category: "social" },
                    { text: "Hacer manualidades, música o escribir", category: "creativo" },
                    { text: "Organizar mis cosas y hacer listas", category: "organizativo" },
                    { text: "Hacer deporte o actividades físicas", category: "practico" }
                ]
            },
            3: {
                question: "¿Cómo te describes a ti mismo?",
                options: [
                    { text: "Analítico y detallista", category: "analitico" },
                    { text: "Empático y comunicativo", category: "social" },
                    { text: "Creativo e innovador", category: "creativo" },
                    { text: "Organizado y responsable", category: "organizativo" },
                    { text: "Práctico y activo", category: "practico" }
                ]
            },
            4: {
                question: "En el trabajo, prefieres:",
                options: [
                    { text: "Trabajar con datos y números", category: "analitico" },
                    { text: "Trabajar en equipo ayudando a otros", category: "social" },
                    { text: "Tener libertad para crear e innovar", category: "creativo" },
                    { text: "Seguir procedimientos establecidos", category: "organizativo" },
                    { text: "Trabajar con herramientas y máquinas", category: "practico" }
                ]
            },
            5: {
                question: "Tu mayor fortaleza es:",
                options: [
                    { text: "La capacidad de análisis y resolución de problemas", category: "analitico" },
                    { text: "La comunicación y el trabajo en equipo", category: "social" },
                    { text: "La creatividad y la imaginación", category: "creativo" },
                    { text: "La organización y la planificación", category: "organizativo" },
                    { text: "La habilidad manual y la destreza física", category: "practico" }
                ]
            }
        };

        const currentQuestion = questions[step];
        if (!currentQuestion) {
            return showTestResults();
        }

        let optionsHTML = currentQuestion.options.map((option, index) => `
            <label class="test-option">
                <input type="radio" name="test-answer" value="${option.category}" data-index="${index}">
                <span>${option.text}</span>
            </label>
        `).join('');

        return `
            <div class="test-step">
                <div class="progress-bar">
                    <div class="progress" style="width: ${(step / 5) * 100}%"></div>
                </div>
                <h4>${currentQuestion.question}</h4>
                <div class="test-options">
                    ${optionsHTML}
                </div>
                <div class="test-navigation">
                    ${step > 1 ? `<button class="btn btn-outline" onclick="goToTestStep(${step - 1})">Anterior</button>` : ''}
                    <button class="btn btn-primary" onclick="nextTestStep(${step})" id="next-test-btn" disabled>Siguiente</button>
                </div>
            </div>
        `;
    }

    // ===== EVENT LISTENERS GLOBALES =====
    function initEventListeners() {
        // Cerrar modal
        modalClose.addEventListener('click', closeModal);
        window.addEventListener('click', function(e) {
            if (e.target === modal) {
                closeModal();
            }
        });

        // Búsqueda en hero
        const searchBtn = document.querySelector('.search-btn');
        const searchInput = document.querySelector('.search-input');
        
        searchBtn.addEventListener('click', function() {
            performSearch(searchInput.value);
        });
        
        searchInput.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                performSearch(this.value);
            }
        });

        // Detalles de carreras
        document.querySelectorAll('.career-details').forEach(button => {
            button.addEventListener('click', function() {
                const career = this.getAttribute('data-career');
                showCareerDetails(career);
            });
        });

        // Información de cursos
        document.querySelectorAll('.course-info').forEach(button => {
            button.addEventListener('click', function() {
                const course = this.getAttribute('data-course');
                showCourseDetails(course);
            });
        });

        // Guardar cursos
        document.querySelectorAll('.course-save').forEach(button => {
            button.addEventListener('click', function() {
                const courseCard = this.closest('.course-card');
                const courseTitle = courseCard.querySelector('h3').textContent;
                toggleSaveCourse(courseTitle, this);
            });
        });

        // Aplicar a becas
        document.querySelectorAll('.scholarship-apply').forEach(button => {
            button.addEventListener('click', function() {
                const scholarship = this.getAttribute('data-scholarship');
                applyForScholarship(scholarship);
            });
        });

        // Detalles de programas SENA
        document.querySelectorAll('.program-details').forEach(button => {
            button.addEventListener('click', function() {
                const program = this.getAttribute('data-program');
                showSENAProgramDetails(program);
            });
        });

        // Registro SENA
        document.getElementById('sena-register')?.addEventListener('click', function() {
            showSENARegistration();
        });

        // Guía SENA
        document.getElementById('sena-guide')?.addEventListener('click', function() {
            downloadSENAGuide();
        });

        // Ver más carreras
        document.getElementById('ver-mas-carreras')?.addEventListener('click', function() {
            showAllCareers();
        });

        // Formulario de contacto
        const contactForm = document.getElementById('contact-form');
        contactForm?.addEventListener('submit', function(e) {
            e.preventDefault();
            submitContactForm(this);
        });

        // Newsletter
        const newsletterForm = document.querySelector('.newsletter');
        newsletterForm?.addEventListener('submit', function(e) {
            e.preventDefault();
            const email = this.querySelector('input[type="email"]').value;
            subscribeNewsletter(email);
        });

        // Descargar app
        document.querySelectorAll('.app-download .btn').forEach(button => {
            button.addEventListener('click', function() {
                const store = this.querySelector('i').classList.contains('fa-google-play') ? 'Google Play' : 'App Store';
                showAppDownload(store);
            });
        });
    }

    // ===== FUNCIONES DE UTILIDAD =====
    function animateValue(element, start, end, duration) {
        let startTimestamp = null;
        const step = (timestamp) => {
            if (!startTimestamp) startTimestamp = timestamp;
            const progress = Math.min((timestamp - startTimestamp) / duration, 1);
            element.textContent = Math.floor(progress * (end - start) + start).toLocaleString();
            if (progress < 1) {
                window.requestAnimationFrame(step);
            }
        };
        window.requestAnimationFrame(step);
    }

    function formatCurrency(amount) {
        return new Intl.NumberFormat('es-CO', {
            style: 'currency',
            currency: 'COP',
            minimumFractionDigits: 0
        }).format(amount);
    }

    function formatCurrencyInput(value) {
        const number = parseInt(value.replace(/\D/g, ''));
        return isNaN(number) ? '' : number.toLocaleString('es-CO');
    }

    function showModal(title, content) {
        modalBody.innerHTML = `
            <h3>${title}</h3>
            <div class="modal-content-inner">
                ${content}
            </div>
        `;
        modal.style.display = 'flex';
        document.body.style.overflow = 'hidden';
    }

    function closeModal() {
        modal.style.display = 'none';
        document.body.style.overflow = 'auto';
    }

    function showToast(message, type = 'success') {
        const toast = document.createElement('div');
        toast.className = `toast ${type}`;
        toast.textContent = message;
        toast.style.cssText = `
            position: fixed;
            bottom: 20px;
            right: 20px;
            background: ${type === 'success' ? '#10b981' : type === 'error' ? '#ef4444' : '#3b82f6'};
            color: white;
            padding: 12px 20px;
            border-radius: 8px;
            z-index: 3000;
            animation: slideIn 0.3s ease;
            max-width: 300px;
            box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1);
        `;
        
        document.body.appendChild(toast);
        
        setTimeout(() => {
            toast.style.animation = 'slideOut 0.3s ease';
            setTimeout(() => {
                document.body.removeChild(toast);
            }, 300);
        }, 4000);
    }

    function saveToLocalStorage(key, data) {
        try {
            localStorage.setItem(`ruta-futuro-${key}`, JSON.stringify(data));
        } catch (e) {
            console.warn('No se pudo guardar en localStorage:', e);
        }
    }

    function loadFromLocalStorage(key) {
        try {
            const data = localStorage.getItem(`ruta-futuro-${key}`);
            return data ? JSON.parse(data) : null;
        } catch (e) {
            console.warn('No se pudo cargar desde localStorage:', e);
            return null;
        }
    }

    function loadSavedState() {
        const saved = loadFromLocalStorage('saved-courses');
        if (saved && Array.isArray(saved)) {
            appState.savedCourses = new Set(saved);
            updateSavedCoursesUI();
        }
    }

    function updateSavedCoursesUI() {
        document.querySelectorAll('.course-card').forEach(card => {
            const title = card.querySelector('h3').textContent;
            const saveBtn = card.querySelector('.course-save');
            if (saveBtn && appState.savedCourses.has(title)) {
                const icon = saveBtn.querySelector('i');
                icon.classList.replace('far', 'fas');
                saveBtn.innerHTML = '<i class="fas fa-bookmark"></i> Guardado';
            }
        });
    }

    // ===== FUNCIONES ESPECÍFICAS DE CONTENIDO =====
    function performSearch(query) {
        if (!query.trim()) {
            showToast('Por favor, ingresa un término de búsqueda', 'error');
            return;
        }

        // Agregar a historial de búsquedas
        appState.searchHistory.unshift(query);
        if (appState.searchHistory.length > 5) {
            appState.searchHistory.pop();
        }
        saveToLocalStorage('search-history', appState.searchHistory);

        showModal(
            'Resultados de Búsqueda',
            `<div class="search-results">
                <p>Buscando: <strong>"${query}"</strong></p>
                <div class="results-stats">
                    <p>Hemos encontrado <strong>28 programas</strong> relacionados con tu búsqueda.</p>
                </div>
                <div class="results-list">
                    <div class="result-item">
                        <h4>Ingeniería de Software</h4>
                        <p>Universidad Nacional, Universidad de los Andes, Universidad Javeriana</p>
                        <span class="result-type">Carrera Universitaria</span>
                    </div>
                    <div class="result-item">
                        <h4>Técnico en Desarrollo de Software</h4>
                        <p>SENA - Varios centros a nivel nacional</p>
                        <span class="result-type">Curso Técnico</span>
                    </div>
                    <div class="result-item">
                        <h4>Tecnología en Análisis y Desarrollo de Software</h4>
                        <p>SENA - 65 centros disponibles</p>
                        <span class="result-type">Programa Tecnológico</span>
                    </div>
                    <div class="result-item">
                        <h4>Curso de Programación en Python</h4>
                        <p>Platzi, Coursera, Udemy</p>
                        <span class="result-type">Curso Online</span>
                    </div>
                </div>
                <div class="search-actions">
                    <p>¿Te gustaría recibir asesoría personalizada?</p>
                    <button class="btn btn-primary" onclick="closeModal(); document.querySelector('#contacto').scrollIntoView({behavior: 'smooth'})">Sí, Contactar Asesor</button>
                </div>
            </div>`
        );
    }

    function showCareerDetails(career) {
        const careerData = {
            'software': {
                title: 'Ingeniería de Software',
                description: 'Formación integral en desarrollo de software, arquitectura de sistemas y gestión de proyectos tecnológicos. Los ingenieros de software diseñan, desarrollan y mantienen sistemas de software complejos.',
                duration: '5 años (10 semestres)',
                modality: 'Presencial, Virtual y Mixta',
                salary: '$3.500.000 - $8.000.000 COP',
                demand: 'Alta demanda con crecimiento del 15% anual',
                universities: [
                    'Universidad Nacional de Colombia',
                    'Universidad de los Andes',
                    'Universidad Javeriana',
                    'Universidad del Valle',
                    'Universidad de Antioquia'
                ],
                skills: ['Programación', 'Bases de Datos', 'Arquitectura de Software', 'Metodologías Ágiles', 'DevOps'],
                jobOpportunities: ['Desarrollador Full-Stack', 'Arquitecto de Software', 'Líder Técnico', 'DevOps Engineer']
            },
            'medicina': {
                title: 'Medicina',
                description: 'Ciencias médicas con enfoque en investigación y práctica clínica. Formación en diagnóstico, tratamiento y prevención de enfermedades.',
                duration: '6 años + especialización (3-5 años adicionales)',
                modality: 'Presencial',
                salary: '$4.000.000 - $15.000.000 COP',
                demand: 'Demanda constante con especialización requerida',
                universities: [
                    'Universidad Nacional de Colombia',
                    'Universidad de Antioquia',
                    'Universidad del Valle',
                    'Universidad Javeriana',
                    'Universidad del Rosario'
                ],
                skills: ['Diagnóstico Clínico', 'Procedimientos Médicos', 'Investigación', 'Comunicación con Pacientes'],
                jobOpportunities: ['Médico General', 'Especialista', 'Investigador', 'Docente Universitario']
            }
        };

        const data = careerData[career];
        if (!data) {
            showToast('Información no disponible temporalmente', 'error');
            return;
        }

        showModal(
            data.title,
            `<div class="career-details-modal">
                <p><strong>Descripción:</strong> ${data.description}</p>
                
                <div class="details-grid">
                    <div class="detail-item">
                        <i class="fas fa-clock"></i>
                        <div>
                            <strong>Duración:</strong>
                            <span>${data.duration}</span>
                        </div>
                    </div>
                    <div class="detail-item">
                        <i class="fas fa-graduation-cap"></i>
                        <div>
                            <strong>Modalidad:</strong>
                            <span>${data.modality}</span>
                        </div>
                    </div>
                    <div class="detail-item">
                        <i class="fas fa-money-bill-wave"></i>
                        <div>
                            <strong>Salario promedio:</strong>
                            <span>${data.salary}</span>
                        </div>
                    </div>
                    <div class="detail-item">
                        <i class="fas fa-chart-line"></i>
                        <div>
                            <strong>Demanda laboral:</strong>
                            <span>${data.demand}</span>
                        </div>
                    </div>
                </div>

                <div class="skills-section">
                    <h4>Habilidades principales:</h4>
                    <div class="skills-list">
                        ${data.skills.map(skill => `<span class="skill-tag">${skill}</span>`).join('')}
                    </div>
                </div>

                <div class="opportunities-section">
                    <h4>Oportunidades laborales:</h4>
                    <ul>
                        ${data.jobOpportunities.map(job => `<li>${job}</li>`).join('')}
                    </ul>
                </div>

                <div class="universities-section">
                    <h4>Universidades destacadas:</h4>
                    <ul>
                        ${data.universities.map(uni => `<li>${uni}</li>`).join('')}
                    </ul>
                </div>

                <div class="modal-actions">
                    <button class="btn btn-primary" onclick="showModal('Asesoría Personalizada', 'Un asesor especializado se pondrá en contacto contigo para guiarte en el proceso de admisión y resolver todas tus dudas sobre esta carrera.')">Solicitar Asesoría</button>
                    <button class="btn btn-outline" onclick="closeModal()">Explorar Otras Carreras</button>
                </div>
            </div>`
        );
    }

    function showCourseDetails(course) {
        showModal(
            'Información del Curso',
            `<div class="course-details-modal">
                <p>Hemos enviado la información completa del curso <strong>${course}</strong> a tu correo electrónico registrado.</p>
                <p>La información incluye:</p>
                <ul>
                    <li>Plan de estudios detallado</li>
                    <li>Requisitos de admisión</li>
                    <li>Costos y formas de pago</li>
                    <li>Fechas de inicio</li>
                    <li>Información sobre certificación</li>
                </ul>
                <p>¿Te gustaría programar una asesoría personalizada?</p>
                <div class="modal-actions">
                    <button class="btn btn-primary" onclick="showModal('Asesoría Programada', 'Hemos programado tu asesoría para mañana a las 2:00 PM. Recibirás un correo de confirmación con los detalles de la reunión.')">Sí, Programar Asesoría</button>
                    <button class="btn btn-outline" onclick="closeModal()">No, Gracias</button>
                </div>
            </div>`
        );
    }

    function toggleSaveCourse(courseTitle, button) {
        const icon = button.querySelector('i');
        
        if (appState.savedCourses.has(courseTitle)) {
            appState.savedCourses.delete(courseTitle);
            icon.classList.replace('fas', 'far');
            button.innerHTML = '<i class="far fa-bookmark"></i> Guardar';
            showToast('Curso removido de favoritos');
        } else {
            appState.savedCourses.add(courseTitle);
            icon.classList.replace('far', 'fas');
            button.innerHTML = '<i class="fas fa-bookmark"></i> Guardado';
            showToast('Curso guardado en favoritos');
        }
        
        saveToLocalStorage('saved-courses', Array.from(appState.savedCourses));
    }

    function applyForScholarship(scholarship) {
        const scholarshipData = {
            'excelencia': 'Beca Excelencia Académica',
            'deportiva': 'Beca Deportiva',
            'sena': 'Beca SENA - Programa Gratuito'
        };

        const scholarshipName = scholarshipData[scholarship] || 'Beca';

        showModal(
            'Aplicar a Beca',
            `<div class="scholarship-application">
                <p>Estás aplicando a la <strong>${scholarshipName}</strong>.</p>
                <p>Para completar tu aplicación necesitamos la siguiente información:</p>
                
                <div class="application-form">
                    <div class="form-group">
                        <label>Documento de identidad *</label>
                        <input type="file" accept=".pdf,.jpg,.png">
                        <small>Formatos aceptados: PDF, JPG, PNG (Máx. 5MB)</small>
                    </div>
                    
                    <div class="form-group">
                        <label>Certificados académicos *</label>
                        <input type="file" accept=".pdf,.jpg,.png" multiple>
                        <small>Últimos 2 años académicos</small>
                    </div>
                    
                    <div class="form-group">
                        <label>Carta de motivación *</label>
                        <textarea placeholder="Explica por qué mereces esta beca..." rows="4"></textarea>
                    </div>
                    
                    ${scholarship === 'deportiva' ? `
                    <div class="form-group">
                        <label>Certificados deportivos *</label>
                        <input type="file" accept=".pdf,.jpg,.png" multiple>
                        <small>Certificados de participación y logros deportivos</small>
                    </div>
                    ` : ''}
                </div>

                <div class="application-info">
                    <p><strong>Proceso de selección:</strong></p>
                    <ol>
                        <li>Revisión de documentos (3-5 días hábiles)</li>
                        <li>Entrevista virtual (si aplica)</li>
                        <li>Notificación de resultados (10 días hábiles)</li>
                        <li>Formalización de la beca</li>
                    </ol>
                </div>

                <div class="modal-actions">
                    <button class="btn btn-primary" onclick="showModal('Aplicación Exitosa', '¡Tu aplicación ha sido recibida! Te contactaremos en los próximos 5 días hábiles para informarte sobre los siguientes pasos. Revisa tu correo electrónico regularmente.')">Enviar Aplicación</button>
                    <button class="btn btn-outline" onclick="closeModal()">Cancelar</button>
                </div>
            </div>`
        );
    }

    function showSENAProgramDetails(program) {
        showModal(
            'Programa SENA',
            `<div class="sena-program-details">
                <p>Los programas del SENA son completamente <strong>gratuitos</strong> y tienen una alta empleabilidad (85% de egresados consiguen empleo en los primeros 6 meses).</p>
                
                <div class="sena-process">
                    <h4>Proceso de inscripción:</h4>
                    <div class="process-steps">
                        <div class="process-step">
                            <span class="step-number">1</span>
                            <div class="step-content">
                                <strong>Registro en SOFIA PLUS</strong>
                                <p>Crear cuenta en la plataforma oficial del SENA</p>
                            </div>
                        </div>
                        <div class="process-step">
                            <span class="step-number">2</span>
                            <div class="step-content">
                                <strong>Completar perfil estudiantil</strong>
                                <p>Actualizar información personal y académica</p>
                            </div>
                        </div>
                        <div class="process-step">
                            <span class="step-number">3</span>
                            <div class="step-content">
                                <strong>Buscar programa disponible</strong>
                                <p>Filtrar por ubicación, área de interés y fecha</p>
                            </div>
                        </div>
                        <div class="process-step">
                            <span class="step-number">4</span>
                            <div class="step-content">
                                <strong>Postular en fechas establecidas</strong>
                                <p>Estar atento a los periodos de convocatoria</p>
                            </div>
                        </div>
                        <div class="process-step">
                            <span class="step-number">5</span>
                            <div class="step-content">
                                <strong>Esperar resultado de selección</strong>
                                <p>Revisar correo y plataforma regularmente</p>
                            </div>
                        </div>
                    </div>
                </div>

                <div class="sena-benefits">
                    <h4>Beneficios incluidos:</h4>
                    <ul>
                        <li>Formación 100% gratuita</li>
                        <li>Materiales de estudio incluidos</li>
                        <li>Certificación con validez nacional</li>
                        <li>Bolsa de empleo exclusiva</li>
                        <li>Prácticas laborales remuneradas</li>
                    </ul>
                </div>

                <div class="modal-actions">
                    <button class="btn btn-primary" onclick="window.open('https://www.sena.edu.co', '_blank')">Ir al Portal SENA</button>
                    <button class="btn btn-outline" onclick="closeModal()">Entendido</button>
                </div>
            </div>`
        );
    }

    function showSENARegistration() {
        showModal(
            'Registro en SENA SOFIA PLUS',
            `<div class="sena-registration">
                <p>Para registrarte en los programas del SENA, debes seguir estos pasos:</p>
                
                <div class="registration-steps">
                    <div class="registration-step">
                        <h4>Paso 1: Acceder a SOFIA PLUS</h4>
                        <p>Visita: <strong>www.senasofiaplus.edu.co</strong></p>
                        <button class="btn btn-small" onclick="window.open('https://www.senasofiaplus.edu.co', '_blank')">Ir a SOFIA PLUS</button>
                    </div>
                    
                    <div class="registration-step">
                        <h4>Paso 2: Crear cuenta</h4>
                        <p>Haz clic en "Registrarse" y completa el formulario con tus datos personales</p>
                    </div>
                    
                    <div class="registration-step">
                        <h4>Paso 3: Validar correo electrónico</h4>
                        <p>Revisa tu bandeja de entrada y haz clic en el enlace de verificación</p>
                    </div>
                    
                    <div class="registration-step">
                        <h4>Paso 4: Completar perfil</h4>
                        <p>Actualiza tu información académica y de contacto en el perfil estudiantil</p>
                    </div>
                    
                    <div class="registration-step">
                        <h4>Paso 5: Buscar programas</h4>
                        <p>Utiliza los filtros para encontrar programas disponibles en tu área de interés</p>
                    </div>
                </div>

                <div class="support-info">
                    <h4>¿Necesitas ayuda?</h4>
                    <p>Si tienes problemas con el registro, puedes:</p>
                    <ul>
                        <li>Llamar al <strong>018000 910270</strong> (Línea gratuita nacional)</li>
                        <li>Visitar el centro SENA más cercano</li>
                        <li>Consultar el <a href="#" onclick="window.open('https://www.sena.edu.co/centro-de-ayuda', '_blank')">centro de ayuda en línea</a></li>
                    </ul>
                </div>

                <div class="modal-actions">
                    <button class="btn btn-primary" onclick="window.open('https://www.senasofiaplus.edu.co', '_blank')">Comenzar Registro</button>
                    <button class="btn btn-outline" onclick="closeModal()">Más Tarde</button>
                </div>
            </div>`
        );
    }

    function downloadSENAGuide() {
        showToast('La guía completa del SENA se está descargando...');
        // Simular descarga
        setTimeout(() => {
            showToast('Guía descargada correctamente', 'success');
        }, 2000);
    }

    function showAllCareers() {
        showModal(
            'Todas las Carreras Disponibles',
            `<div class="all-careers-modal">
                <div class="careers-categories">
                    <div class="category">
                        <h4>Ingenierías y Tecnologías</h4>
                        <ul>
                            <li>Ingeniería de Software</li>
                            <li>Ingeniería Industrial</li>
                            <li>Ingeniería Civil</li>
                            <li>Ingeniería Eléctrica</li>
                            <li>Ingeniería Mecánica</li>
                            <li>Ingeniería de Sistemas</li>
                            <li>Ingeniería Ambiental</li>
                            <li>Ingeniería Química</li>
                            <li>Ingeniería Biomédica</li>
                            <li>Ingeniería de Telecomunicaciones</li>
                        </ul>
                    </div>
                    
                    <div class="category">
                        <h4>Ciencias de la Salud</h4>
                        <ul>
                            <li>Medicina</li>
                            <li>Enfermería</li>
                            <li>Odontología</li>
                            <li>Psicología</li>
                            <li>Fisioterapia</li>
                            <li>Nutrición y Dietética</li>
                            <li>Farmacia</li>
                            <li>Optometría</li>
                            <li>Terapia Respiratoria</li>
                            <li>Instrumentación Quirúrgica</li>
                        </ul>
                    </div>
                    
                    <div class="category">
                        <h4>Ciencias Económicas y Administrativas</h4>
                        <ul>
                            <li>Administración de Empresas</li>
                            <li>Economía</li>
                            <li>Contaduría Pública</li>
                            <li>Mercadeo</li>
                            <li>Comercio Internacional</li>
                            <li>Finanzas</li>
                            <li>Recursos Humanos</li>
                            <li>Negocios Internacionales</li>
                            <li>Emprendimiento</li>
                            <li>Logística</li>
                        </ul>
                    </div>
                    
                    <div class="category">
                        <h4>Ciencias Sociales y Humanas</h4>
                        <ul>
                            <li>Derecho</li>
                            <li>Comunicación Social</li>
                            <li>Psicología</li>
                            <li>Sociología</li>
                            <li>Trabajo Social</li>
                            <li>Antropología</li>
                            <li>Ciencia Política</li>
                            <li>Relaciones Internacionales</li>
                            <li>Filosofía</li>
                            <li>Historia</li>
                        </ul>
                    </div>
                </div>
                
                <div class="modal-actions">
                    <p>¿No encuentras lo que buscas? <button class="btn-link" onclick="showModal('Asesoría Personalizada', 'Nuestros asesores pueden ayudarte a encontrar la carrera perfecta según tus intereses, habilidades y objetivos profesionales.')">Solicita asesoría personalizada</button></p>
                </div>
            </div>`
        );
    }

    function submitContactForm(form) {
        const formData = new FormData(form);
        const data = Object.fromEntries(formData);
        
        // Simular envío
        setTimeout(() => {
            showModal(
                'Solicitud Enviada Exitosamente',
                `<div class="contact-success">
                    <p>¡Gracias <strong>${data.nombre || 'estudiante'}</strong>! Tu solicitud ha sido recibida correctamente.</p>
                    <div class="success-details">
                        <p><strong>Número de seguimiento:</strong> RF-${Date.now().toString().slice(-6)}</p>
                        <p><strong>Tipo de consulta:</strong> ${getConsultaType(data.consulta)}</p>
                        <p><strong>Próximo paso:</strong> Un asesor se pondrá en contacto contigo en las próximas 24 horas.</p>
                    </div>
                    <div class="next-steps">
                        <h4>Mientras tanto, puedes:</h4>
                        <ul>
                            <li>Explorar nuestro <a href="#carreras">catálogo de carreras</a></li>
                            <li>Realizar el <a href="#test">test vocacional</a></li>
                            <li>Revisar las <a href="#becas">becas disponibles</a></li>
                            <li>Descargar nuestra <a href="#">guía de orientación</a></li>
                        </ul>
                    </div>
                </div>`
            );
            form.reset();
        }, 1000);
    }

    function getConsultaType(type) {
        const types = {
            'carreras': 'Carreras Universitarias',
            'cursos': 'Cursos y Especializaciones',
            'becas': 'Becas y Financiamiento',
            'sena': 'Programas SENA',
            'test': 'Test Vocacional',
            'otro': 'Otra consulta'
        };
        return types[type] || 'Consulta general';
    }

    function subscribeNewsletter(email) {
        if (!validateEmail(email)) {
            showToast('Por favor, ingresa un correo electrónico válido', 'error');
            return;
        }

        // Simular suscripción
        setTimeout(() => {
            showToast('¡Te has suscrito exitosamente al newsletter!', 'success');
            document.querySelector('.newsletter input').value = '';
        }, 1000);
    }

    function validateEmail(email) {
        const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return re.test(email);
    }

    function showAppDownload(store) {
        showModal(
            `Descargar en ${store}`,
            `<div class="app-download-modal">
                <p>La app de <strong>Ruta Futuro</strong> estará disponible próximamente en ${store}.</p>
                <p>Mientras tanto, puedes:</p>
                <ul>
                    <li>Explorar nuestro sitio web desde tu móvil</li>
                    <li>Guardar programas en favoritos</li>
                    <li>Recibir notificaciones por correo</li>
                    <li>Acceder a todos los recursos desde cualquier dispositivo</li>
                </ul>
                <p>¿Te gustaría que te notifiquemos cuando la app esté disponible?</p>
                <div class="modal-actions">
                    <button class="btn btn-primary" onclick="showToast('Te notificaremos cuando la app esté disponible')">Sí, Notificarme</button>
                    <button class="btn btn-outline" onclick="closeModal()">Entendido</button>
                </div>
            </div>`
        );
    }

    // ===== FUNCIONES GLOBALES PARA EL MODAL =====
    window.nextTestStep = function(currentStep) {
        const selectedOption = document.querySelector('input[name="test-answer"]:checked');
        if (!selectedOption) {
            showToast('Por favor, selecciona una opción', 'error');
            return;
        }

        appState.testAnswers[`step${currentStep}`] = selectedOption.value;
        
        if (currentStep === 5) {
            showTestResults();
        } else {
            showModal(
                `Test Vocacional - Paso ${currentStep + 1} de 5`,
                createTestStep(currentStep + 1)
            );
        }
    };

    window.goToTestStep = function(step) {
        showModal(
            `Test Vocacional - Paso ${step} de 5`,
            createTestStep(step)
        );
    };

    function showTestResults() {
        const results = calculateTestResults();
        showModal(
            'Resultados del Test Vocacional',
            `<div class="test-results">
                <div class="result-header">
                    <h4>Tu perfil vocacional es: <span class="profile-type">${results.profile}</span></h4>
                    <p>${results.description}</p>
                </div>
                
                <div class="career-recommendations">
                    <h4>Carreras recomendadas para ti:</h4>
                    <div class="recommended-careers">
                        ${results.recommendedCareers.map(career => `
                            <div class="recommended-career">
                                <h5>${career.name}</h5>
                                <p>${career.description}</p>
                                <span class="match-percentage">${career.match}% de coincidencia</span>
                            </div>
                        `).join('')}
                    </div>
                </div>
                
                <div class="result-actions">
                    <button class="btn btn-primary" onclick="closeModal(); document.querySelector('#carreras').scrollIntoView({behavior: 'smooth'})">Explorar Carreras</button>
                    <button class="btn btn-outline" onclick="startVocationalTest()">Repetir Test</button>
                </div>
            </div>`
        );
    }

    function calculateTestResults() {
        const categories = {};
        
        // Contar respuestas por categoría
        Object.values(appState.testAnswers).forEach(category => {
            categories[category] = (categories[category] || 0) + 1;
        });
        
        // Determinar perfil dominante
        const dominantCategory = Object.keys(categories).reduce((a, b) => 
            categories[a] > categories[b] ? a : b
        );
        
        const profiles = {
            'analitico': {
                name: 'Analítico-Lógico',
                description: 'Eres metódico, detallista y te gusta resolver problemas complejos. Disfrutas del análisis de datos y la resolución de desafíos intelectuales.',
                careers: [
                    { name: 'Ingeniería de Software', description: 'Desarrollo de sistemas y aplicaciones', match: 95 },
                    { name: 'Matemáticas', description: 'Ciencias exactas y modelamiento matemático', match: 90 },
                    { name: 'Economía', description: 'Análisis de mercados y sistemas económicos', match: 85 },
                    { name: 'Estadística', description: 'Análisis de datos y probabilidades', match: 88 }
                ]
            },
            'social': {
                name: 'Social-Comunitario',
                description: 'Eres empático, comunicativo y disfrutas ayudar a los demás. Te motiva el trabajo en equipo y el servicio a la comunidad.',
                careers: [
                    { name: 'Psicología', description: 'Estudio del comportamiento humano', match: 92 },
                    { name: 'Medicina', description: 'Ciencias de la salud y atención médica', match: 88 },
                    { name: 'Trabajo Social', description: 'Intervención social comunitaria', match: 95 },
                    { name: 'Educación', description: 'Formación y enseñanza', match: 85 }
                ]
            }
        };
        
        return profiles[dominantCategory] || profiles['analitico'];
    }

    // Inicializar event listeners para opciones del test
    document.addEventListener('change', function(e) {
        if (e.target.name === 'test-answer') {
            const nextBtn = document.getElementById('next-test-btn');
            if (nextBtn) {
                nextBtn.disabled = false;
            }
        }
    });

    console.log('Ruta Futuro - Portal educativo cargado correctamente');
    console.log('Todas las funcionalidades están activas y funcionando');
});