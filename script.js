const yesBtn = document.getElementById('yesBtn');
const sorryBtn = document.getElementById('sorryBtn');
const response = document.getElementById('response');

function createHeart() {
    const heart = document.createElement('span');
    heart.textContent = '❤️';
    heart.className = 'heart';
    heart.style.left = Math.random() * window.innerWidth + 'px';
    heart.style.fontSize = (16 + Math.random()*24) + 'px';
    document.body.appendChild(heart);
    setTimeout(()=>heart.remove(), 2000);
}

yesBtn.addEventListener('click', () => {
    response.textContent = 'Баярлалаа хайр аа 😍💖';
    for(let i=0;i<10;i++){ setTimeout(createHeart, i*100); }
});

sorryBtn.addEventListener('click', () => {
    response.textContent = 'Хайр чинь үргэлж чамд хайртай ❤️';
});