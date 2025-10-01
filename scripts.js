document.addEventListener("DOMContentLoaded", () => {

    // --- Header Scroll Effect ---
    const header = document.getElementById("header");
    window.addEventListener("scroll", () => {
        if (window.scrollY > 50) {
            header.classList.add("scrolled");
        } else {
            header.classList.remove("scrolled");
        }
    });

    // --- Hamburger Menu for Mobile ---
    const hamburger = document.querySelector(".hamburger");
    const navMenu = document.querySelector(".nav-menu");
    hamburger.addEventListener("click", () => {
        hamburger.classList.toggle("active");
        navMenu.classList.toggle("active");
    });
    document.querySelectorAll(".nav-link").forEach(n => n.addEventListener("click", () => {
        hamburger.classList.remove("active");
        navMenu.classList.remove("active");
    }));


    // --- Hero Section Carousel ---
    const slides = document.querySelectorAll(".slide");
    const dots = document.querySelectorAll(".dot");
    let currentSlide = 0;
    let slideInterval = setInterval(nextSlide, 3000);

    function showSlide(index) {
        slides.forEach((slide, i) => {
            slide.classList.remove("active");
            dots[i].classList.remove("active");
        });
        slides[index].classList.add("active");
        dots[index].classList.add("active");
        currentSlide = index;
    }

    function nextSlide() {
        let newIndex = (currentSlide + 1) % slides.length;
        showSlide(newIndex);
    }

    dots.forEach(dot => {
        dot.addEventListener("click", () => {
            const slideIndex = parseInt(dot.getAttribute("data-slide"));
            showSlide(slideIndex);
            clearInterval(slideInterval); // Reset interval on manual click
            slideInterval = setInterval(nextSlide, 3000);
        });
    });

    // --- Form Validation ---
    const form = document.getElementById("booking-form");
    const nameInput = document.getElementById("name");
    const phoneInput = document.getElementById("phone");
    const messageInput = document.getElementById("message");
    const privacyCheckbox = document.getElementById("privacy-agree");
    const submitBtn = document.getElementById("submit-btn");

    const validationRules = {
        name: (value) => value.length >= 2 && value.length <= 4,
        phone: (value) => /^010\d{8}$/.test(value),
        message: (value) => value.length > 0,
        privacy: (checked) => checked
    };

    function validateForm() {
        const isNameValid = validationRules.name(nameInput.value.trim());
        const isPhoneValid = validationRules.phone(phoneInput.value.trim());
        const isMessageValid = validationRules.message(messageInput.value.trim());
        const isPrivacyChecked = validationRules.privacy(privacyCheckbox.checked);

        if (isNameValid && isPhoneValid && isMessageValid && isPrivacyChecked) {
            submitBtn.disabled = false;
        } else {
            submitBtn.disabled = true;
        }
    }

    function showError(inputElement) {
        inputElement.classList.add("error");
        setTimeout(() => {
            inputElement.classList.remove("error");
        }, 2000);
    }

    form.addEventListener("input", validateForm); // Validate on any input change

    form.addEventListener("submit", (e) => {
        e.preventDefault(); // Prevent actual submission for this example

        const isNameValid = validationRules.name(nameInput.value.trim());
        if (!isNameValid) return showError(nameInput);

        const isPhoneValid = validationRules.phone(phoneInput.value.trim());
        if (!isPhoneValid) return showError(phoneInput);
        
        const isMessageValid = validationRules.message(messageInput.value.trim());
        if (!isMessageValid) return showError(messageInput);
        
        const isPrivacyChecked = validationRules.privacy(privacyCheckbox.checked);
        if (!isPrivacyChecked) return showError(privacyCheckbox.parentElement); // Show error on wrapper

        if (isNameValid && isPhoneValid && isMessageValid && isPrivacyChecked) {
             alert("예약 문의가 성공적으로 접수되었습니다. 감사합니다.");
             form.reset();
             submitBtn.disabled = true;
        }
    });

    // Honeypot & Timestamp for basic spam protection
    const timestampField = form.querySelector('input[name="timestamp"]');
    timestampField.value = new Date().getTime();
});