document.addEventListener('DOMContentLoaded', () => {
    console.log('Portfolio website is ready!');

    const buttons = document.querySelectorAll('.btn');

    buttons.forEach(button => {
        button.addEventListener('click', (e) => {
            // Efek animasi klik kecil
            button.style.transform = 'scale(0.95)';
            setTimeout(() => {
                button.style.transform = 'none';
            }, 150);
        });
    });
});