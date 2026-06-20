document.getElementById('contactForm').addEventListener('submit', function(event) {
    event.preventDefault();
    alert('Form transmission finalized successfully.');
    this.reset();
});