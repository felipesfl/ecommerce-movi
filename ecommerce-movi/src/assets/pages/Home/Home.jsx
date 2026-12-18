import React from 'react';
import './home.css';
import Header from '../../componentes/Header/Header.jsx';
import Slider from '../../componentes/Slider/Slider.jsx';
import CategoryCard from '../../componentes/CategoryCards/CategoryCard.jsx';
import ProductCards from '../../componentes/ProductCards/ProductCards.jsx';
import CarroselMarcas from '../../componentes/CarroselMarcas/CarroselMarcas.jsx';
import Footer from '../../componentes/Footer/Footer.jsx';

import banner01 from '../../images/imagem_banner.png';
import banner02 from '../../images/imagem_banner02.png';
import banner03 from '../../images/imagem_banner03.png';

function Home({
  onNavegar,
  onAdicionarCarrinho,
  onAbrirCarrinho,
  totalItensCarrinho,
  onAbrirFavoritos,
  totalFavoritos,
  onAlternarFavorito,
}) {
  return (
    <>
      <Header
        onNavegar={onNavegar}
        onAbrirCarrinho={onAbrirCarrinho}
        totalItensCarrinho={totalItensCarrinho}
        onAbrirFavoritos={onAbrirFavoritos}
        totalFavoritos={totalFavoritos}
      />

      <Slider />
      <CategoryCard />
      <ProductCards
        onAdicionarCarrinho={onAdicionarCarrinho}
        onAlternarFavorito={onAlternarFavorito}
      />
      <CarroselMarcas />

      <section className="banner-promo-wrapper">
        <div className="banner-promo-box">
          <img src={banner01} alt="Banner Promocional" className="banner-promo-img" />
        </div>
      </section>

      <ProductCards
        onAdicionarCarrinho={onAdicionarCarrinho}
        onAlternarFavorito={onAlternarFavorito}
      />

      <section className="banner-duplo-wrapper">
        <div className="banner-duplo-grid">
          <div className="banner-duplo-card">
            <img src={banner02} alt="Banner Promoção 2" />
          </div>

          <div className="banner-duplo-card">
            <img src={banner03} alt="Banner Promoção 3" />
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}

export default Home;