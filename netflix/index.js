const toggleButton = document.getElementById('theme-toggle');
let isDark = true;

toggleButton.addEventListener('click', () => {
    document.body.classList.toggle('light-mode');
    isDark = !isDark;
    toggleButton.textContent = isDark ? '🌙' : '☀️';
});

const perfis = [
    { nome: 'Pedro', imagem: '/assets/perfil-1.jpg' },
    { nome: 'Fernanda', imagem: '/assets/perfil-2.jpg' },
    { nome: 'Cristiane', imagem: '/assets/perfil-3.jpg' },
    { nome: 'Lolla', imagem: '/assets/perfil-4.jpg' }
];

const linksDePerfil = document.querySelectorAll('.profiles .profile');
linksDePerfil.forEach((link, index) => {
    link.addEventListener('click', () => {
        const perfil = perfis[index];
        if (!perfil) return;

        localStorage.setItem('perfilAtivoNome', perfil.nome);
        localStorage.setItem('perfilAtivoImagem', perfil.imagem);
        // O navegador continua a navegação normal para catalogo/catalogo.html
    });
});