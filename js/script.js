
// ==========================================
// MY DIGITAL JOURNEY
// INTERACTIVE E-PORTFOLIO JAVASCRIPT
// ==========================================


// 1. ELEMENTS
const menuToggle = document.getElementById("menuToggle");
const navMenu = document.getElementById("navMenu");

const pageSections = document.querySelectorAll(".page-section");
const navLinks = document.querySelectorAll("#navMenu a");


// 2. INTERACTIVE PAGE NAVIGATION

function showPage(pageId) {

    // Hide all pages
    pageSections.forEach(section => {
        section.classList.remove("active-page");
    });

    // Show selected page
    const selectedPage = document.getElementById(pageId);

    if (!selectedPage || !selectedPage.classList.contains("page-section")) {
        return;
    }

    selectedPage.classList.add("active-page");

    // Update active navigation link
    navLinks.forEach(link => {
        link.classList.remove("active");

        if (link.getAttribute("href") === "#" + pageId) {
            link.classList.add("active");
        }
    });

    // Close mobile menu
    navMenu.classList.remove("open");
    menuToggle.textContent = "☰";

    // Start the new page from the top
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}


// 3. NAVIGATION MENU CLICK

navLinks.forEach(link => {

    link.addEventListener("click", event => {

        event.preventDefault();

        const pageId = link.getAttribute("href").substring(1);

        showPage(pageId);

        // Update URL without reloading
        history.replaceState(null, "", "#" + pageId);

    });

});


// 4. LOGO CLICK - RETURN TO HOME

document.querySelectorAll(".logo, .footer-logo").forEach(link => {

    link.addEventListener("click", event => {

        event.preventDefault();

        showPage("home");

        history.replaceState(null, "", "#home");

    });

});


// 5. OTHER INTERNAL LINKS
// Example: Explore My Journey and My Career Goal buttons

document.querySelectorAll('a[href^="#"]').forEach(link => {

    if (
        !link.closest("#navMenu") &&
        !link.classList.contains("logo") &&
        !link.classList.contains("footer-logo")
    ) {

        link.addEventListener("click", event => {

            const pageId = link.getAttribute("href").substring(1);

            const targetPage = document.getElementById(pageId);

            if (targetPage && targetPage.classList.contains("page-section")) {

                event.preventDefault();

                showPage(pageId);

                history.replaceState(null, "", "#" + pageId);

            }

        });

    }

});


// 6. MOBILE NAVIGATION

menuToggle.addEventListener("click", () => {

    navMenu.classList.toggle("open");

    menuToggle.textContent =
        navMenu.classList.contains("open") ? "×" : "☰";

});


// 7. CAREER DETAIL MODAL

const careerButtons = document.querySelectorAll(".career-detail");

const careerModal = document.getElementById("careerModal");

const modalClose = document.getElementById("modalClose");


careerButtons.forEach(button => {

    button.addEventListener("click", () => {

        document.getElementById("modalTitle").textContent =
            button.dataset.title;

        document.getElementById("modalDescription").textContent =
            button.dataset.description;

        document.getElementById("modalSkills").textContent =
            button.dataset.skills;

        document.getElementById("modalQualification").textContent =
            button.dataset.qualification;

        careerModal.classList.add("show");

        document.body.style.overflow = "hidden";

    });

});


// Close modal function

function closeModal() {

    careerModal.classList.remove("show");

    document.body.style.overflow = "";

}


// Close using close button

modalClose.addEventListener("click", closeModal);


// Close when clicking outside modal

careerModal.addEventListener("click", event => {

    if (event.target === careerModal) {

        closeModal();

    }

});


// Close modal using Escape key

document.addEventListener("keydown", event => {

    if (event.key === "Escape") {

        closeModal();

    }

});


// 8. INITIAL PAGE
// Open the correct page when website starts

const initialPage = window.location.hash.substring(1);

const initialTarget = document.getElementById(initialPage);

if (
    initialTarget &&
    initialTarget.classList.contains("page-section")
) {

    showPage(initialPage);

} else {

    showPage("home");

    history.replaceState(null, "", "#home");

}


// ==========================================
// END OF JAVASCRIPT
// ==========================================
