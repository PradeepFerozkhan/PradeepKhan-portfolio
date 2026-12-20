        const nav = document.querySelector(".nav");
        const menuButton = document.querySelector(".menu-button");
        const navLinks = document.querySelector(".nav-links");
        const links = [...document.querySelectorAll(".nav-links a")];
        const sections = [...document.querySelectorAll("header[id], section[id]")];
        const typedRole = document.querySelector(".typing-text");

        if (typedRole && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
            const roleText = typedRole.dataset.typingText;
            let typedCharacters = 0;
            typedRole.textContent = "";

            const typeNextCharacter = () => {
                typedCharacters += 1;
                typedRole.textContent = roleText.slice(0, typedCharacters);

                if (typedCharacters < roleText.length) {
                    window.setTimeout(typeNextCharacter, 68);
                }
            };

            window.setTimeout(typeNextCharacter, 350);
        }

        menuButton.addEventListener("click", () => {
            const isOpen = navLinks.classList.toggle("open");
            menuButton.setAttribute("aria-expanded", String(isOpen));
            document.body.classList.toggle("menu-open", isOpen);
        });

        links.forEach((link) => {
            link.addEventListener("click", () => {
                navLinks.classList.remove("open");
                menuButton.setAttribute("aria-expanded", "false");
                document.body.classList.remove("menu-open");
            });
        });

        const updateNav = () => {
            nav.classList.toggle("scrolled", window.scrollY > 20);

            let current = "home";
            sections.forEach((section) => {
                if (window.scrollY >= section.offsetTop - 180) {
                    current = section.id;
                }
            });

            links.forEach((link) => {
                link.classList.toggle("active", link.getAttribute("href") === "#" + current);
            });
        };

        window.addEventListener("scroll", updateNav, { passive: true });
        updateNav();

        const revealObserver = new IntersectionObserver((entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add("visible");
                    revealObserver.unobserve(entry.target);
                }
            });
        }, { threshold: 0.12 });

        document.querySelectorAll(".reveal").forEach((element, index) => {
            element.style.transitionDelay = `${Math.min(index % 4, 3) * 70}ms`;
            revealObserver.observe(element);
        });

        document.getElementById("year").textContent = new Date().getFullYear();
