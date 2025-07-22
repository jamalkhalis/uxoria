
/*  
  -------------------------------------------------------------------------------------
  -----      Initialize tooltips and popovers, and retrieve the 'dir' value.      -----
  -------------------------------------------------------------------------------------
*/

// Initialize tooltips if they exist
const tooltipTriggerList = document.querySelectorAll('[data-bs-toggle="tooltip"]');
if (tooltipTriggerList.length > 0) {
    const tooltipList = [...tooltipTriggerList].map(tooltipTriggerEl => new bootstrap.Tooltip(tooltipTriggerEl));
}

// Initialize popovers if they exist
const popoverTriggerList = document.querySelectorAll('[data-bs-toggle="popover"]');
if (popoverTriggerList.length > 0) {
    const popoverList = [...popoverTriggerList].map(popoverTriggerEl => new bootstrap.Popover(popoverTriggerEl));
}

// Get the value of the 'dir' attribute, or set it to 'ltr' if it doesn't exist
var htmlElement = document.querySelector('html');
if (htmlElement) {
    var textDirectionOfTheDom = htmlElement.getAttribute('dir') || 'ltr';
}





/*  
  ------------------------------------------------------------------------------------
  -----      Loader animation before displaying the page and initialize AOS      -----
  ------------------------------------------------------------------------------------
*/

window.addEventListener("load", function(event){
    var loaderWrapper = document.querySelector('.loader-wrapper');
    if (loaderWrapper) {
        // Start the fade-out transition
        loaderWrapper.classList.remove("opacity-100", "w-100");
        loaderWrapper.classList.add("opacity-0", "w-0");

        // After the transition duration, set display to none
        setTimeout(() => {
            loaderWrapper.classList.remove("d-flex");
            loaderWrapper.classList.add("d-none");
        }, 1000); // Match this duration with the transition duration

    } 

    // After the transition duration, check if AOS is defined and the first [data-aos] element exists
    setTimeout(() => {
        if (typeof AOS === 'object' && document.querySelector('[data-aos]')) {
            AOS.init({
                offset: 0,
                once: true,
            });
        }
    }, 500); // Set this duration with half of the transition duration  
})





/*  
  -----------------------------------------------------------------------------
  -----      Automatically update all elements with the current year      -----
  -----------------------------------------------------------------------------
*/

// Get the current year
var currentYear = new Date().getFullYear();

// Select all elements with the class 'current-year'
var currentYearTags = document.querySelectorAll(".current-year");

// Check if there are elements with the class 'current-year'
if (currentYearTags.length > 0) {
    // Update the text content of each selected element with the current year
    currentYearTags.forEach(tag => {
        tag.textContent = currentYear;
    });
}





/*  
  --------------------------------------------------
  -----      JS for scroll to the section      -----
  --------------------------------------------------
*/

document.addEventListener('DOMContentLoaded', function() {
    // Select all navigation links in the offcanvas that point to page sections
    const navLinks = document.querySelectorAll('.offcanvas-body .nav-link[href^="#"]');
  
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault(); // Prevent default anchor jump behavior
            const targetSectionId = this.getAttribute('href'); // Get the target section ID (e.g., "#services")

            // Check if offcanvas should be visible (XL breakpoint and below)
            const offcanvasElement = document.getElementById('offcanvasNavbar');
            const navbarToggler = document.querySelector('.navbar-toggler');
            const isOffcanvasEnabled = window.getComputedStyle(navbarToggler).display !== 'none';

            if (isOffcanvasEnabled) {
                // For XL and below screens where offcanvas is used:
                // 1. Close the offcanvas if it's open
                // 2. Then scroll to the section after the offcanvas closes

                // Get existing offcanvas instance or create new one
                const offcanvasInstance = bootstrap.Offcanvas.getInstance(offcanvasElement) || 
                                        new bootstrap.Offcanvas(offcanvasElement);

                // Close the offcanvas
                offcanvasInstance.hide();

                // Scroll after the offcanvas transition completes (300ms matches Bootstrap's default)
                setTimeout(() => {
                    const targetElement = document.querySelector(targetSectionId);
                    if (targetElement) {
                        targetElement.scrollIntoView({ 
                            behavior: 'smooth',
                            block: 'start' // Aligns to top of section
                        });
                    }
                }, 300);
            } else {
                // For XXL screens and above (where offcanvas isn't used):
                // Scroll immediately without offcanvas handling
                const targetElement = document.querySelector(targetSectionId);
                if (targetElement) {
                    targetElement.scrollIntoView({ 
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            }
        });
    });
});





