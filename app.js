// === 1. CONTROL DEL MODAL DE CONTACTO ===
const contactButton = document.getElementById('contactButton');
const contactModal = document.getElementById('contactModal');
const closeButton = document.getElementById('closeButton');

function toggleContact() {
    if (contactModal) {
        contactModal.classList.toggle('active');
    }
}

if (contactButton) contactButton.addEventListener('click', toggleContact);
if (closeButton) closeButton.addEventListener('click', toggleContact);

// Cerrar al hacer clic fuera de la tarjeta (Event Bubbling)
if (contactModal) {
    contactModal.addEventListener('click', (event) => {
        if (event.target === contactModal) {
            toggleContact();
        }
    });
}

// Cerrar con tecla Escape
document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && contactModal?.classList.contains('active')) {
        toggleContact();
    }
});

// === 2. COPIAR CORREO AL PORTAPAPELES ===
const copyEmailBtn = document.getElementById('copyEmailBtn');
const emailText = document.getElementById('emailText');
const copyBadge = document.getElementById('copyBadge');

if (copyEmailBtn && emailText && copyBadge) {
    copyEmailBtn.addEventListener('click', async () => {
        try {
            await navigator.clipboard.writeText(emailText.textContent);
            copyBadge.textContent = "¡Copiado!";
            setTimeout(() => {
                copyBadge.textContent = "Copiar";
            }, 2000);
        } catch (error) {
            copyBadge.textContent = "Error";
        }
    });
}

// === 3. VALIDACIÓN Y ENVÍO DEL FORMULARIO ===
const contactForm = document.getElementById('contactForm');
const formFeedback = document.getElementById('formFeedback');

function showFeedback(text, type) {
    if (!formFeedback) return;
    formFeedback.textContent = text;
    formFeedback.className = `form-feedback ${type}`;
}

if (contactForm) {
    contactForm.addEventListener('submit', (event) => {
        event.preventDefault();

        const name = document.getElementById('nameInput').value.trim();
        const email = document.getElementById('emailInput').value.trim();
        const subject = document.getElementById('subjectInput').value.trim();
        const message = document.getElementById('messageInput').value.trim();

        if (!name || !email || !subject || !message) {
            showFeedback("Por favor, completá todos los campos.", "error");
            return;
        }

        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            showFeedback("Ingresá un correo electrónico válido.", "error");
            return;
        }

        if (message.length < 10) {
            showFeedback("El mensaje debe tener al menos 10 caracteres.", "error");
            return;
        }

        const payload = { name, email, subject, message, fecha: new Date().toISOString() };
        console.log("Datos listos para enviar al servidor:", payload);

        showFeedback("¡Mensaje validado y enviado correctamente!", "success");
        contactForm.reset();

        setTimeout(() => {
            if (formFeedback) formFeedback.textContent = "";
            toggleContact();
        }, 1500);
    });
}

// === 4. SELECTOR DE TEMA (UNIFICADO) ===
const btonTheme = document.getElementById('changeTheme');
const root = document.documentElement;
const imageTheme = document.getElementById("imageTheme");

function applyTheme(theme) {
    root.setAttribute("data-theme", theme);
    if (imageTheme) {
        imageTheme.setAttribute(
            "src",
            theme === "dark" ? "./assets/icons-theme/moon.svg" : "./assets/icons-theme/sun.svg"
        );
    }
    localStorage.setItem("theme", theme);
}

const savedTheme = localStorage.getItem("theme");
if (savedTheme) {
    applyTheme(savedTheme);
}

if (btonTheme) {
    btonTheme.addEventListener("click", () => {
        const nextTheme = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
        applyTheme(nextTheme);
    });
}

// === 5. DATOS Y RENDERIZADO DE PROYECTOS ===
const proyectos = [
    {
        id: 1,
        categoria: "Ingeniería de Software",
        titulo: "Sistema Académico en C++",
        descripcion: "Arquitectura orientada a objetos implementando patrones de diseño, gestión dinámica de memoria y modelado previo completo en diagramas UML.",
        tecnologias: ["C++", "POO", "UML", "GitLab"],
        repoUrl: "https://github.com/AgustinAbad",
        demoUrl: null
    },
    {
        id: 2,
        categoria: "Desarrollo Full Stack",
        titulo: "Portfolio Personal & Arquitectura Web",
        descripcion: "Aplicación web responsiva construida desde cero sin frameworks. Implementa manipulación nativa del DOM, temas dinámicos persistentes y diseño modular.",
        tecnologias: ["JavaScript", "CSS3", "HTML5", "LocalStorage"],
        repoUrl: "https://github.com/AgustinAbad/Web-Learning",
        demoUrl: "#Inicio"
    }
];

