// Fungsi untuk copy text ke clipboard
function copyToClipboard(text) {
    // Membuat temporary textarea element
    const tempTextArea = document.createElement('textarea');
    tempTextArea.value = text;
    document.body.appendChild(tempTextArea);

    // Select dan copy text
    tempTextArea.select();
    tempTextArea.setSelectionRange(0, 99999); // Untuk mobile devices

    try {
        document.execCommand('copy');
        showSuccessMessage('📋 Path berhasil dicopy ke clipboard!');

        // Animasi button
        const button = event.target.closest('.copy-btn');
        if (button) {
            const originalHTML = button.innerHTML;
            button.innerHTML = '<i class="fas fa-check"></i>';
            button.style.background = '#27ae60';

            setTimeout(() => {
                button.innerHTML = originalHTML;
                button.style.background = '#3498db';
            }, 2000);
        }
    } catch (err) {
        console.error('Gagal copy ke clipboard:', err);
        showErrorMessage('❌ Gagal copy ke clipboard');
    }

    // Hapus temporary element
    document.body.removeChild(tempTextArea);
}

// Fungsi untuk menampilkan pesan sukses
function showSuccessMessage(message) {
    // Hapus pesan sebelumnya jika ada
    const existingMessage = document.querySelector('.success-message');
    if (existingMessage) {
        existingMessage.remove();
    }

    // Buat elemen pesan baru
    const messageDiv = document.createElement('div');
    messageDiv.className = 'success-message';
    messageDiv.textContent = message;

    // Tambahkan ke body
    document.body.appendChild(messageDiv);

    // Animate show
    setTimeout(() => {
        messageDiv.classList.add('show');
    }, 100);

    // Auto remove setelah 3 detik
    setTimeout(() => {
        messageDiv.classList.remove('show');
        setTimeout(() => {
            if (messageDiv.parentNode) {
                messageDiv.remove();
            }
        }, 300);
    }, 3000);
}

// Fungsi untuk menampilkan pesan error
function showErrorMessage(message) {
    const messageDiv = document.createElement('div');
    messageDiv.className = 'success-message';
    messageDiv.style.background = 'linear-gradient(135deg, #e74c3c, #c0392b)';
    messageDiv.textContent = message;

    document.body.appendChild(messageDiv);

    setTimeout(() => {
        messageDiv.classList.add('show');
    }, 100);

    setTimeout(() => {
        messageDiv.classList.remove('show');
        setTimeout(() => {
            if (messageDiv.parentNode) {
                messageDiv.remove();
            }
        }, 300);
    }, 3000);
}

// Smooth scrolling untuk navigation
document.addEventListener('DOMContentLoaded', function() {
    // Navigation smooth scroll
    const navLinks = document.querySelectorAll('.navigation a[data-section]');

    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();

            const targetId = this.getAttribute('data-section');
            const targetSection = document.getElementById(targetId);

            if (targetSection) {
                const headerHeight = document.querySelector('.navigation').offsetHeight;
                const targetPosition = targetSection.offsetTop - headerHeight - 20;

                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });

                // Highlight active nav item
                navLinks.forEach(l => l.classList.remove('active'));
                this.classList.add('active');
            }
        });
    });

    // Intersection Observer untuk animasi scroll
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, observerOptions);

    // Observe semua section
    const sections = document.querySelectorAll('.category-section');
    sections.forEach(section => {
        observer.observe(section);
    });

    // Parallax effect untuk hero section
    window.addEventListener('scroll', () => {
        const scrolled = window.pageYOffset;
        const hero = document.querySelector('.hero');
        const rate = scrolled * -0.5;

        if (hero) {
            hero.style.transform = `translate3d(0, ${rate}px, 0)`;
        }
    });

    // Search functionality
    const searchInput = createSearchInput();
    addSearchFunctionality(searchInput);

    // Back to top button
    createBackToTopButton();

    // Keyboard shortcuts
    addKeyboardShortcuts();

    // Theme toggle (optional)
    addThemeToggle();
});

