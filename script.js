document.addEventListener('DOMContentLoaded', function() {

    // Smooth scroll for the "Explorar cómo lo hacemos" button
    const exploreButton = document.getElementById('explore-button');
    if (exploreButton) {
        exploreButton.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href'); // #como-lo-hacemos
            const targetSection = document.querySelector(targetId);
            if (targetSection) {
                targetSection.scrollIntoView({ behavior: 'smooth' });
            }
        });
    }

    // Mailto link for the "Agendá una reunión" button
    const contactButton = document.getElementById('contact-button');
    if (contactButton) {
        contactButton.addEventListener('click', function(e) {
            e.preventDefault();
            // Replace with actual WAU email address if available, otherwise use a placeholder
            window.location.href = 'mailto:contacto@wauconsulting.com?subject=Solicitud de reunión desde la web';
        });
    }

});
