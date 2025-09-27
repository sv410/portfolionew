'use strict';

// Check if code is running in a browser environment
if (typeof window !== 'undefined' && typeof document !== 'undefined') {

//Opening or closing side bar

const elementToggleFunc = function (elem) { elem.classList.toggle("active"); }

const sidebar = document.querySelector("[data-sidebar]");
const sidebarBtn = document.querySelector("[data-sidebar-btn]");

// Add null check for sidebarBtn
if (sidebarBtn && sidebar) {
    sidebarBtn.addEventListener("click", function() {elementToggleFunc(sidebar); });
}

// Testimonials section has been removed
// Keeping this comment as a placeholder for any future testimonial functionality

//Activating Filter Select and filtering options

const select = document.querySelector('[data-select]');
const selectItems = document.querySelectorAll('[data-select-item]');
const selectValue = document.querySelector('[data-select-value]');
const filterBtn = document.querySelectorAll('[data-filter-btn]');

// Add null check before adding event listener
if (select) {
    select.addEventListener('click', function () {elementToggleFunc(this); });
}

// Add null check for selectItems
if (selectItems.length > 0 && selectValue && select) {
    for(let i = 0; i < selectItems.length; i++) {
        selectItems[i].addEventListener('click', function() {
            let selectedValue = this.innerText.toLowerCase();
            selectValue.innerText = this.innerText;
            elementToggleFunc(select);
            filterFunc(selectedValue);
        });
    }
}

const filterItems = document.querySelectorAll('[data-filter-item]');

const filterFunc = function (selectedValue) {
    // Add null check for filterItems
    if (filterItems && filterItems.length > 0) {
        for(let i = 0; i < filterItems.length; i++) {
            if(selectedValue == "all") {
                filterItems[i].classList.add('active');
            } else if (selectedValue == filterItems[i].dataset.category) {
                filterItems[i].classList.add('active');
            } else {
                filterItems[i].classList.remove('active');
            }
        }
    }
}

//Enabling filter button for larger screens 

// Add null check for filterBtn
if (filterBtn.length > 0) {
    let lastClickedBtn = filterBtn[0];

    for (let i = 0; i < filterBtn.length; i++) {
        filterBtn[i].addEventListener('click', function() {
            let selectedValue = this.innerText.toLowerCase();
             if (selectValue) selectValue.innerText = this.innerText;
             filterFunc(selectedValue);

             if(lastClickedBtn) lastClickedBtn.classList.remove('active');
             this.classList.add('active');
             lastClickedBtn = this;
         });
     }
 }

// Enabling Contact Form

const form = document.querySelector('[data-form]');
const formInputs = document.querySelectorAll('[data-form-input]');
const formBtn = document.querySelector('[data-form-btn]');

// Add null checks for form elements
if (form && formInputs.length > 0 && formBtn) {
    for(let i = 0; i < formInputs.length; i++) {
        formInputs[i].addEventListener('input', function () {
            if(form.checkValidity()) {
                formBtn.removeAttribute('disabled');
            } else { 
                formBtn.setAttribute('disabled', '');
            }
        });
    }
}

// Enabling Page Navigation 

const navigationLinks = document.querySelectorAll('[data-nav-link]');
const pages = document.querySelectorAll('[data-page]');

// Add null check for navigation elements
if (navigationLinks.length > 0 && pages.length > 0) {
    for(let i = 0; i < navigationLinks.length; i++) {
        navigationLinks[i].addEventListener('click', function() {
            
            for(let i = 0; i < pages.length; i++) {
                // Handle both 'projects' in the navigation and 'portfolio' in the page data attribute
                if((this.innerHTML.toLowerCase() == 'projects' && pages[i].dataset.page == 'projects') ||
                   (this.innerHTML.toLowerCase() != 'projects' && this.innerHTML.toLowerCase() == pages[i].dataset.page)) {
                    pages[i].classList.add('active');
                    navigationLinks[i].classList.add('active');
                    window.scrollTo(0, 0);
                } else {
                    pages[i].classList.remove('active');
                    navigationLinks[i].classList.remove('active');
                }
            }
        });
    }
}

// Technical Skills Modal functionality
const skillCards = document.querySelectorAll('[data-skill]');
const modalContainer = document.querySelector('[data-modal-container]');
const modalContent = document.querySelector('[data-modal-content]');
const modalCloseBtn = document.querySelector('[data-modal-close-btn]');
const overlay = document.querySelector('[data-overlay]');

const skillsData = {
    languages: {
        title: 'Languages',
        content: 'C, C++, Java, Python, SQL, LaTex, x86 Assembly, HTML, SCSS, JavaScript.'
    },
    frameworks: {
        title: 'Frameworks & Libraries',
        content: 'Node.js, Express.js, Bootstrap, Tensorflow, Keras, Sci-Kit Learn, Matplotlib, NLTK.'
    },
    tools: {
        title: 'Software Tools',
        content: 'Git, GitHub, Vercel, Obsidian, Anaconda, Jupyter, Vim, Jenkins.'
    }
};

if (skillCards.length > 0 && modalContainer && modalContent) {
    skillCards.forEach(card => {
        card.addEventListener('click', function() {
            const skillType = this.getAttribute('data-skill');
            const skillData = skillsData[skillType];
            
            if (skillData) {
                modalContent.innerHTML = `
                    <h4>${skillData.title}</h4>
                    <p>${skillData.content}</p>
                `;
                modalContainer.classList.add('active');
            }
        });
    });
}

if (modalCloseBtn) {
    modalCloseBtn.addEventListener('click', function() {
        modalContainer.classList.remove('active');
    });
}

if (overlay) {
    overlay.addEventListener('click', function() {
        modalContainer.classList.remove('active');
    });
}

} // End of browser environment check