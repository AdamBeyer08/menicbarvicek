document.addEventListener('DOMContentLoaded', () => {
const title = document.querySelector('#title');
const controls = document.querySelectorAll('.control[data-color]');
const body = document.body;


controls.forEach(btn => {
btn.addEventListener('click', () => {
const color = btn.dataset.color;
const bg = btn.dataset.bg;
if (color) title.style.color = color;
if (bg) body.style.backgroundColor = bg;
});
});


document.querySelector('#randomize').addEventListener('click', () => {
const randColor = '#' + Math.floor(Math.random()*16777215).toString(16).padEnd(6,'0');
const randBg = '#' + Math.floor(Math.random()*16777215).toString(16).padEnd(6,'0');
title.style.color = randColor;
body.style.backgroundColor = randBg;
});


document.querySelector('#reset').addEventListener('click', () => {
title.style.color = '';
body.style.backgroundColor = '';
});
});