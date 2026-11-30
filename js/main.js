const btn = document.querySelector('#btn');
const sidebar = document.querySelector('#sidebar');

btn.addEventListener('click', () => {
    console.log('Clicked!');
    sidebar.classList.toggle('hidden');
});