// =================== HOME PAGE CAROUSEL ===================

let currentSlide = 0;
const slides = document.querySelectorAll('.carousel-slide');

/**
 * Displays the slide at the given index and hides others
 * @param {number} index - The index of the slide to show
 */
function showSlide(index) {
    slides.forEach((slide, i) => {
        slide.style.opacity = i === index ? 1 : 0;
    });
}

/** Moves to the next slide in the carousel */
function nextSlide() {
    currentSlide = (currentSlide + 1) % slides.length;
    showSlide(currentSlide);
}

/** Moves to the previous slide in the carousel */
function prevSlide() {
    currentSlide = (currentSlide - 1 + slides.length) % slides.length;
    showSlide(currentSlide);
}

// Automatically change slides every 5 seconds
setInterval(nextSlide, 5000);

// Show the first slide initially
showSlide(currentSlide);

// =================== NAVIGATION BAR ===================

/**
 * Adds/removes scrolled class to header based on scroll position
 */
window.addEventListener('scroll', function () {
    const header = document.getElementById('stickHeader');
    if (window.scrollY > 200) {
        header.classList.add('scrolled');
    } else {
        header.classList.remove('scrolled');
    }
});

// =================== HOME PAGE LOGO ANIMATION ===================

/**
 * Text rewriting animation for the logo
 */
document.addEventListener('DOMContentLoaded', function () {
    const textElement = document.querySelector('.typing-text');
    const originalText = "inkflowlife";
    const variations = [
        " Inkflowlife shares...!!!",
        " Explore faith...!!!",
        " Discover duas...!!!",
        originalText
    ];

    let currentVariation = 0;
    let isDeleting = false;
    let currentText = "";
    let typingSpeed = 100;
    let pauseBetween = 2000;

    /** Handles the typing animation effect */
    function typeWriter() {
        const targetText = variations[currentVariation];

        if (isDeleting) {
            currentText = targetText.substring(0, currentText.length - 1);
        } else {
            currentText = targetText.substring(0, currentText.length + 1);
        }

        textElement.textContent = currentText;

        if (!isDeleting && currentText === targetText) {
            setTimeout(() => {
                isDeleting = true;
                typingSpeed = 50;
                typeWriter();
            }, pauseBetween);
        } else if (isDeleting && currentText === "") {
            isDeleting = false;
            currentVariation = (currentVariation + 1) % variations.length;
            typingSpeed = 100;
            setTimeout(typeWriter, 500);
        } else {
            setTimeout(typeWriter, typingSpeed);
        }
    }

    setTimeout(typeWriter, 1000);
});

// =================== STICKY NAVBAR ===================

/**
 * Makes navbar sticky when scrolling past header
 */
window.addEventListener('scroll', function () {
    const navbar = document.querySelector('.daraz-navbar');
    const header = document.querySelector('.header-content');
    const scrollPosition = window.scrollY;

    if (scrollPosition > header.offsetHeight) {
        navbar.classList.add('sticky-nav');
        document.body.style.paddingTop = navbar.offsetHeight + 'px';
    } else {
        navbar.classList.remove('sticky-nav');
        document.body.style.paddingTop = '0';
    }
});

// =================== FOOTER ===================

// Auto-update copyright year
document.getElementById('year').textContent = new Date().getFullYear();

// =================== SIDEBAR ===================

/**
 * Handles sidebar functionality including:
 * - Static text replacement
 * - Scroll behavior
 * - Active menu items
 */
document.addEventListener('DOMContentLoaded', function () {
    const sidebar = document.querySelector('.youtube-style-sidebar');

    // Remove typing animation by replacing with static text
    const typingText = document.querySelector('.typing-text');
    if (typingText) {
        typingText.textContent = "inkflowlife";
        typingText.style.animation = 'none';

        // Remove the blinking cursor
        const style = document.createElement('style');
        style.textContent = `
            .typing-text::after {
                content: none !important;
            }
        `;
        document.head.appendChild(style);
    }

    // Scroll behavior - show/hide sidebar
    window.addEventListener('scroll', function () {
        if (window.scrollY > 560) {
            sidebar.classList.add('show');
        } else {
            sidebar.classList.remove('show');
        }
    });

    // Set active menu item based on current page
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    document.querySelectorAll('.menu-item').forEach(item => {
        if (item.getAttribute('href') === currentPage) {
            item.classList.add('active');
        }

        item.addEventListener('click', function () {
            document.querySelectorAll('.menu-item').forEach(i => i.classList.remove('active'));
            this.classList.add('active');
        });
    });
});

