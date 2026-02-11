function checkPassword() {
    const input = document.getElementById('passwordInput').value.toLowerCase().trim();
    if(input.includes("nouvelle")) {
        sessionStorage.setItem('access', 'granted');
        window.location.href = "main.html";
    } else {
        document.getElementById('error-msg').classList.remove('hidden');
    }
}

function moveNoButton() {
    const btn = document.getElementById('noBtn');
    const x = Math.random() * (window.innerWidth - btn.offsetWidth);
    const y = Math.random() * (window.innerHeight - btn.offsetHeight);
    btn.style.position = 'absolute';
    btn.style.left = `${x}px`;
    btn.style.top = `${y}px`;
}

function celebrate() {
    // Blue & Silver Confetti
    const duration = 5 * 1000;
    const animationEnd = Date.now() + duration;
    const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 0 };

    // Custom colors for the theme
    const colors = ['#00d2d3', '#ffffff', '#2e86de'];

    const interval = setInterval(function() {
      const timeLeft = animationEnd - Date.now();
      if (timeLeft <= 0) { return clearInterval(interval); }
      const particleCount = 50 * (timeLeft / duration);
      
      confetti({ ...defaults, particleCount, colors: colors, origin: { x: Math.random(), y: Math.random() - 0.2 } });
    }, 250);

    alert("I knew you'd say Yes! I love you, Wifey! 💙");
}

// --- DATE CALCULATOR (2020-03-14) ---
const startDate = new Date('2020-03-14'); 
const today = new Date();
const difference = today - startDate;
const days = Math.floor(difference / (1000 * 60 * 60 * 24));
if(document.getElementById('days-counter')) {
    document.getElementById('days-counter').innerText = days + " Days";
}