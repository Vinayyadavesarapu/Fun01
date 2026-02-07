function moveButton() {
    const noBtn = document.getElementById('noButton');
    const container = document.getElementById('main-container');

    // make button absolute INSIDE container
    noBtn.style.position = 'absolute';

    // container size
    const containerRect = container.getBoundingClientRect();

    // button size
    const btnWidth = noBtn.offsetWidth;
    const btnHeight = noBtn.offsetHeight;

    // random position INSIDE the container
    const x = Math.random() * (containerRect.width - btnWidth);
    const y = Math.random() * (containerRect.height - btnHeight - 20); // keeping inside safely

    noBtn.style.left = `${x}px`;
    noBtn.style.top = `${y}px`;
}


function handleYesClick() {
    const container = document.getElementById('main-container');
    const noBtn = document.getElementById('noButton');

    if (noBtn) noBtn.remove();

    // Show your chosen Dudu & Bubu GIF
container.innerHTML = `
        <img src="https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExMmo3Y3pueXpueXpueXpueXpueXpueXpueXpueXpueXpueXpueZCZfaW50ZXJuYWxfZ2lmX2J5X2lkJmN0PWc/KztT2c4u8mYYUiMKdJ/giphy.gif" width="200">
        <h1>Aww! I knew you'd say YES ❤️</h1>
    `;


    // Heart shower effect
    setInterval(createHeart, 200);
}

function createHeart() {
    const heart = document.createElement('div');
    heart.classList.add('heart-animation');
    heart.innerHTML = '❤️';
    heart.style.left = Math.random() * 100 + 'vw';
    heart.style.fontSize = Math.random() * 20 + 20 + 'px';
    heart.style.animationDuration = Math.random() * 2 + 2 + 's';

    document.body.appendChild(heart);
    setTimeout(() => heart.remove(), 3000);
}
