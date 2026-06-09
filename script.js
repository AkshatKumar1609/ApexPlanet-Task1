// ========== Button Alert Functionality ==========
document.addEventListener('DOMContentLoaded', function() {
    const alertButton = document.getElementById('alertButton');
    const messageDiv = document.getElementById('message');
    let clickCount = 0;

    // Event listener for button click
    alertButton.addEventListener('click', function() {
        clickCount++;
        
        // Show alert message
        alert(`You clicked the button ${clickCount} time(s)! 🎉`);
        
        // Display a message below the button
        messageDiv.textContent = `Button clicked ${clickCount} time(s). Great job exploring JavaScript!`;
        messageDiv.classList.add('show');
        
        // Log to console for developer tools
        console.log(`Button clicked - Count: ${clickCount}`);
    });

    // Bonus: Change button color on hover effect with more visual feedback
    alertButton.addEventListener('mouseenter', function() {
        console.log('Mouse entered the button');
    });

    alertButton.addEventListener('mouseleave', function() {
        console.log('Mouse left the button');
    });

    // ========== Welcome Message ==========
    console.log('%cWelcome to Web Development Basics!', 'color: #667eea; font-size: 20px; font-weight: bold;');
    console.log('This page demonstrates:');
    console.log('✓ HTML - Structure and semantic elements');
    console.log('✓ CSS - Modern styling and responsive design');
    console.log('✓ JavaScript - Interactivity and DOM manipulation');

    // ========== Smooth Scrolling (Bonus Feature) ==========
    const links = document.querySelectorAll('a[href^="#"]');
    
    links.forEach(link => {
        link.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            if (href !== '#') {
                e.preventDefault();
                const target = document.querySelector(href);
                if (target) {
                    target.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            }
        });
    });

    // ========== Page Load Animation ==========
    const sections = document.querySelectorAll('section');
    sections.forEach((section, index) => {
        section.style.animationDelay = `${index * 0.1}s`;
    });

    console.log('✨ All features loaded successfully!');
});

// ========== Keyboard Shortcut (Alt + A for Alert) ==========
document.addEventListener('keydown', function(event) {
    if (event.altKey && event.key === 'a') {
        event.preventDefault();
        document.getElementById('alertButton').click();
    }
});

// ========== Additional Console Features ==========
console.log('💡 Tip: Press Alt + A as a keyboard shortcut to trigger the button!');
console.log('📖 Open DevTools (F12) to see more console messages and debug the page.');
