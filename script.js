/* == My Portfolio JavaScript == */

// Toggle mobile navigation menu
function toggleMenu() {
    const navList = document.querySelector("nav ul");
    navList.classList.toggle("active");
}

/* == SMOOTH SCROLLING == */

document.querySelectorAll('nav a[href^="#"]').forEach(link => {
    link.addEventListener("click", function (e) {
        e.preventDefault();

        const targetId = this.getAttribute("href");
        const targetSection = document.querySelector(targetId);

        if (targetSection) {
            targetSection.scrollIntoView({
                behavior: "smooth"
            });
        }
    });
});

/* == PROJECT FILTERING == */

function filterProjects(category) {
    const projects = document.querySelectorAll("#projects article");

    projects.forEach(project => {
        if (category === "all" || project.dataset.category === category) {
            project.style.display = "flex";
        } else {
            project.style.display = "none";
        }
    });
}

/* == PROJECT IMAGE LIGHTBOX == */

const images = document.querySelectorAll("#projects img");

// Create modal elements
const modal = document.createElement("div");
modal.style.cssText = `
    position: fixed;
    inset: 0;
    background: rgba(0,0,0,0.8);
    display: none;
    align-items: center;
    justify-content: center;
    z-index: 1000;
`;

const modalImg = document.createElement("img");
modalImg.style.cssText = `
    max-width: 90%;
    max-height: 90%;
    border-radius: 8px;
`;

modal.appendChild(modalImg);
document.body.appendChild(modal);

// Open modal
images.forEach(img => {
    img.addEventListener("click", () => {
        modal.style.display = "flex";
        modalImg.src = img.src;
        modalImg.alt = img.alt;
    });
});

// Close modal on click
modal.addEventListener("click", () => {
    modal.style.display = "none";
});

/* == CONTACT FORM VALIDATION== */

const form = document.querySelector("#contact form");

if (form) {
    const nameInput = form.querySelector("#name");
    const emailInput = form.querySelector("#email");
    const messageInput = form.querySelector("#message");

    form.addEventListener("submit", function (e) {
        e.preventDefault();

        let isValid = true;

        // Name validation
        if (nameInput.value.trim() === "") {
            showError(nameInput, "Name is required");
            isValid = false;
        } else {
            clearError(nameInput);
        }

        // Email validation
        if (!validateEmail(emailInput.value)) {
            showError(emailInput, "Enter a valid email address");
            isValid = false;
        } else {
            clearError(emailInput);
        }

        // Message validation
        if (messageInput.value.trim() === "") {
            showError(messageInput, "Message cannot be empty");
            isValid = false;
        } else {
            clearError(messageInput);
        }

        if (isValid) {
            alert("Message sent successfully!");
            form.reset();
        }
    });
}

/* == REAL-TIME FEEDBACK == */

function showError(input, message) {
    let error = input.nextElementSibling;

    if (!error || !error.classList.contains("error")) {
        error = document.createElement("small");
        error.className = "error";
        error.style.color = "#dc2626";
        input.after(error);
    }

    error.textContent = message;
}

function clearError(input) {
    const error = input.nextElementSibling;
    if (error && error.classList.contains("error")) {
        error.remove();
    }
}

/* == HELPER FUNCTIONS== */

function validateEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

