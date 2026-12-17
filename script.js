document.addEventListener("DOMContentLoaded", () => {
    // 1. Año dinámico en el footer
    const yearEl = document.getElementById("currentYear");
    if (yearEl) {
        yearEl.textContent = new Date().getFullYear();
    }

    // 2. Header sticky al hacer scroll
    const header = document.getElementById("header");
    const handleScroll = () => {
        if (window.scrollY > 50) {
            header.classList.add("scrolled");
        } else {
            header.classList.remove("scrolled");
        }
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();

    // 3. Menú móvil hamburguesa
    const navToggle = document.getElementById("navToggle");
    const navMenu = document.getElementById("navMenu");
    const navLinks = document.querySelectorAll(".nav-link");

    const closeMenu = () => {
        navMenu.classList.remove("open");
        navToggle.classList.remove("active");
        navToggle.setAttribute("aria-expanded", "false");
    };

    if (navToggle && navMenu) {
        navToggle.addEventListener("click", () => {
            const isOpen = navMenu.classList.toggle("open");
            navToggle.classList.toggle("active", isOpen);
            navToggle.setAttribute("aria-expanded", String(isOpen));
        });

        navLinks.forEach((link) => {
            link.addEventListener("click", closeMenu);
        });

        document.addEventListener("keydown", (e) => {
            if (e.key === "Escape") closeMenu();
        });
    }

    // 4. Resaltar enlace activo según la sección visible
    const sections = document.querySelectorAll("section[id]");
    const navObserver = new IntersectionObserver(
        (entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    const id = entry.target.getAttribute("id");
                    navLinks.forEach((link) => {
                        link.classList.toggle("active", link.getAttribute("href") === `#${id}`);
                    });
                }
            });
        },
        { rootMargin: "-45% 0px -45% 0px" }
    );
    sections.forEach((sec) => navObserver.observe(sec));

    // 5. Animación suave de aparición (Reveal)
    const revealEls = document.querySelectorAll(".reveal");
    const revealObserver = new IntersectionObserver(
        (entries, observer) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add("visible");
                    observer.unobserve(entry.target);
                }
            });
        },
        { threshold: 0.12 }
    );
    revealEls.forEach((el) => revealObserver.observe(el));

    // 6. Filtros de la galería
    const filterBtns = document.querySelectorAll(".filter-btn");
    const galleryItems = document.querySelectorAll(".gallery-item");

    filterBtns.forEach((btn) => {
        btn.addEventListener("click", () => {
            filterBtns.forEach((b) => b.classList.remove("active"));
            btn.classList.add("active");

            const filter = btn.dataset.filter;
            galleryItems.forEach((item) => {
                const match = filter === "all" || item.dataset.category === filter;
                item.classList.toggle("hidden", !match);
            });
        });
    });

    // 7. Lightbox para ampliar imágenes de la galería
    const lightbox = document.getElementById("lightbox");
    const lightboxImg = document.getElementById("lightboxImg");
    const lightboxCaption = document.getElementById("lightboxCaption");
    const lightboxClose = document.getElementById("lightboxClose");

    const closeLightbox = () => {
        lightbox.classList.remove("open");
        lightbox.setAttribute("aria-hidden", "true");
        lightboxImg.src = "";
    };

    galleryItems.forEach((item) => {
        item.addEventListener("click", () => {
            const img = item.querySelector("img");
            const title = item.querySelector("h4")?.textContent || "";
            lightboxImg.src = img.src;
            lightboxImg.alt = img.alt;
            lightboxCaption.textContent = title;
            lightbox.classList.add("open");
            lightbox.setAttribute("aria-hidden", "false");
        });
    });

    if (lightboxClose) {
        lightboxClose.addEventListener("click", closeLightbox);
    }
    if (lightbox) {
        lightbox.addEventListener("click", (e) => {
            if (e.target === lightbox) closeLightbox();
        });
        document.addEventListener("keydown", (e) => {
            if (e.key === "Escape" && lightbox.classList.contains("open")) {
                closeLightbox();
            }
        });
    }

    // 8. Formulario de cotización (WhatsApp y Correo)
    const quoteForm = document.getElementById("quoteForm");
    const sendEmailBtn = document.getElementById("sendEmailBtn");
    const formFeedback = document.getElementById("formFeedback");

    const PHONE_WHATSAPP = "525951069376";
    const BUSINESS_EMAIL = "banquetesandaluza@gmail.com";

    const getFormData = () => {
        return {
            nombre: document.getElementById("nombre").value.trim(),
            telefono: document.getElementById("telefono").value.trim(),
            email: document.getElementById("email").value.trim() || "No proporcionado",
            tipoEvento: document.getElementById("tipoEvento").value,
            fecha: document.getElementById("fecha").value,
            invitados: document.getElementById("invitados").value.trim(),
            mensaje: document.getElementById("mensaje").value.trim() || "Sin comentarios adicionales",
        };
    };

    const buildMessage = (d) =>
        `Hola Banquetes Andaluza, me gustaría solicitar una cotización:\n\n` +
        `• Nombre: ${d.nombre}\n` +
        `• Teléfono: ${d.telefono}\n` +
        `• Correo: ${d.email}\n` +
        `• Tipo de evento: ${d.tipoEvento}\n` +
        `• Fecha tentativa: ${d.fecha}\n` +
        `• Invitados aprox.: ${d.invitados}\n` +
        `• Detalles: ${d.mensaje}`;

    if (quoteForm) {
        quoteForm.addEventListener("submit", (e) => {
            e.preventDefault();
            if (!quoteForm.checkValidity()) {
                quoteForm.reportValidity();
                return;
            }
            const data = getFormData();
            const text = encodeURIComponent(buildMessage(data));
            const url = `https://wa.me/${PHONE_WHATSAPP}?text=${text}`;

            formFeedback.textContent = "Abriendo WhatsApp con los datos de tu cotización...";
            window.open(url, "_blank", "noopener,noreferrer");
        });
    }

    if (sendEmailBtn && quoteForm) {
        sendEmailBtn.addEventListener("click", () => {
            if (!quoteForm.checkValidity()) {
                quoteForm.reportValidity();
                return;
            }
            const data = getFormData();
            const subject = encodeURIComponent(`Cotización ${data.tipoEvento} - ${data.nombre}`);
            const body = encodeURIComponent(buildMessage(data));

            formFeedback.textContent = "Abriendo tu cliente de correo...";
            window.location.href = `mailto:${BUSINESS_EMAIL}?subject=${subject}&body=${body}`;
        });
    }
});