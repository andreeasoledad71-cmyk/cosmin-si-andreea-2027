
const envelope = document.getElementById("envelope");
const openButton = document.getElementById("openButton");
const intro = document.querySelector(".intro");
const invitation = document.getElementById("invitation");
const video = document.getElementById("weddingVideo");

let isOpening = false;

// DESCHIDEREA INVITATIEI

function openInvitation() {

    if (isOpening) return;

    isOpening = true;

    envelope.classList.add("open");

    openButton.textContent = "Se deschide...";
    openButton.disabled = true;
    openButton.setAttribute("aria-expanded", "true");

    // Pornim videoclipul cu sunet

    video.muted = false;
    video.volume = 0.3;

    video.play().catch(() => {
        video.controls = true;
    });

    // Animatia plicului

    setTimeout(() => {

        intro.classList.add("fade-out");

        setTimeout(() => {

            intro.hidden = true;
            invitation.hidden = false;

            window.scrollTo(0, 0);

            video.play().catch(() => {
                video.controls = true;
            });

        }, 800);

    }, 1800);

}

openButton.addEventListener("click", openInvitation);

envelope.addEventListener("click", openInvitation);


// NUMARATOAREA INVERSA

const weddingDate = new Date(
    "2027-07-31T00:00:00+03:00"
).getTime();

function updateCountdown() {

    const now = new Date().getTime();

    const distance = Math.max(0, weddingDate - now);

    const days = Math.floor(
        distance / (1000 * 60 * 60 * 24)
    );

    const hours = Math.floor(
        (distance / (1000 * 60 * 60)) % 24
    );

    const minutes = Math.floor(
        (distance / (1000 * 60)) % 60
    );

    const seconds = Math.floor(
        (distance / 1000) % 60
    );

    document.getElementById("days").textContent =
        String(days).padStart(2, "0");

    document.getElementById("hours").textContent =
        String(hours).padStart(2, "0");

    document.getElementById("minutes").textContent =
        String(minutes).padStart(2, "0");

    document.getElementById("seconds").textContent =
        String(seconds).padStart(2, "0");

}

updateCountdown();

setInterval(updateCountdown, 1000);



// CONTROLUL AUTOMAT AL SUNETULUI

const scrollDown = document.querySelector(".scroll-down");
const videoHero = document.querySelector(".video-hero");

let isLeavingVideo = false;

// Oprim sunetul la apasarea butonului

scrollDown.addEventListener("click", function (event) {

    event.preventDefault();

    isLeavingVideo = true;

    video.muted = true;

    document.getElementById("welcome").scrollIntoView({
        behavior: "smooth",
        block: "start"
    });

});


// Detectam vizibilitatea videoclipului

const videoObserver = new IntersectionObserver((entries) => {

    entries.forEach((entry) => {

        // Videoclipul nu mai este vizibil

        if (entry.intersectionRatio <= 0.2) {

            video.muted = true;

            isLeavingVideo = false;

        }

        // Invitatul revine la videoclip

        if (entry.intersectionRatio >= 0.8 &&
            !isLeavingVideo &&
            !invitation.hidden) {

            video.muted = false;

            video.play().catch(() => {
                video.controls = true;
            });

        }

    });

}, {
    threshold: [0, 0.2, 0.8, 1]
});

videoObserver.observe(videoHero);




// ANIMATIE SECTIUNE PARINTI SI NASI

const familySection = document.querySelector(".family-section");

if (familySection) {

    const familyElements = familySection.querySelectorAll(
        ".family-ornament, .family-intro, h2, .family-person, .family-ending"
    );

    const familyObserver = new IntersectionObserver((entries) => {

        entries.forEach((entry) => {

            if (entry.isIntersecting) {

                entry.target.classList.add("family-visible");

                familyObserver.unobserve(entry.target);

            }

        });

    }, {
        threshold: 0.15
    });

    familyElements.forEach((element) => {

        element.classList.add("family-reveal");

        familyObserver.observe(element);

    });

}



// =================================
// ANIMATIE PROGRAMUL NUNTII
// =================================

const scheduleSection = document.querySelector(".schedule-section");

if (scheduleSection && "IntersectionObserver" in window) {

    const scheduleElements = scheduleSection.querySelectorAll(
        ".schedule-date, h2, .schedule-ornament, .schedule-intro, .schedule-event, .schedule-line, .schedule-ending"
    );

    const scheduleObserver = new IntersectionObserver((entries) => {

        entries.forEach((entry) => {

            if (entry.isIntersecting) {

                entry.target.classList.add("schedule-visible");

                scheduleObserver.unobserve(entry.target);

            }

        });

    }, {
        threshold: 0.15
    });

    scheduleElements.forEach((element) => {

        element.classList.add("schedule-reveal");

        scheduleObserver.observe(element);

    });

}



// =================================
// GALERIE FOTO INTERACTIVA
// =================================

const galleryItems = document.querySelectorAll(".gallery-item");