/*  
  ----------------------------------------------------------
  -----      Button for scrolling back to the top      -----
  ----------------------------------------------------------
*/

// Select the back-to-top button
let btnBackToTop = document.querySelector(".btn-back-to-top");

// Function to scroll to the top of the page
function backToTop() {
    document.body.scrollTop = 0; // For Safari
    document.documentElement.scrollTop = 0; // For Chrome, Firefox, IE, and Opera
}

// Function to show or hide the button based on scroll position
function scrollbtnBackToTopFun() {
    if (document.body.scrollTop > 1200 || document.documentElement.scrollTop > 1200) {
        btnBackToTop.classList.add("d-inline-flex"); // Show the button
        btnBackToTop.classList.remove("d-none"); // Show the button
    } else {
        btnBackToTop.classList.add("d-none"); // Hide the button
        btnBackToTop.classList.remove("d-inline-flex"); // Hide the button
    }
}

// Check if the button exists before
if (btnBackToTop) {
    // Attaching scroll event
    window.onscroll = function () {
        scrollbtnBackToTopFun();
    };

    // Adding click event listener
    btnBackToTop.addEventListener("click", backToTop);
}





/*  
  ------------------------------------------
  -----      Header Top Navigation     -----
  ------------------------------------------
*/

const navigation = document.querySelector('.navigation');
if (navigation) {
    
    navigation.style.transition = 'top 2s';
    let lastScrollTop = 0;

    window.addEventListener('scroll', () => {
        const scrollTop = window.pageYOffset || document.documentElement.scrollTop;

        if (scrollTop > lastScrollTop) {
            // Scrolling down
            if (scrollTop > 300) {
                navigation.classList.add("fixed-top");
                navigation.classList.remove("position-absolute");
                navigation.style.top = '-190px'; // Hide the navigation menu
            }
        } else {
            // Scrolling up
            if (scrollTop > 300) {
                navigation.classList.add("fixed-top");
                navigation.classList.remove("position-absolute");
                navigation.style.top = '0'; // Show the navigation menu
            } else {
                navigation.classList.remove("fixed-top");
                navigation.classList.add("position-absolute");
                navigation.style.top = ''; // Reset top style
            }
        }

        lastScrollTop = scrollTop;
    });
}





/*  
  -------------------------------------------------------------------
  -----      Handle Contact Form Submission and Validation      -----
  -------------------------------------------------------------------
*/