// =================== MOBILE SEARCH ===================



// Get the elements
const searchBtn = document.getElementById('searchBtn');
const searchContainer = document.getElementById('searchContainer');

// Toggle search container when button is clicked
searchBtn.addEventListener('click', function (e) {
    e.stopPropagation(); // Prevent immediate closing
    searchContainer.classList.toggle('active');

    // Focus the input field when container is shown
    if (searchContainer.classList.contains('active')) {
        searchContainer.querySelector('input').focus();
    }
});

// Close the search container when clicking outside
document.addEventListener('click', function (event) {
    if (!searchBtn.contains(event.target) && !searchContainer.contains(event.target)) {
        searchContainer.classList.remove('active');
    }
});

// Prevent closing when clicking inside the search container
searchContainer.addEventListener('click', function (e) {
    e.stopPropagation();
});



// =================== CARD ANIMATIONS ===================

/**
 * Adds visibility class to cards when they enter viewport
 */
document.addEventListener("DOMContentLoaded", function () {
    const cards = document.querySelectorAll('.card');

    /** Checks card visibility and adds/removes visible class */
    const checkVisibility = () => {
        cards.forEach(card => {
            const cardTop = card.getBoundingClientRect().top;
            const cardBottom = card.getBoundingClientRect().bottom;

            if (cardTop < window.innerHeight && cardBottom > 0) {
                card.classList.add('visible');
            } else {
                card.classList.remove('visible');
            }
        });
    };

    window.addEventListener('scroll', checkVisibility);
    checkVisibility(); // Initial check
});

// =================== BLOG ANIMATIONS ===================

/**
 * Adds staggered animations to blog elements when they enter viewport
 */
document.addEventListener("DOMContentLoaded", function () {
    const elements = document.querySelectorAll('.blog-heading, .blog-subheading, .text-container p');

    /** Checks element visibility with staggered delay */
    const checkVisibility = () => {
        elements.forEach((element, index) => {
            const elementTop = element.getBoundingClientRect().top;
            const elementBottom = element.getBoundingClientRect().bottom;

            if (elementTop < window.innerHeight && elementBottom > 0) {
                setTimeout(() => {
                    element.classList.add('visible');
                }, index * 100);
            }
        });
    };

    window.addEventListener('scroll', checkVisibility);
    checkVisibility(); // Initial check
});

// =================== BLOG IMAGE ANIMATIONS ===================

/**
 * Adds slide-in animation to images when they enter viewport
 */
const images = document.querySelectorAll('.content-image');

const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            entry.target.classList.add('slide-in');
        }
    });
}, { threshold: 0.5 });

images.forEach((image) => {
    observer.observe(image);
});

// =================== QUOTES SECTION ===================

/**
 * Animates quotes section elements when they enter viewport
 */
document.addEventListener("DOMContentLoaded", function () {
    const sectionTitle = document.querySelector('.section-title');
    const languageCards = document.querySelectorAll('.language-card');

    /** Checks visibility of section elements */
    const checkVisibility = () => {
        // Animate section title
        const titleTop = sectionTitle.getBoundingClientRect().top;
        const titleBottom = sectionTitle.getBoundingClientRect().bottom;

        if (titleTop < window.innerHeight && titleBottom > 0) {
            sectionTitle.classList.add('visible');
        }

        // Animate language cards with staggered delay
        languageCards.forEach((card, index) => {
            const cardTop = card.getBoundingClientRect().top;
            const cardBottom = card.getBoundingClientRect().bottom;

            if (cardTop < window.innerHeight && cardBottom > 0) {
                setTimeout(() => {
                    card.classList.add('visible');
                }, index * 100);
            }
        });
    };

    window.addEventListener('scroll', checkVisibility);
    checkVisibility(); // Initial check
});

// =================== SIGNUP/LOGIN ===================

/**
 * Handles common login/signup functionality:
 * - Password visibility toggle
 * - Form submission
 */
