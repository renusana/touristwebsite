// Scrollbar dynamically first div section

function enableDragScroll(selector) {
    const slider = document.querySelector(selector);
    if (!slider) return;

    let isDown = false;
    let startX;
    let scrollLeft;

    slider.addEventListener('pointerdown', (e) => {
        isDown = true;
        slider.setPointerCapture(e.pointerId);
        startX = e.clientX;
        scrollLeft = slider.scrollLeft;
    });

    slider.addEventListener('pointermove', (e) => {
        if (!isDown) return;
        e.preventDefault();
        const walk = startX - e.clientX;
        slider.scrollLeft = scrollLeft + walk;
    });

    slider.addEventListener('pointerup', () => {
        isDown = false;
    });

    slider.addEventListener('pointerleave', () => {
        isDown = false;
    });
}

/* Enable for both sections */
enableDragScroll('.scroll-area');
enableDragScroll('.scroll-container');

// Sign up form validation - Register 

document.getElementById("registerForm").addEventListener("submit", function (e) {
    e.preventDefault();

    const name = document.getElementById("fullName").value.trim();
    const email = document.getElementById("emailMobile").value.trim();
    const password = document.getElementById("password").value.trim();

    const overlay = document.getElementById("signupOverlay");
    const overlayText = document.getElementById("signupOverlayText");

    if (name === "" || email === "" || password === "") {
        alert("Please fill all the fields");
        return;
    }

    // Fade out existing text
    overlay.classList.remove("opacity-100");
    overlay.classList.add("opacity-0");

    setTimeout(() => {
        // Change text
        overlayText.innerHTML = "Signup Successful <br> Welcome Back! Your Journey Continue With Us";

        // Fade in success text
        overlay.classList.remove("opacity-0");
        overlay.classList.add("opacity-100");
    }, 500);

    // Redirect after animation
    setTimeout(() => {
        window.location.href = "home.html";
    }, 2000);
});

// Login Form Validation

document.getElementById("loginForm").addEventListener("submit", function (e) {
    e.preventDefault();

    const email = document.getElementById("loginEmail").value.trim();
    const password = document.getElementById("loginPassword").value.trim();
    const overlay = document.getElementById("loginOverlay");
    const overlayText = document.getElementById("loginOverlayText");

    if (email === "" || password === "") {
        alert("Please fill all the fields");
        return;
    }

    // Fade out current text
    overlay.classList.remove("opacity-100");
    overlay.classList.add("opacity-0");

    setTimeout(() => {
        // Change text
        overlayText.innerHTML = "Login Successful <br> Welcome Back! Your Journey Continue With Us";

        // Fade in new text
        overlay.classList.remove("opacity-0");
        overlay.classList.add("opacity-100");
    }, 500);

    // Redirect after fade
    setTimeout(() => {
        window.location.href = "home.html";
    }, 2000);
});