// Alert messages for different contact form submission outcomes
const alertMessagesContactForm = {
    success: `
        <div class="alert alert-success d-flex gap-4 p-4 max-w-2xl mt-5" role="alert">
            <svg class="bi flex-shrink-0 text-success" fill="currentColor" width="24" height="24" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"> <path fill-rule="evenodd" d="M2.25 12c0-5.385 4.365-9.75 9.75-9.75s9.75 4.365 9.75 9.75-4.365 9.75-9.75 9.75S2.25 17.385 2.25 12Zm13.36-1.814a.75.75 0 1 0-1.22-.872l-3.236 4.53L9.53 12.22a.75.75 0 0 0-1.06 1.06l2.25 2.25a.75.75 0 0 0 1.14-.094l3.75-5.25Z" clip-rule="evenodd" /> </svg>

            <div class="text-pretty">
                <h3 class="m-0 text-sm fw-semibold">
                    Thank you! Your message has been successfully sent.
                </h3>

                <p class="m-0 mt-2 text-sm">
                    We will contact you soon.
                </p>
            </div>
        </div>
    `,

    danger: `
        <div class="alert alert-danger d-flex gap-4 p-4 max-w-2xl mt-5" role="alert">
            <svg class="bi flex-shrink-0 text-danger" fill="currentColor" width="24" height="24" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"> <path fill-rule="evenodd" d="M2.25 12c0-5.385 4.365-9.75 9.75-9.75s9.75 4.365 9.75 9.75-4.365 9.75-9.75 9.75S2.25 17.385 2.25 12ZM12 8.25a.75.75 0 0 1 .75.75v3.75a.75.75 0 0 1-1.5 0V9a.75.75 0 0 1 .75-.75Zm0 8.25a.75.75 0 1 0 0-1.5.75.75 0 0 0 0 1.5Z" clip-rule="evenodd" /> </svg>

            <div class="text-pretty">
                <h3 class="m-0 text-sm fw-semibold">
                    Oops! Your message was not sent.
                </h3>

                <p class="m-0 mt-2 text-sm">
                    Invalid email address. Please change your email and try again.
                </p>
            </div>
        </div>
    `,
    
    warning: `
        <div class="alert alert-warning d-flex gap-4 p-4 max-w-2xl mt-5" role="alert">
            <svg class="bi flex-shrink-0 text-warning" fill="currentColor" width="24" height="24" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"> <path fill-rule="evenodd" d="M9.401 3.003c1.155-2 4.043-2 5.197 0l7.355 12.748c1.154 2-.29 4.5-2.599 4.5H4.645c-2.309 0-3.752-2.5-2.598-4.5L9.4 3.003ZM12 8.25a.75.75 0 0 1 .75.75v3.75a.75.75 0 0 1-1.5 0V9a.75.75 0 0 1 .75-.75Zm0 8.25a.75.75 0 1 0 0-1.5.75.75 0 0 0 0 1.5Z" clip-rule="evenodd" /> </svg>

            <div class="text-pretty">
                <h3 class="m-0 text-sm fw-semibold">
                    Oops! Your message was not sent.
                </h3>

                <p class="m-0 mt-2 text-sm">
                    Please try again.
                </p>
            </div>
        </div>
    `,

    secondary: `
        <div class="alert alert-secondary d-flex gap-4 p-4 max-w-2xl mt-5" role="alert">
            <svg class="bi flex-shrink-0" fill="currentColor" width="24" height="24" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"> <path fill-rule="evenodd" d="M2.25 12c0-5.385 4.365-9.75 9.75-9.75s9.75 4.365 9.75 9.75-4.365 9.75-9.75 9.75S2.25 17.385 2.25 12Zm8.706-1.442c1.146-.573 2.437.463 2.126 1.706l-.709 2.836.042-.02a.75.75 0 0 1 .67 1.34l-.04.022c-1.147.573-2.438-.463-2.127-1.706l.71-2.836-.042.02a.75.75 0 1 1-.671-1.34l.041-.022ZM12 9a.75.75 0 1 0 0-1.5.75.75 0 0 0 0 1.5Z" clip-rule="evenodd" /> </svg>

            <div class="text-pretty">
                <h3 class="m-0 text-sm fw-semibold">
                    Thank you for submitting your message.
                </h3>

                <p class="m-0 mt-2 text-sm">
                    Please wait a moment while we process it.
                </p>
            </div>
        </div>
    `
};

// Get form and message container elements
const contactForm = document.querySelector('#contactForm');
const alertMessageContactForm = document.querySelector('#alertMessageContactForm');
const submitMessageButtonContactForm = document.querySelector('#submitMessageButtonContactForm');

// Check if the form exists
if (contactForm) {
    contactForm.addEventListener('submit', function(event) {
        // Prevent default form submission
        event.preventDefault();

        // Check if the form is valid
        if (!contactForm.checkValidity()) {
            // If the form is invalid, show validation errors and warning alert
            contactForm.classList.add('was-validated');
            alertMessageContactForm.innerHTML = alertMessagesContactForm.warning;
            submitMessageButtonContactForm.disabled = false;
        } else {
            // If the form is valid, process the form submission
            const data = new FormData(contactForm);
            submitMessageButtonContactForm.disabled = true;

            // Show secondary alert while processing
            alertMessageContactForm.innerHTML = alertMessagesContactForm.secondary;

            // Send form data to the server
            fetch("https://contact.tigmatemplate.me/assets/php/contact.php", {
                method: "post",
                body: data
            })
            .then(response => response.text())
            .then(text => {
                if (text === 'Email Sent') {
                    // If email is sent successfully, reset form and show success alert
                    contactForm.reset();
                    contactForm.classList.remove('was-validated');
                    alertMessageContactForm.innerHTML = alertMessagesContactForm.success;
                } else if (text === 'Invalid email address') { 
                    // Show danger alert for invalid email 
                    alertMessageContactForm.innerHTML = alertMessagesContactForm.danger; 
                } else {
                    // Show warning alert for other errors
                    alertMessageContactForm.innerHTML = alertMessagesContactForm.warning;
                }
                submitMessageButtonContactForm.disabled = false;
            })
            .catch(error => {
                console.error('Error:', error);
                // Show warning alert in case of fetch error
                alertMessageContactForm.innerHTML = alertMessagesContactForm.warning;
                submitMessageButtonContactForm.disabled = false;
            });
        }
    }, false);
}





/*  
  --------------------------------------------
  -----      Using Glide.js Library      -----
  --------------------------------------------
*/

// Select all elements with the class 'glide'
const glideElements = document.querySelectorAll('.glide');

