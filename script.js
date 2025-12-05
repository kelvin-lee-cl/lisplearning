// Copy code to clipboard functionality
function copyCode(button) {
    const codeBlock = button.previousElementSibling;
    const codeText = codeBlock.textContent;

    // Create a temporary textarea element
    const textarea = document.createElement('textarea');
    textarea.value = codeText;
    textarea.style.position = 'fixed';
    textarea.style.opacity = '0';
    document.body.appendChild(textarea);
    textarea.select();

    try {
        // Copy to clipboard
        document.execCommand('copy');

        // Visual feedback
        const originalText = button.textContent;
        button.textContent = 'Copied!';
        button.classList.add('copied');

        // Reset button after 2 seconds
        setTimeout(() => {
            button.textContent = originalText;
            button.classList.remove('copied');
        }, 2000);
    } catch (err) {
        console.error('Failed to copy code:', err);
        button.textContent = 'Failed';
        setTimeout(() => {
            button.textContent = 'Copy';
        }, 2000);
    } finally {
        document.body.removeChild(textarea);
    }
}

// Update active navigation link on scroll
function updateActiveNavLink() {
    const sections = document.querySelectorAll('.section');
    const navLinks = document.querySelectorAll('.nav-link');

    let currentSection = '';

    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        const scrollPosition = window.pageYOffset + 150; // Offset for sticky nav

        if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
            currentSection = section.getAttribute('id');
        }
    });

    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${currentSection}`) {
            link.classList.add('active');
        }
    });
}

// Smooth scroll for navigation links
document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', function (e) {
        e.preventDefault();
        const targetId = this.getAttribute('href');
        const targetSection = document.querySelector(targetId);

        if (targetSection) {
            const offsetTop = targetSection.offsetTop - 80; // Account for sticky nav
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
        }
    });
});

// Update active nav link on scroll
window.addEventListener('scroll', updateActiveNavLink);

// Update active nav link on page load
window.addEventListener('load', updateActiveNavLink);

// Highlight code blocks on hover
document.querySelectorAll('.code-example').forEach(block => {
    block.addEventListener('mouseenter', function () {
        this.style.transform = 'scale(1.01)';
        this.style.transition = 'transform 0.2s ease';
    });

    block.addEventListener('mouseleave', function () {
        this.style.transform = 'scale(1)';
    });
});

// Add keyboard navigation support
document.addEventListener('keydown', function (e) {
    // Allow Ctrl/Cmd + C to work normally
    if ((e.ctrlKey || e.metaKey) && e.key === 'c') {
        return;
    }

    // Escape key to deselect
    if (e.key === 'Escape') {
        document.querySelectorAll('.nav-link.active').forEach(link => {
            link.classList.remove('active');
        });
    }
});

// Add intersection observer for fade-in animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver(function (entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe all content cards
document.querySelectorAll('.content-card').forEach(card => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(20px)';
    card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(card);
});

// Add tooltip for copy buttons
document.querySelectorAll('.copy-btn').forEach(btn => {
    btn.setAttribute('title', 'Click to copy code');
});

// Console welcome message
console.log('%cLISP Learning Website', 'color: #2563eb; font-size: 20px; font-weight: bold;');
console.log('%cLearn LISP fundamentals for AutoCAD & BricsCAD', 'color: #64748b; font-size: 14px;');

// Cheatsheet Modal Functions
function openCheatsheet() {
    const modal = document.getElementById('cheatsheetModal');
    modal.classList.add('show');
    document.body.style.overflow = 'hidden'; // Prevent background scrolling
}

function closeCheatsheet() {
    const modal = document.getElementById('cheatsheetModal');
    modal.classList.remove('show');
    document.body.style.overflow = 'auto'; // Restore scrolling
}

// Close modal when clicking outside of it
window.onclick = function (event) {
    const modal = document.getElementById('cheatsheetModal');
    if (event.target === modal) {
        closeCheatsheet();
    }
}

// Close modal with Escape key
document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') {
        const modal = document.getElementById('cheatsheetModal');
        if (modal.classList.contains('show')) {
            closeCheatsheet();
        }
    }
});


