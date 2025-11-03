let currentIndex = 0;
let slideInterval;

function showSlide(index) {
    const carousel = document.querySelector('.carousel');
    const totalSlides = document.querySelectorAll('.carousel-item').length;
    const indicators = document.querySelectorAll('.carousel-indicators input');

    if (index >= totalSlides) {
        currentIndex = 0;
    } else if (index < 0) {
        currentIndex = totalSlides - 1;
    } else {
        currentIndex = index;
    }

    // Muda o slide
    carousel.style.transform = `translateX(-${currentIndex * 100}%)`;

    // Atualiza o indicador correspondente
    indicators[currentIndex].checked = true;
}

function nextSlide() {
    showSlide(currentIndex + 1);
}

function prevSlide() {
    showSlide(currentIndex - 1);
}

function goToSlide(index) {
    showSlide(index);
}

// Função para iniciar o carrossel automático
function startAutoSlide() {
    slideInterval = setInterval(nextSlide, 5000); // Troca a cada 5 segundos
}

// Pausar o carrossel automático ao interagir com os botões ou indicadores
function pauseAutoSlide() {
    clearInterval(slideInterval);
    startAutoSlide(); // Reinicia o carrossel após a interação
}

// Inicia o carrossel automático ao carregar a página
window.onload = startAutoSlide;
