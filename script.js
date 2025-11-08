// Basic login form validation
document.getElementById('loginForm').addEventListener('submit', function(event) {
    event.preventDefault();
    const username = document.getElementById('username').value;
    const password = document.getElementById('password').value;
    if (username && password) {
        alert('Login successful! (This is a demo - no real authentication.)');
    } else {
        alert('Please fill in all fields.');
    }
});

// Basic gallery slideshow
let currentImage = 0;
const images = document.querySelectorAll('.gallery img');
if (images.length > 0) {
    setInterval(() => {
        images[currentImage].classList.remove('active');
        currentImage = (currentImage + 1) % images.length;
        images[currentImage].classList.add('active');
    }, 3000); // Change image every 3 seconds
}