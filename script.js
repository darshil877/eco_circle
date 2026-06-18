document.addEventListener('DOMContentLoaded', () => {
    // 1. Smooth Form Submission Feedback (Existing functionality, slightly refined)
    const forms = document.querySelectorAll('form');
    
    forms.forEach(form => {
        form.addEventListener('submit', function(event) {
            event.preventDefault(); 
            
            // Simulating successful action with a professional, non-blocking modal style alert
            alert('Success! Your interest/message has been registered with Eco-Circle. We appreciate your support and will be in touch soon!');
            
            form.reset(); 
        });
    });

    // 2. Scroll Animation (The main interactivity enhancement)
    const sections = document.querySelectorAll('section');

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                // Add the animation class when the section is visible
                entry.target.style.opacity = '1';
                entry.target.style.animation = 'fadeIn 1s ease-out forwards';
                observer.unobserve(entry.target); // Stop observing once it's animated
            }
        });
    }, {
        threshold: 0.1, // Trigger when 10% of the section is visible
    });

    sections.forEach(section => {
        // Skip the main hero sections as they should fade in immediately via CSS
        if (section.id.includes('-hero')) {
             section.style.opacity = '1'; 
             return;
        }
        observer.observe(section);
    });
});