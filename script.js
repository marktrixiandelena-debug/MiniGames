const yesBtn = document.getElementById('yesBtn');
const noBtn = document.getElementById('noBtn');
const mainContainer = document.getElementById('mainContainer');
const messageContainer = document.getElementById('messageContainer');
const finalMessage = document.getElementById('finalMessage');

function nextSlide(slideNumber) {
    document.querySelectorAll('.slide').forEach(slide => {
        slide.classList.remove('active');
    });
    const nextSlideEl = document.getElementById('slide' + slideNumber);
    if (nextSlideEl) {
        nextSlideEl.classList.add('active');
    }
}

yesBtn.addEventListener('click', () => {
    mainContainer.classList.add('hidden');
    messageContainer.classList.add('visible');
    finalMessage.innerHTML = '<img src="https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExNnhzcTB4bHlmemtiODF1OHp3NHQ4eHJvZGVhYTVzcGpla3loZnFubCZlcD12MV9naWZzX3NlYXJjaCZjdD1n/knWx4DKmAxcE5nDRZ8/giphy.gif" alt="Cute Bear Hug" style="width: 100%; max-width: 300px; display: block; margin: 0 auto 20px; border-radius: 10px;"><div style="font-size: 1.5rem; line-height: 1.4;">I just also want to let you know that <br>I am the Happiest Person in the WORLD right now! hehe<br><span class="special-text">I LOVE YOU SO MUCH MY BABYY</span> 💜✨</div>';

    // Trigger Confetti
    var duration = 15 * 1000;
    var animationEnd = Date.now() + duration;
    var defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 0 };

    function randomInRange(min, max) {
        return Math.random() * (max - min) + min;
    }

    var interval = setInterval(function () {
        var timeLeft = animationEnd - Date.now();

        if (timeLeft <= 0) {
            return clearInterval(interval);
        }

        var particleCount = 50 * (timeLeft / duration);
        // since particles fall down, start a bit higher than random
        confetti(Object.assign({}, defaults, { particleCount, origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 } }));
        confetti(Object.assign({}, defaults, { particleCount, origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 } }));
    }, 250);
});

noBtn.addEventListener('mouseover', () => {
    noBtn.innerText = 'u sure?';
    // noBtn.style.opacity = '0'; // Commented out so it stays visible
});

noBtn.addEventListener('mouseout', () => {
    noBtn.innerText = 'No 😢';
    // noBtn.style.opacity = '1';
});

noBtn.addEventListener('click', () => {
    mainContainer.classList.add('hidden');
    messageContainer.classList.add('visible');
    finalMessage.innerHTML = '<img src="https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExbW5lenZyZHI5OXM2eW95b3hadaY5nMW5wMnFob3NwMHlzOXZxaiexy/11tTNkNy1SdXGg/giphy.gif" alt="Angry Bear" style="width: 100%; max-width: 300px; display: block; margin: 0 auto 20px; border-radius: 10px;">I only take YES for an answer! 😤';

    setTimeout(() => {
        messageContainer.classList.remove('visible');
        messageContainer.style.display = 'none';

        setTimeout(() => {
            messageContainer.style.display = '';
            mainContainer.classList.remove('hidden');
            noBtn.style.display = 'none';
        }, 50);
    }, 2000);
});
