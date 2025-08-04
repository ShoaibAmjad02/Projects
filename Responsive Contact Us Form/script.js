
document.getElementById('contactForm').addEventListener('submit', function(event) {
    event.preventDefault(); // Prevent form submission
    document.getElementById('popup').classList.add('active'); // Show the popup
});

function closePopup() {
    document.getElementById('popup').classList.remove('active'); // Hide the popup
}