// Fungsi untuk membuat search input
function createSearchInput() {
    const searchContainer = document.createElement('div');
    searchContainer.className = 'search-container';
    searchContainer.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        z-index: 1000;
        background: white;
        padding: 10px;
        border-radius: 25px;
        box-shadow: 0 2px 10px rgba(0,0,0,0.1);
        display: none;
    `;

    const searchInput = document.createElement('input');
    searchInput.type = 'text';
    searchInput.placeholder = '🔍 Cari project...';
    searchInput.style.cssText = `
        border: none;
        outline: none;
        padding: 8px 15px;
        border-radius: 20px;
        width: 200px;
        font-size: 14px;
    `;

    searchContainer.appendChild(searchInput);
    document.body.appendChild(searchContainer);

    // Show/hide search dengan Ctrl+F
    document.addEventListener('keydown', (e) => {
        if (e.ctrlKey && e.key === 'f') {
            e.preventDefault();
            const isVisible = searchContainer.style.display !== 'none';
            searchContainer.style.display = isVisible ? 'none' : 'block';
            if (!isVisible) {
                searchInput.focus();
            }
        }
    });

    return searchInput;
}

// Fungsi search
function addSearchFunctionality(searchInput) {
    searchInput.addEventListener('input', (e) => {
        const searchTerm = e.target.value.toLowerCase();
        const projectCards = document.querySelectorAll('.project-card');

        projectCards.forEach(card => {
            const text = card.textContent.toLowerCase();
            const isVisible = text.includes(searchTerm);

            card.style.display = isVisible ? 'block' : 'none';

            if (isVisible && searchTerm) {
                card.style.background = 'linear-gradient(145deg, #fff3cd 0%, #ffeaa7 100%)';
            } else {
                card.style.background = 'linear-gradient(145deg, #ffffff 0%, #f8f9fa 100%)';
            }
        });

        // Show/hide sections based on visible cards
        const sections = document.querySelectorAll('.category-section');
        sections.forEach(section => {
            const visibleCards = section.querySelectorAll('.project-card[style*="block"]');
            section.style.display = visibleCards.length > 0 ? 'block' : 'none';
        });
    });
}

// Back to top button
function createBackToTopButton() {
    const backToTop = document.createElement('button');
    backToTop.innerHTML = '<i class="fas fa-arrow-up"></i>';
    backToTop.className = 'back-to-top';
    backToTop.style.cssText = `
        position: fixed;
        bottom: 30px;
        right: 30px;
        background: linear-gradient(135deg, #3498db, #2980b9);
        color: white;
        border: none;
        width: 50px;
        height: 50px;
        border-radius: 50%;
        cursor: pointer;
        box-shadow: 0 4px 15px rgba(52, 152, 219, 0.3);
        opacity: 0;
        transform: translateY(20px);
        transition: all 0.3s ease;
        z-index: 1000;
        font-size: 18px;
    `;

    document.body.appendChild(backToTop);

    // Show/hide based on scroll position
    window.addEventListener('scroll', () => {
        if (window.pageYOffset > 300) {
            backToTop.style.opacity = '1';
            backToTop.style.transform = 'translateY(0)';
        } else {
            backToTop.style.opacity = '0';
            backToTop.style.transform = 'translateY(20px)';
        }
    });

    // Smooth scroll to top
    backToTop.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });

    // Hover effects
    backToTop.addEventListener('mouseenter', () => {
        backToTop.style.transform = 'translateY(-5px) scale(1.1)';
    });

    backToTop.addEventListener('mouseleave', () => {
        backToTop.style.transform = window.pageYOffset > 300 ? 'translateY(0) scale(1)' : 'translateY(20px) scale(1)';
    });
}

// Keyboard shortcuts
function addKeyboardShortcuts() {
    document.addEventListener('keydown', (e) => {
        // Ctrl+H untuk ke home
        if (e.ctrlKey && e.key === 'h') {
            e.preventDefault();
            window.scrollTo({ top: 0, behavior: 'smooth' });
        }

        // Ctrl+1-6 untuk ke section tertentu
        if (e.ctrlKey && e.key >= '1' && e.key <= '6') {
            e.preventDefault();
            const sections = document.querySelectorAll('.category-section');
            const index = parseInt(e.key) - 1;
            if (sections[index]) {
                sections[index].scrollIntoView({ behavior: 'smooth' });
            }
        }
    });
}

// Theme toggle (optional dark mode)
function addThemeToggle() {
    const themeToggle = document.createElement('button');
    themeToggle.innerHTML = '<i class="fas fa-moon"></i>';
    themeToggle.className = 'theme-toggle';
    themeToggle.style.cssText = `
        position: fixed;
        top: 30px;
        left: 30px;
        background: rgba(255,255,255,0.9);
        color: #2c3e50;
        border: 2px solid #3498db;
        width: 50px;
        height: 50px;
        border-radius: 50%;
        cursor: pointer;
        transition: all 0.3s ease;
        z-index: 1000;
        font-size: 18px;
    `;

    document.body.appendChild(themeToggle);

    let isDark = false;

    themeToggle.addEventListener('click', () => {
        isDark = !isDark;

        if (isDark) {
            document.body.classList.add('dark-theme');
            themeToggle.innerHTML = '<i class="fas fa-sun"></i>';
            themeToggle.style.color = '#f39c12';
        } else {
            document.body.classList.remove('dark-theme');
            themeToggle.innerHTML = '<i class="fas fa-moon"></i>';
            themeToggle.style.color = '#2c3e50';
        }
    });
}

// Fungsi untuk menambahkan tooltips
function addTooltips() {
    const copyButtons = document.querySelectorAll('.copy-btn');

    copyButtons.forEach(button => {
        button.setAttribute('title', 'Click untuk copy path ke clipboard');

        // Custom tooltip
        button.addEventListener('mouseenter', (e) => {
            const tooltip = document.createElement('div');
            tooltip.className = 'custom-tooltip';
            tooltip.textContent = 'Copy ke clipboard';
            tooltip.style.cssText = `
                position: absolute;
                background: #2c3e50;
                color: white;
                padding: 5px 10px;
                border-radius: 5px;
                font-size: 12px;
                bottom: 120%;
                left: 50%;
                transform: translateX(-50%);
                white-space: nowrap;
                z-index: 1000;
                opacity: 0;
                transition: opacity 0.3s;
            `;

            e.target.style.position = 'relative';
            e.target.appendChild(tooltip);

            setTimeout(() => {
                tooltip.style.opacity = '1';
            }, 100);
        });

        button.addEventListener('mouseleave', (e) => {
            const tooltip = e.target.querySelector('.custom-tooltip');
            if (tooltip) {
                tooltip.remove();
            }
        });
    });
}

// Progressive Web App features
function addPWAFeatures() {
    // Service worker registration (jika ada)
    if ('serviceWorker' in navigator) {
        navigator.serviceWorker.register('/sw.js')
            .then(registration => console.log('SW registered'))
            .catch(error => console.log('SW registration failed'));
    }

    // Install prompt
    let deferredPrompt;
    window.addEventListener('beforeinstallprompt', (e) => {
        e.preventDefault();
        deferredPrompt = e;

        // Show install button
        const installBtn = document.createElement('button');
        installBtn.textContent = '📱 Install App';
        installBtn.className = 'install-btn';
        installBtn.style.cssText = `
            position: fixed;
            bottom: 30px;
            left: 30px;
            background: linear-gradient(135deg, #e74c3c, #c0392b);
            color: white;
            border: none;
            padding: 10px 20px;
            border-radius: 25px;
            cursor: pointer;
            font-weight: bold;
            z-index: 1000;
            box-shadow: 0 4px 15px rgba(231, 76, 60, 0.3);
        `;

        document.body.appendChild(installBtn);

        installBtn.addEventListener('click', () => {
            deferredPrompt.prompt();
            deferredPrompt.userChoice.then((choiceResult) => {
                if (choiceResult.outcome === 'accepted') {
                    console.log('User accepted the install prompt');
                    installBtn.remove();
                }
                deferredPrompt = null;
            });
        });
    });
}

// Initialize tooltips dan PWA features
document.addEventListener('DOMContentLoaded', () => {
    setTimeout(() => {
        addTooltips();
        addPWAFeatures();
    }, 1000);
});

// Print functionality
function addPrintButton() {
    const printBtn = document.createElement('button');
    printBtn.innerHTML = '<i class="fas fa-print"></i>';
    printBtn.title = 'Print dokumentasi';
    printBtn.style.cssText = `
        position: fixed;
        top: 100px;
        left: 30px;
        background: white;
        color: #2c3e50;
        border: 2px solid #95a5a6;
        width: 50px;
        height: 50px;
        border-radius: 50%;
        cursor: pointer;
        box-shadow: 0 2px 10px rgba(0,0,0,0.1);
        z-index: 1000;
        font-size: 16px;
    `;

    printBtn.addEventListener('click', () => {
        window.print();
    });

    document.body.appendChild(printBtn);
}

// Add print styles dan button
document.addEventListener('DOMContentLoaded', () => {
    addPrintButton();

    // Add print styles
    const printStyles = document.createElement('style');
    printStyles.textContent = `
        @media print {
            .navigation, .theme-toggle, .back-to-top, .install-btn, button {
                display: none !important;
            }
            body {
                background: white !important;
            }
            .project-card {
                break-inside: avoid;
                margin-bottom: 1rem;
            }
        }
    `;
    document.head.appendChild(printStyles);
});

// Easter egg - Konami code
let konamiCode = [];
const konamiPattern = [38, 38, 40, 40, 37, 39, 37, 39, 66, 65];

document.addEventListener('keydown', (e) => {
    konamiCode.push(e.keyCode);
    if (konamiCode.length > konamiPattern.length) {
        konamiCode.shift();
    }

    if (konamiCode.join(',') === konamiPattern.join(',')) {
        // Easter egg activated!
        const celebration = document.createElement('div');
        celebration.innerHTML = '🎉 Selamat! Kamu menemukan easter egg! 🎉';
        celebration.style.cssText = `
            position: fixed;
            top: 50%;
            left: 50%;
            transform: translate(-50%, -50%);
            background: linear-gradient(135deg, #f093fb, #f5576c);
            color: white;
            padding: 20px 40px;
            border-radius: 20px;
            font-size: 20px;
            font-weight: bold;
            z-index: 10000;
            box-shadow: 0 10px 30px rgba(0,0,0,0.3);
            animation: bounce 0.6s ease;
        `;

        document.body.appendChild(celebration);

        setTimeout(() => {
            celebration.remove();
        }, 3000);

        konamiCode = [];
    }
});

// Add bounce animation
const bounceKeyframes = `
    @keyframes bounce {
        0%, 20%, 50%, 80%, 100% { transform: translate(-50%, -50%) translateY(0); }
        40% { transform: translate(-50%, -50%) translateY(-30px); }
        60% { transform: translate(-50%, -50%) translateY(-15px); }
    }
`;

const style = document.createElement('style');
style.textContent = bounceKeyframes;
document.head.appendChild(style);