const photoLightbox = document.getElementById("photoLightbox");
const lightboxImage = document.getElementById("lightboxImage");
const lightboxClose = document.getElementById("lightboxClose");
const lightboxPrev = document.getElementById("lightboxPrev");
const lightboxNext = document.getElementById("lightboxNext");
const lightboxCounter = document.getElementById("lightboxCounter");

let currentPhoto = 0;

// AFISAREA FOTOGRAFIEI

function showGalleryPhoto(index) {

    currentPhoto =
        (index + galleryItems.length) % galleryItems.length;

    const selectedPhoto =
        galleryItems[currentPhoto].querySelector("img");

    lightboxImage.src = selectedPhoto.src;
    lightboxImage.alt = selectedPhoto.alt;

    lightboxCounter.textContent =
        (currentPhoto + 1) + " / " + galleryItems.length;

}

// DESCHIDEREA GALERIEI

galleryItems.forEach((item, index) => {

    item.addEventListener("click", () => {

        showGalleryPhoto(index);

        photoLightbox.showModal();

        document.body.classList.add("gallery-open");

    });

});

// INCHIDEREA GALERIEI

lightboxClose.addEventListener("click", () => {

    photoLightbox.close();

});

photoLightbox.addEventListener("close", () => {

    document.body.classList.remove("gallery-open");

});

// FOTOGRAFIA ANTERIOARA

lightboxPrev.addEventListener("click", () => {

    showGalleryPhoto(currentPhoto - 1);

});

// FOTOGRAFIA URMATOARE

lightboxNext.addEventListener("click", () => {

    showGalleryPhoto(currentPhoto + 1);

});

// INCHIDERE LA APASAREA FUNDALULUI

photoLightbox.addEventListener("click", (event) => {

    if (event.target === photoLightbox) {

        photoLightbox.close();

    }

});

// CONTROL DIN TASTATURA

document.addEventListener("keydown", (event) => {

    if (!photoLightbox.open) return;

    if (event.key === "ArrowRight") {

        showGalleryPhoto(currentPhoto + 1);

    }

    if (event.key === "ArrowLeft") {

        showGalleryPhoto(currentPhoto - 1);

    }

});

// GLISARE PE TELEFON

let galleryTouchX = 0;
let galleryTouchY = 0;

lightboxImage.addEventListener("touchstart", (event) => {

    galleryTouchX = event.changedTouches[0].screenX;
    galleryTouchY = event.changedTouches[0].screenY;

}, { passive: true });

lightboxImage.addEventListener("touchend", (event) => {

    const differenceX =
        galleryTouchX - event.changedTouches[0].screenX;

    const differenceY =
        galleryTouchY - event.changedTouches[0].screenY;

    if (Math.abs(differenceX) > 50 &&
        Math.abs(differenceX) > Math.abs(differenceY)) {

        if (differenceX > 0) {

            showGalleryPhoto(currentPhoto + 1);

        } else {

            showGalleryPhoto(currentPhoto - 1);

        }

    }

}, { passive: true });


// =================================
// ANIMATII GALERIE LA DERULARE
// =================================

const gallerySection = document.querySelector(".gallery-section");

if (gallerySection && "IntersectionObserver" in window) {

    const galleryElements = gallerySection.querySelectorAll(
        ".gallery-subtitle, h2, .gallery-ornament, .gallery-intro, .gallery-item, .gallery-ending, .gallery-date"
    );

    const galleryObserver = new IntersectionObserver((entries) => {

        entries.forEach((entry) => {

            if (entry.isIntersecting) {

                entry.target.classList.add("gallery-visible");

                galleryObserver.unobserve(entry.target);

            }

        });

    }, {
        threshold: 0.15
    });

    galleryElements.forEach((element) => {

        element.classList.add("gallery-reveal");

        galleryObserver.observe(element);

    });

}


// =================================
// FORMULAR RSVP - CONFIRMARE PREZENTA
// =================================

const rsvpForm = document.getElementById("rsvpForm");
const rsvpGuestDetails = document.getElementById("rsvpGuestDetails");
const rsvpOtherMenu = document.getElementById("rsvpOtherMenu");
const rsvpMenuDetails = document.getElementById("menuDetails");
const rsvpSubmit = document.getElementById("rsvpSubmit");
const rsvpStatus = document.getElementById("rsvpStatus");
const rsvpSuccess = document.getElementById("rsvpSuccess");

// CONEXIUNE GOOGLE SHEETS

const rsvpScriptURL = "https://script.google.com/macros/s/AKfycbz294mMSl1gnP1dZGk2if9ZFBjD2fH4-omXqwcnwdyz6PHzrjCRZP2HimttvxMU5lWk/exec";

// TERMEN LIMITA CONFIRMARE

const rsvpDeadline = new Date("2027-07-02T00:00:00+03:00");

