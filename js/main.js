document.addEventListener("DOMContentLoaded", function () {
    // Função para alternar o ícone do menu
    var menuIcone = document.querySelector('.menu-icone');
    var opcoesmenu = document.querySelector('.opcoesmenu'); // estado do menu (aberto/fechado)
    //criando variáveis para o 'btn-download' e 'carousel-container'
    var btnDownload = document.querySelector('.btn-download');
    var carouselContainer = document.querySelector('.carousel-container');

    // Evento de click para alternar o ícone do menu e mostrar/esconder as opções
    menuIcone.addEventListener('click', () => {
        // Alterna a imagem do ícone e as opções do menu
        if (opcoesmenu.classList.contains('ativo')) {
            opcoesmenu.classList.remove('ativo');
            menuIcone.querySelector('img').src = 'img/menu.png';
            carouselContainer.classList.remove('invisivel');
            btnDownload.classList.remove('invisivel');
        } else {
            opcoesmenu.classList.add('ativo');
            menuIcone.querySelector('img').src = 'img/fechar.png';
            carouselContainer.classList.add('invisivel');
            btnDownload.classList.add('invisivel');
        }
    });

    // Evento de click para fechar as opções do menu
    opcoesmenu.addEventListener('click', () => {
        if (opcoesmenu.classList.contains('ativo')) {
            opcoesmenu.classList.remove('ativo');
            menuIcone.querySelector('img').src = 'img/menu.png';
        } else {
            opcoesmenu.classList.add('ativo');
            menuIcone.querySelector('img').src = 'img/fechar.png';
        }
    });
});