const nameEl = document.querySelector('#name h1');
const text = nameEl.textContent;
nameEl.innerHTML = '';

[...text].forEach((char, i) => {
    const span = document.createElement('span')
    span.textContent =char === ' ' ? '\u00a0'
    span.className = 'letter';
    span.style.animationDelay = `{i * 0.05}s`;
    nameEl.appendChild(span);
});