if (rsvpForm) {

    // AFISAREA CAMPURILOR

    function updateRsvpFields() {

        const attendance = rsvpForm.querySelector(
            'input[name="participare"]:checked'
        )?.value;

        const menu = rsvpForm.querySelector(
            'input[name="meniu"]:checked'
        )?.value;

        const attending = attendance === "Da";

        rsvpGuestDetails.hidden = !attending;

        rsvpGuestDetails.querySelectorAll(
            "input, textarea"
        ).forEach(field => {

            field.disabled = !attending;

        });

        const otherMenu =
            attending && menu === "Alte preferinte";

        rsvpOtherMenu.hidden = !otherMenu;

        rsvpMenuDetails.disabled = !otherMenu;
        rsvpMenuDetails.required = otherMenu;

        document.getElementById("rsvpAdults").required =
            attending;

        document.getElementById("rsvpChildren").required =
            attending;

    }

    rsvpForm.addEventListener("change", updateRsvpFields);

    updateRsvpFields();

    // VERIFICARE TERMEN LIMITA

    if (new Date() >= rsvpDeadline) {

        rsvpSubmit.disabled = true;

        rsvpSubmit.textContent = "Confirmări închise";

        rsvpStatus.textContent =
            "Perioada de confirmare s-a încheiat.";

    }

    // TRIMITERE CONFIRMARE

    rsvpForm.addEventListener("submit", async (event) => {

        event.preventDefault();

        if (new Date() >= rsvpDeadline) {

            rsvpStatus.textContent =
                "Perioada de confirmare s-a încheiat.";

            return;

        }

        rsvpSubmit.disabled = true;
        rsvpSubmit.textContent = "Se trimite...";
        rsvpStatus.textContent = "";

        try {

            const formData = new FormData(rsvpForm);

            if (formData.get("participare") === "Nu") {

                formData.set("adulti", "0");
                formData.set("copii", "0");
                formData.set("meniu", "");
                formData.set("preferinte", "");

            }

            const response = await fetch(rsvpScriptURL, {

                method: "POST",

                body: new URLSearchParams(formData),

                redirect: "follow"

            });

            if (!response.ok) {

                throw new Error("Eroare de conexiune.");

            }

            const result = await response.json();

            if (!result.success) {

                throw new Error(result.message);

            }

            // CONFIRMARE TRIMISA CU SUCCES

            rsvpForm.hidden = true;

            rsvpSuccess.hidden = false;

            rsvpSuccess.scrollIntoView({

                behavior: "smooth",

                block: "center"

            });

        } catch (error) {

            rsvpStatus.textContent =
                "Nu am putut verifica înregistrarea. Te rugăm să contactezi mirii înainte de a retrimite confirmarea.";

            rsvpSubmit.disabled = false;

            rsvpSubmit.textContent = "Trimite confirmarea";

        }

    });

}

// =================================
// FINAL FORMULAR RSVP
// =================================


// =================================
// ANIMATIE SECTIUNE FINALA
// =================================

const finalSection =
    document.querySelector(".final-section");

if (finalSection && "IntersectionObserver" in window) {

    const finalElements =
        finalSection.querySelectorAll(
            ".final-ornament, .final-subtitle, h2, .final-message, .final-love, .final-signature, .final-date, .back-to-top"
        );

    const finalObserver =
        new IntersectionObserver((entries) => {

            entries.forEach((entry) => {

                if (entry.isIntersecting) {

                    entry.target.classList.add(
                        "final-visible"
                    );

                    finalObserver.unobserve(
                        entry.target
                    );

                }

            });

        }, {
            threshold: 0.15
        });

    finalElements.forEach((element) => {

        element.classList.add("final-reveal");

        finalObserver.observe(element);

    });

}


// =================================
// BUTON INAPOI LA INCEPUT
// =================================

const backToTop =
    document.getElementById("backToTop");

if (backToTop) {

    backToTop.addEventListener("click", () => {

        window.scrollTo({
            top: 0,
            behavior: window.matchMedia(
                "(prefers-reduced-motion: reduce)"
            ).matches ? "auto" : "smooth"
        });

    });

}

// =================================
// OPRIRE MUZICA LA PARASIREA PAGINII
// =================================

function stopInvitationMusic() {

    video.muted = true;
    video.pause();

}

function resumeInvitationMusic() {

    if (document.hidden || invitation.hidden) return;

    const rect = videoHero.getBoundingClientRect();

    const visibleHeight = Math.max(
        0,
        Math.min(rect.bottom, window.innerHeight) -
        Math.max(rect.top, 0)
    );

    if (rect.height > 0 &&
        visibleHeight / rect.height >= 0.8 &&
        !isLeavingVideo) {

        video.muted = false;
        video.volume = 0.1;

        video.play().catch(() => {
            video.controls = true;
        });

    }

}

document.addEventListener("visibilitychange", () => {

    if (document.hidden) {

        stopInvitationMusic();

    } else {

        resumeInvitationMusic();

    }

});

window.addEventListener("pagehide", stopInvitationMusic);

window.addEventListener("pageshow", resumeInvitationMusic);