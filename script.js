const container = document.getElementById('heart-container');
const words = "I love you";
const count = 100; // 

for (let i = 0; i < count; i++) {
    const span = document.createElement('span');
    span.className = 'love-text';
    span.innerText = words;

    
    const t = (i / count) * 2 * Math.PI;
    const x = 16 * Math.pow(Math.sin(t), 3);
    const y = -(13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t));


    const posX = 300 + x * 15; 
    const posY = 300 + y * 15;

    span.style.left = `${posX}px`;
    span.style.top = `${posY}px`;
    

    span.style.animationDelay = `${Math.random() * 2}s`;

    container.appendChild(span);
}