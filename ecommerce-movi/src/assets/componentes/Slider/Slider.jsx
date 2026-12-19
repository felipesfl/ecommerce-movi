import React, { useState, useEffect } from 'react';
import './slider.css';

// Importação das imagens locais dos banners e do icone de seta
import slide01 from '../../images/imagem_slide.png';
import slide02 from '../../images/imagem_slide01.png';
import slide03 from '../../images/imagem_slide02.png';
import setaIcone from '../../images/icone_seta.png';


// Lista estática com os dados de cada slide do carrossel
const slides = [
  { id: 1, image: slide01, alt: 'Slide 1' },
  { id: 2, image: slide02, alt: 'Slide 2' },
  { id: 3, image: slide03, alt: 'Slide 3' },
];

// Componente de arrossel (banner principal) com troca automática e navegação manual
const Slider = () => {
  // Armazena o indice do slide que está sendo exibido no momento (começa no 0)
  const [currentIndex, setCurrentIndex] = useState(0);
  
  //Volta para o slide anterior; se estiver no primeiro (0), pula para o último
  const prevSlide = () => {
    setCurrentIndex((prev) => (prev === 0 ? slides.length - 1 : prev - 1));
  };

 // Avança para o próximo slide; se estiver no último, volta para o primeiro(0)
  const nextSlide = () => {
    setCurrentIndex((prev) => (prev === slides.length - 1 ? 0 : prev + 1));
  };

  //Configura a troca automática de slide a cada 4 segundos (4000 ms)
  useEffect(() => {
    const interval = setInterval(() => {
      nextSlide();
    }, 4000);
 
    // Limpa o temporizador anterior antes de criar um novo (evira acúmulo de intervalo)
    return () => clearInterval(interval);
  }, [currentIndex]);

  return (
    <section className="banner-slider">
      {/* Botão para voltar ao slide anterior (class 'flip' inverte a seta via CSS)*/}
      <button className="slider-btn prev" onClick={prevSlide} aria-label="Anterior"><img src={setaIcone} alt="Anterior" className="arrow-icon flip" /></button>

      {/*Trilho que desliza horizontalmente confotrme o índice atual*/}
      <div className="slider-track" style={{ transform: `translateX(-${currentIndex * 100}%)` }}>
        {slides.map((slide) => (
          <div className="banner-slide" key={slide.id}>
            <img src={slide.image} alt={slide.alt} />
          </div>
        ))}
      </div>

       {/* Botão para avançar para o próximo slide */}
      <button className="slider-btn next" onClick={nextSlide} aria-label="Próximo"><img src={setaIcone} alt="Próximo" className="arrow-icon" /></button>
    </section>
  );
};

export default Slider;