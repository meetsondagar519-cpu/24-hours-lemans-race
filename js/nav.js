/* =====================================
   SHARED MOBILE NAVIGATION CONTROLLER
===================================== */

document.addEventListener("DOMContentLoaded", () => {
    const setupMenu = (btnSelector, panelSelector) => {
        const btn = document.querySelector(btnSelector);
        const panel = document.querySelector(panelSelector);
        if (!btn || !panel) return;

        const setIcon = (isOpen) => {
            const icon = btn.querySelector("i");
            if (icon) {
                icon.className = isOpen ? "fa-solid fa-xmark" : "fa-solid fa-bars";
            } else {
                btn.textContent = isOpen ? "✕" : "☰";
            }
        };

        const closeMenu = () => {
            if (!panel.classList.contains("active")) return;
            panel.classList.remove("active");
            btn.setAttribute("aria-expanded", "false");
            setIcon(false);
        };

        const toggleMenu = (e) => {
            e.stopPropagation();
            const isOpen = panel.classList.toggle("active");
            btn.setAttribute("aria-expanded", String(isOpen));
            setIcon(isOpen);
        };

        btn.addEventListener("click", toggleMenu);

        panel.querySelectorAll("a").forEach((link) => {
            link.addEventListener("click", closeMenu);
        });

        document.addEventListener("click", (e) => {
            if (!panel.classList.contains("active")) return;
            if (!panel.contains(e.target) && !btn.contains(e.target)) {
                closeMenu();
            }
        });

        document.addEventListener("keydown", (e) => {
            if (e.key === "Escape") closeMenu();
        });

        window.addEventListener("resize", () => {
            if (window.innerWidth > 960) closeMenu();
        }, { passive: true });
    };

    setupMenu("header > .navbar .menu-btn", "header > .navbar .nav-links");
    setupMenu(".header .portal-menu-btn", ".header .navbar");
});
