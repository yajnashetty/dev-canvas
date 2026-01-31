document.addEventListener('DOMContentLoaded', () => {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            document.querySelector(this.getAttribute('href')).scrollIntoView({ behavior: 'smooth' });
        });
    });

    const form = document.getElementById('contactForm');
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        const btn = document.querySelector('.btn-submit');
        const originalText = btn.innerText;
        btn.innerText = "Message Sent!";
        btn.style.backgroundColor = "#28a745";
        setTimeout(() => {
            form.reset();
            btn.innerText = originalText;
            btn.style.backgroundColor = "#0a192f";
            alert("Thanks! We will contact you soon.");
        }, 1500);
    });
});