document.addEventListener('DOMContentLoaded', function () {
    // Toggle password visibility
    const togglePassword = document.querySelector('.toggle-password');
    const passwordInput = document.querySelector('#password');

    if (togglePassword && passwordInput) {
        togglePassword.addEventListener('click', function () {
            const type = passwordInput.getAttribute('type') === 'password' ? 'text' : 'password';
            passwordInput.setAttribute('type', type);
            this.classList.toggle('fa-eye-slash');
        });
    }

    // Form submission
    const loginForm = document.querySelector('.login-form');
    if (loginForm) {
        loginForm.addEventListener('submit', function (e) {
            e.preventDefault();
            console.log('Form submitted');
        });
    }
});

// Duplicate code block (kept as is)
document.addEventListener('DOMContentLoaded', function () {
    const togglePassword = document.querySelector('.toggle-password');
    const passwordInput = document.querySelector('#password');

    if (togglePassword && passwordInput) {
        togglePassword.addEventListener('click', function () {
            const type = passwordInput.getAttribute('type') === 'password' ? 'text' : 'password';
            passwordInput.setAttribute('type', type);
            this.classList.toggle('fa-eye-slash');
        });
    }

    const loginForm = document.querySelector('.login-form');
    if (loginForm) {
        loginForm.addEventListener('submit', function (e) {
            e.preventDefault();
            console.log('Form submitted');
        });
    }
});

// Toggle password visibility
const togglePwd = document.querySelector('.toggle-password');
const pwd = document.querySelector('#password');

togglePwd.addEventListener('click', function () {
    const type = pwd.getAttribute('type') === 'password' ? 'text' : 'password';
    pwd.setAttribute('type', type);
    this.classList.toggle('fa-eye-slash');
});

// Create additional bubbles dynamically
const bubblesContainer = document.querySelector('.bubbles');
for (let i = 0; i < 5; i++) {
    const bubble = document.createElement('div');
    bubble.classList.add('bubble');

    // Random properties
    const size = Math.random() * 60 + 20;
    const left = Math.random() * 100;
    const duration = Math.random() * 10 + 5;
    const delay = Math.random() * 5;
    const opacity = Math.random() * 0.3 + 0.1;

    bubble.style.width = `${size}px`;
    bubble.style.height = `${size}px`;
    bubble.style.left = `${left}%`;
    bubble.style.animationDuration = `${duration}s`;
    bubble.style.animationDelay = `${delay}s`;
    bubble.style.background = `rgba(67, 97, 238, ${opacity})`;

    bubblesContainer.appendChild(bubble);
}

// =================== SIGNIN ===================

/**
 * Handles signup form functionality:
 * - Password visibility toggle
 * - Form validation
 * - Form submission
 */
document.addEventListener('DOMContentLoaded', function () {
    // Toggle password visibility for all password fields
    document.querySelectorAll('.toggle-password').forEach(function (icon) {
        icon.addEventListener('click', function () {
            const passwordInput = this.parentElement.querySelector('input[type="password"], input[type="text"]');
            const type = passwordInput.getAttribute('type') === 'password' ? 'text' : 'password';
            passwordInput.setAttribute('type', type);
            this.classList.toggle('fa-eye-slash');
        });
    });

    // Form submission
    const signupForm = document.getElementById('signupForm');
    const signupButton = document.getElementById('signupButton');

    if (signupForm) {
        signupForm.addEventListener('submit', function (e) {
            e.preventDefault();

            // Get form values
            const name = document.getElementById('name').value;
            const email = document.getElementById('signup-email').value;
            const password = document.getElementById('signup-password').value;
            const confirmPassword = document.getElementById('confirm-password').value;
            const termsAccepted = document.getElementById('terms').checked;

            // Validate inputs
            if (!name || !email || !password || !confirmPassword) {
                alert('Please fill in all fields');
                return;
            }

            if (password !== confirmPassword) {
                alert('Passwords do not match');
                return;
            }

            if (password.length < 8) {
                alert('Password must be at least 8 characters');
                return;
            }

            if (!termsAccepted) {
                alert('You must accept the Terms & Conditions');
                return;
            }

            // Show loading state
            signupButton.classList.add('button--loading');
            signupButton.disabled = true;

            // Simulate API call
            setTimeout(() => {
                console.log('Registration data:', { name, email, password });

                // Store user data (for demo only)
                localStorage.setItem('registeredUser', JSON.stringify({
                    name: name,
                    email: email,
                    password: password
                }));

                // Redirect to login page
                window.location.href = 'login.html';

                // Reset button state
                signupButton.classList.remove('button--loading');
                signupButton.disabled = false;
            }, 1500);
        });
    }
});

