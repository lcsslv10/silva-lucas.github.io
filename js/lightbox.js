document.addEventListener("DOMContentLoaded", () => {
    const overlay = document.createElement("div");
    overlay.className = "lb-overlay";
    overlay.innerHTML = `
        <div class="lb-dialog" role="dialog" aria-modal="true">
            <div class="lb-top">
                <div>
                    <h3 class="lb-title" id="lb-title"></h3>
                    <p class="lb-subtitle" id="lb-subtitle"></p>
                </div>
                <button type="button" class="lb-close" id="lb-close" aria-label="Fermer">✕</button>
            </div>
            <div class="lb-media" id="lb-media"></div>
            <p class="lb-desc" id="lb-desc"></p>
        </div>
    `;
    document.body.appendChild(overlay);

    const titleEl = document.getElementById("lb-title");
    const subtitleEl = document.getElementById("lb-subtitle");
    const mediaEl = document.getElementById("lb-media");
    const descEl = document.getElementById("lb-desc");
    const closeBtn = document.getElementById("lb-close");

    let currentImages = [];
    let currentIndex = 0;

    const renderGallery = () => {
        if (!currentImages.length) return;
        const hasMultiple = currentImages.length > 1;
        mediaEl.innerHTML = `
            <img src="${currentImages[currentIndex]}" alt="${titleEl.textContent}">
            ${hasMultiple ? `
                <button type="button" class="lb-nav lb-prev" id="lb-prev" aria-label="Image précédente">‹</button>
                <button type="button" class="lb-nav lb-next" id="lb-next" aria-label="Image suivante">›</button>
                <span class="lb-counter">${currentIndex + 1} / ${currentImages.length}</span>
            ` : ""}
        `;

        if (hasMultiple) {
            document.getElementById("lb-prev").addEventListener("click", () => {
                currentIndex = (currentIndex - 1 + currentImages.length) % currentImages.length;
                renderGallery();
            });
            document.getElementById("lb-next").addEventListener("click", () => {
                currentIndex = (currentIndex + 1) % currentImages.length;
                renderGallery();
            });
        }
    };

    const openProject = (cardEl) => {
        const previewEl = cardEl.querySelector(".project-preview");
        const title = cardEl.querySelector(".project-title")?.textContent.trim() || "";
        const desc = cardEl.querySelector(".project-desc")?.textContent.trim() || "";
        const rawGallery = previewEl?.dataset.gallery || previewEl?.querySelector("img")?.getAttribute("src") || "";

        currentImages = rawGallery.split(",").map(s => s.trim()).filter(Boolean);
        currentIndex = 0;

        titleEl.textContent = title;
        subtitleEl.textContent = currentImages.length > 1 ? `${currentImages.length} aperçus disponibles` : "Aperçu du projet";
        descEl.textContent = desc;
        mediaEl.style.display = "flex";
        renderGallery();
        overlay.classList.add("open");
    };

    const openCert = (certEl) => {
        const title = certEl.dataset.certTitle || "";
        const issuer = certEl.dataset.certIssuer || "";
        const desc = certEl.dataset.certDesc || "";
        const img = certEl.dataset.certImg || "";

        currentImages = [];
        titleEl.textContent = title;
        subtitleEl.textContent = issuer;
        descEl.textContent = desc;

        if (img) {
            mediaEl.style.display = "flex";
            mediaEl.innerHTML = `<img src="${img}" alt="${title}">`;
        } else {
            mediaEl.style.display = "flex";
            mediaEl.innerHTML = `
                <div class="lb-cert-box">
                    <span class="certif-badge-target">${certEl.dataset.certStatus || "Objectif"}</span>
                    <strong style="font-size: 1.15rem;">${title}</strong>
                    <span style="color: var(--text-dim); font-size: 0.9rem;">${issuer}</span>
                </div>
            `;
        }
        overlay.classList.add("open");
    };

    const close = () => overlay.classList.remove("open");

    document.querySelectorAll(".project-card").forEach(card => {
        card.addEventListener("click", (e) => {
            if (e.target.closest("a, button")) return;
            openProject(card);
        });
    });

    document.querySelectorAll(".certif-clickable").forEach(el => {
        el.addEventListener("click", () => openCert(el));
        el.addEventListener("keydown", (e) => {
            if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                openCert(el);
            }
        });
    });

    closeBtn.addEventListener("click", close);
    overlay.addEventListener("click", (e) => {
        if (e.target === overlay) close();
    });

    document.addEventListener("keydown", (e) => {
        if (!overlay.classList.contains("open")) return;
        if (e.key === "Escape") close();
        if (e.key === "ArrowLeft" && currentImages.length > 1) {
            currentIndex = (currentIndex - 1 + currentImages.length) % currentImages.length;
            renderGallery();
        }
        if (e.key === "ArrowRight" && currentImages.length > 1) {
            currentIndex = (currentIndex + 1) % currentImages.length;
            renderGallery();
        }
    });

    let keyBuffer = "";
    document.addEventListener("keydown", (e) => {
        if (e.target.matches("input, textarea")) return;
        keyBuffer = (keyBuffer + e.key.toLowerCase()).slice(-4);
        if (keyBuffer === "sudo") {
            window.location.href = "terminal.html";
        }
    });

    document.querySelectorAll(".brand").forEach(brand => {
        brand.addEventListener("dblclick", (e) => {
            e.preventDefault();
            window.location.href = "terminal.html";
        });
    });
});