// Check if Glide is defined and there are elements to initialize
if (typeof Glide === 'function' && glideElements.length > 0) {
    // Create an object to store the options for each class
    const glideOptions = {
        glideHighLinear: {
            direction: textDirectionOfTheDom,
            type: 'carousel',
            focusAt: 'center',
            startAt: 4,
            perView: 7,
            breakpoints: {
                2560: { perView: 7 },
                1500: { perView: 6 },
                1400: { perView: 6 },
                1200: { perView: 5 },
                992: { perView: 4 },
                768: { perView: 3 },
                576: { perView: 2 }
            },
            autoplay: true,
            animationDuration: 3000,
            animationTimingFunc: 'linear'
        },

        glideLowGap: {
            direction: textDirectionOfTheDom,
            type: 'carousel',
            perView: 3.25,
            focusAt: 0,
            autoplay: 10000,
            gap: 20,
            breakpoints: {
                1400: { perView: 2.8 },
                1200: { perView: 2.35 },
                992: { perView: 1.77 },
                768: { perView: 1.32 },
                576: { perView: 1 }
            }
        },

        // Add more classes and options as needed
    };

    glideElements.forEach(element => {
        const classList = element.classList;
        const className = classList[1];
        const option = glideOptions[className];

        // Create and mount the Glide instance
        const glide = new Glide(element, option);
        glide.mount();

        let glideArrowRight = element.querySelector(".glide__arrow--right");
        let glideArrowLeft = element.querySelector(".glide__arrow--left");

        if (glideArrowRight) {
            glideArrowRight.addEventListener("click", () => {
                glide.go(">");
            });
        }

        if (glideArrowLeft) {
            glideArrowLeft.addEventListener("click", () => {
                glide.go("<");
            });
        }
    });
}






/*  
  ------------------------------------------------------------------------------------------------------------------
  -----      Auto-inverts Bootstrap themes: swaps light/dark for [data-bs-theme-invert], defaults to dark.     -----
  -----      And btn-dark/btn-light for .btn-invert, defaults to btn-dark.                                     -----
  -----      And btn-outline-dark/btn-outline-light for .btn-outline-invert, defaults to btn-outline-dark.     -----
  -----      And border-dark/border-light for .border-invert, defaults to border-dark.                         -----
  -----      Automatically updates when the theme changes (e.g., via a theme switcher).                        -----
  ------------------------------------------------------------------------------------------------------------------
*/

document.addEventListener('DOMContentLoaded', function() {

    // Updates all elements with inverted themes based on the current global theme.
    // Called on page load and whenever the theme changes.
    const updateInvertedElements = () => {
        // Get the current theme (defaults to 'light' if not set)
        const theme = document.documentElement.getAttribute('data-bs-theme') || 'light';
        // Calculate the inverted theme (light ↔ dark)
        const invertedTheme = theme === 'light' ? 'dark' : 'light';

        // 1. Invert [data-bs-theme-invert] elements
        document.querySelectorAll('[data-bs-theme-invert]').forEach(el => {
            el.setAttribute('data-bs-theme', invertedTheme); // Force the inverted theme
        });

        // 2. Invert .btn-invert buttons (swap btn-dark ↔ btn-light)
        document.querySelectorAll('.btn-invert').forEach(btn => {
            // Toggle classes based on the current theme
            btn.classList.toggle('btn-dark', theme === 'light');  // Dark button in light theme
            btn.classList.toggle('btn-light', theme === 'dark');  // Light button in dark theme
        });

        // 3. Invert .btn-outline-invert buttons (swap btn-outline-dark ↔ btn-outline-light)
        document.querySelectorAll('.btn-outline-invert').forEach(btn => {
            // Toggle classes based on the current theme
            btn.classList.toggle('btn-outline-dark', theme === 'light');  // Outline Dark button in light theme
            btn.classList.toggle('btn-outline-light', theme === 'dark');  // Outline Light button in dark theme
        });

        // 4. Invert .border-invert borders (swap border-dark ↔ border-light)
        document.querySelectorAll('.border-invert').forEach(border => {
            // Toggle classes based on the current theme
            border.classList.toggle('border-dark', theme === 'light');  // Dark border in light theme
            border.classList.toggle('border-light', theme === 'dark');  // Light border in dark theme
        });
    };

    // Initialize on page load
    updateInvertedElements();

    // Watch for dynamic theme changes (e.g., theme switchers)
    new MutationObserver(updateInvertedElements).observe(
        document.documentElement, 
        { 
            attributes: true,                   // Monitor attribute changes
            attributeFilter: ['data-bs-theme']  // Only watch for data-bs-theme
        }
    );
});