// =================== CONFIRMATION PAGE ===================

/**
 * Handles confirmation page flow:
 * - Loading bar
 * - SMS modal
 * - Countdown timer
 */
window.onload = function () {
    const loading = document.getElementById('loading');
    const smsModal = document.getElementById('smsModal');

    // Hide loading bar and show SMS modal after 5 seconds
    setTimeout(function () {
        loading.style.display = 'none';
        smsModal.style.display = 'flex';

        // Countdown Timer for SMS modal
        let countdown = 5;
        const countdownElement = document.getElementById('countdown');

        const timer = setInterval(function () {
            countdown--;
            countdownElement.textContent = countdown;

            if (countdown <= 0) {
                clearInterval(timer);
                window.location.href = "index.html";
            }
        }, 1000);
    }, 5000);
};

// Close the modal when the close button is clicked
document.querySelector('.close').addEventListener('click', function () {
    document.getElementById('smsModal').style.display = 'none';
});

// Close the modal when clicking outside
window.addEventListener('click', function (event) {
    if (event.target === document.getElementById('smsModal')) {
        document.getElementById('smsModal').style.display = 'none';
    }
});


// =================== CONTACT ===================

/**
 * Handles contact link clicks
 */
document.querySelectorAll('.contact-link').forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        alert(`You clicked: ${e.target.textContent}`);
    });
});

// =================== NAVIGATION DROPDOWNS ===================

/**
 * Handles dropdown menu behavior
 */
document.addEventListener('DOMContentLoaded', function () {
    const dropdowns = document.querySelectorAll('.nav-item.dropdown');

    dropdowns.forEach(dropdown => {
        dropdown.addEventListener('mouseenter', function () {
            this.querySelector('.dropdown-menu').style.display = 'block';
        });

        dropdown.addEventListener('mouseleave', function () {
            this.querySelector('.dropdown-menu').style.display = 'none';
        });
    });
});

// =================== SEARCH FUNCTIONALITY ===================

/**
 * Performs search and highlights results
 */
function performSearch() {
    const searchTerm = document.getElementById("searchInput").value.trim();
    if (!searchTerm) return;

    // Remove previous highlights
    document.querySelectorAll('.search-highlight').forEach(el => {
        el.replaceWith(el.textContent);
    });

    if (!searchTerm) return;

    // Create case-insensitive regex
    const regex = new RegExp(searchTerm.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'gi');

    // Search in visible text nodes
    const walker = document.createTreeWalker(
        document.body,
        NodeFilter.SHOW_TEXT,
        {
            acceptNode: function (node) {
                // Skip script/style content and empty nodes
                if (node.parentNode.tagName === 'SCRIPT' ||
                    node.parentNode.tagName === 'STYLE' ||
                    node.nodeValue.trim() === '') {
                    return NodeFilter.FILTER_REJECT;
                }
                return NodeFilter.FILTER_ACCEPT;
            }
        },
        false
    );

    let firstMatch = null;
    const textNodes = [];

    // First pass: collect matching text nodes
    while (walker.nextNode()) {
        if (regex.test(walker.currentNode.nodeValue)) {
            textNodes.push(walker.currentNode);
        }
    }

    // Second pass: highlight matches
    textNodes.forEach(node => {
        const span = document.createElement('span');
        span.className = 'search-highlight';
        span.style.backgroundColor = 'red';

        const parent = node.parentNode;
        const text = node.nodeValue;
        const newText = text.replace(regex, match => {
            return `<span class="search-highlight" style="background-color: red;">${match}</span>`;
        });

        const temp = document.createElement('div');
        temp.innerHTML = newText;

        while (temp.firstChild) {
            parent.insertBefore(temp.firstChild, node);
        }
        parent.removeChild(node);

        if (!firstMatch && parent.querySelector('.search-highlight')) {
            firstMatch = parent.querySelector('.search-highlight');
        }
    });

    if (firstMatch) {
        firstMatch.scrollIntoView({ behavior: 'smooth', block: 'center' });
    } else {
        alert('No results found for: ' + searchTerm);
    }
}

// Search on Enter key
document.getElementById("searchInput").addEventListener("keypress", function (e) {
    if (e.key === "Enter") performSearch();
});

// Search on button click
document.querySelector(".search-btn").addEventListener("click", performSearch);