const containerProjects = document.getElementById("project-container");

if (containerProjects) {
    proyectos.forEach((proyecto) => {
        const article = document.createElement("article");
        article.classList.add("project");

        const header = document.createElement("div");
        header.classList.add("project-header");

        const category = document.createElement("span");
        category.classList.add("project-category");
        category.textContent = proyecto.categoria;

        const linksContainer = document.createElement("div");
        linksContainer.classList.add("project-links");

        if (proyecto.repoUrl) {
            const repoLink = document.createElement("a");
            repoLink.href = proyecto.repoUrl;
            repoLink.target = "_blank";
            repoLink.rel = "noopener noreferrer";
            repoLink.textContent = "Código ↗";
            linksContainer.append(repoLink);
        }

        if (proyecto.demoUrl) {
            const demoLink = document.createElement("a");
            demoLink.href = proyecto.demoUrl;
            demoLink.textContent = "Demo ↗";
            linksContainer.append(demoLink);
        }

        header.append(category, linksContainer);

        const body = document.createElement("div");
        body.classList.add("project-body");

        const titulo = document.createElement("h3");
        titulo.textContent = proyecto.titulo;

        const descripcion = document.createElement("p");
        descripcion.textContent = proyecto.descripcion;

        body.append(titulo, descripcion);

        const tagsList = document.createElement("ul");
        tagsList.classList.add("project-tags");

        proyecto.tecnologias.forEach((tech) => {
            const tag = document.createElement("li");
            tag.textContent = tech;
            tagsList.append(tag);
        });

        article.append(header, body, tagsList);
        containerProjects.append(article);
    });
}

// === 6. DATOS Y RENDERIZADO DE HABILIDADES ===
const stacks = [
    {
        containerId: "tecnologias",
        items: ["JavaScript", "CSS", "HTML", "React", "Next.js", "Node.js"]
    },
    {
        containerId: "herramientas",
        items: ["Docker", "Git/GitHub", "Linux / Arch"]
    },
    {
        containerId: "habilidades",
        items: ["Inglés", "Trabajo en equipo", "Rápido aprendizaje"]
    }
];

stacks.forEach(({ containerId, items }) => {
    const container = document.getElementById(containerId);
    if (!container) return;

    const ul = document.createElement("ul");
    ul.classList.add("listCard");

    items.forEach((tech) => {
        const li = document.createElement("li");
        li.textContent = tech;
        ul.append(li);
    });

    container.append(ul);
});

// === 7. SCROLL SPY UNIFICADO (Nav + Indicador Lateral) ===
const mainSections = Array.from(document.querySelectorAll("main section[id]"));
const navLinks = document.querySelectorAll(".nav-links a[href^='#']");
const scrollDots = Array.from(document.querySelectorAll(".iconScroll"));

function syncNavigation(activeIndex) {
    const activeId = mainSections[activeIndex]?.getAttribute("id");

    // 1. Actualizar enlace activo en el header (<nav>)
    navLinks.forEach((link) => {
        link.classList.toggle("active-link", link.getAttribute("href") === `#${activeId}`);
    });

    // 2. Actualizar crecimiento por proximidad en .scrollSide
    scrollDots.forEach((dot, index) => {
        dot.classList.remove("active", "near");
        const distance = Math.abs(index - activeIndex);

        if (distance === 0) {
            dot.classList.add("active");
        } else if (distance === 1) {
            dot.classList.add("near");
        }
    });
}

const pageObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            const activeIndex = mainSections.indexOf(entry.target);
            if (activeIndex !== -1) {
                syncNavigation(activeIndex);
            }
        }
    });
}, { threshold: 0.35 });

mainSections.forEach((section) => pageObserver.observe(section));

scrollDots.forEach((dot, index) => {
    dot.addEventListener("click", () => {
        mainSections[index]?.scrollIntoView({ behavior: "smooth" });
    });
});

// === 8. AÑO DINÁMICO EN EL FOOTER ===
const currentYearEl = document.getElementById("currentYear");
if (currentYearEl) {
    currentYearEl.textContent = new Date().getFullYear();
}