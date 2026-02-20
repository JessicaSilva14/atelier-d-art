document.addEventListener('DOMContentLoaded', function() {
    
    // Animação de entrada (Fade-in suave)
    const fadeElements = document.querySelectorAll('.card-arte, .col-lg-6');
    
    const revealOnScroll = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = "1";
                entry.target.style.transform = "translateY(0)";
            }
        });
    }, { threshold: 0.1 });

    fadeElements.forEach(el => {
        el.style.opacity = "0";
        el.style.transform = "translateY(30px)";
        el.style.transition = "all 0.8s ease-out";
        revealOnScroll.observe(el);
    });

    // Efeito simples de clique nas imagens
    const imagens = document.querySelectorAll('.card-img-top');
    imagens.forEach(img => {
        img.addEventListener('click', function() {
            alert("Abertura da galeria em tela cheia (Simulação)");
        });
    });
});

const formContato = document.getElementById('form-contato');

if (formContato) {
    formContato.addEventListener('submit', function(e) {
        e.preventDefault(); // Impede o envio real para teste
        
        const btn = this.querySelector('button');
        const originalText = btn.innerText;
        
        // Simulação de envio
        btn.innerText = "Enviando...";
        btn.disabled = true;

        setTimeout(() => {
            alert("Obrigado! Sua mensagem foi enviada com sucesso para o Atelier.");
            btn.innerText = originalText;
            btn.disabled = false;
            formContato.reset(); // Limpa os campos
        }, 1500);
    });
}

document.addEventListener('DOMContentLoaded', function() {
    // Inicializar Carousel com intervalo de 5 segundos
    const elCarousel = document.querySelector('#carouselArtes');
    const bCarousel = new bootstrap.Carousel(elCarousel, {
        interval: 5000,
        pause: 'hover',
        ride: 'carousel'
    });
});