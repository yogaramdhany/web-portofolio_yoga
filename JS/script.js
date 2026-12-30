document.addEventListener('DOMContentLoaded', function() {
    
    // --- 1. AUDIO SETUP ---
    const bgMusic = document.getElementById('bgMusic');
    const clickSound = document.getElementById('clickSound');
    bgMusic.volume = 0.5; // Set volume musik 50% biar gak kegedean

    // Fungsi buat mainin suara klik
    function playClick() {
        clickSound.currentTime = 0; // Reset ke awal biar bisa diklik berkali-kali cepat
        clickSound.play();
    }

    // Biar musik mulai pas user pertama kali klik apa aja di web
    document.body.addEventListener('click', function() {
        bgMusic.play();
    }, { once: true }); // Cuma jalan sekali pas klik pertama

    // --- 2. TYPING ANIMATION ---
    const typingElement = document.querySelector(".typing");
    const phrases = [" Ramdhany —", " Web Developer", " Student at RPL"]; 
    let phraseIndex = 0, charIndex = 0, isDeleting = false;

    function type() {
        const currentPhrase = phrases[phraseIndex];
        if (isDeleting) {
            typingElement.textContent = currentPhrase.substring(0, charIndex - 1);
            charIndex--;
        } else {
            typingElement.textContent = currentPhrase.substring(0, charIndex + 1);
            charIndex++;
        }

        let typeSpeed = isDeleting ? 50 : 100;
        if (!isDeleting && charIndex === currentPhrase.length) {
            typeSpeed = 2000;
            isDeleting = true;
        } else if (isDeleting && charIndex === 0) {
            isDeleting = false;
            phraseIndex = (phraseIndex + 1) % phrases.length;
            typeSpeed = 500;
        }
        setTimeout(type, typeSpeed);
    }
    type();

    // --- 3. SMOOTH SCROLL + SOUND ---
    const links = document.querySelectorAll('.sidebar a, .btn-primary, .social-links a');
    
    links.forEach(link => {
        link.addEventListener('click', function(e) {
            playClick(); // Mainin suara tiap klik link/tombol

            const targetId = this.getAttribute('href');
            if (targetId && targetId.startsWith('#')) {
                const targetElement = document.querySelector(targetId);
                if (targetElement) {
                    e.preventDefault();
                    targetElement.scrollIntoView({ behavior: 'smooth' });
                }
            }
        });
    });

    // --- 4. KIRIM PESAN + SOUND ---
    const contactForm = document.querySelector('.contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            playClick(); // Suara klik pas kirim
            alert("✅ Mantap! Pesan udah berhasil dikirim.");
            this.reset();
        });
    }
});