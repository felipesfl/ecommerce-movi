import React from 'react';
import './home.css';

//Importação dos componenntes reutlizáveis que montam a página inicial
import Header from '../../componentes/Header/Header.jsx';
import Slider from '../../componentes/Slider/Slider.jsx';
import CategoryCard from '../../componentes/CategoryCards/CategoryCard.jsx';
import ProductCards from '../../componentes/ProductCards/ProductCards.jsx';
import CarroselMarcas from '../../componentes/CarroselMarcas/CarroselMarcas.jsx';
import Footer from '../../componentes/Footer/Footer.jsx';

//Importação das imagens locais dos banners promocionais
import banner01 from '../../images/imagem_banner.png';
import banner02 from '../../images/imagem_banner02.png';
import banner03 from '../../images/imagem_banner03.png';

//Componente da páginba inicial (Home)
// Recebe as funções de navegação e os estados/funções do carrinho e favorito via props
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
      {/* Cabeçalho principal com navegação, carrinho e favoritos */}
      <Header
        onNavegar={onNavegar}
        onAbrirCarrinho={onAbrirCarrinho}
        totalItensCarrinho={totalItensCarrinho}
        onAbrirFavoritos={onAbrirFavoritos}
        totalFavoritos={totalFavoritos}
      />

      {/* Carrossel principal de banners no topo da página */}
      <Slider />

      {/* Seleção de cards das principais categorias */}
      <CategoryCard />

      {/* Primeira vitrine de ofertas do dia */}
      <ProductCards
        onAdicionarCarrinho={onAdicionarCarrinho}
        onAlternarFavorito={onAlternarFavorito}
      />

      {/* Faixa com o carrossek de4 marcas ṕarceiras contínua */}
      <CarroselMarcas />

      {/* Banner promocional único ocupando a largura da seção */}
      <section className="banner-promo-wrapper">
        <div className="banner-promo-box">
          <img src={banner01} alt="Banner Promocional" className="banner-promo-img" />
        </div>
      </section>
      
      {/* Segunda vitrine de ofertas do dia*/}
      <ProductCards
        onAdicionarCarrinho={onAdicionarCarrinho}
        onAlternarFavorito={onAlternarFavorito}
      />

      {/* Seção com dois banners promocionais exibidos lado a lado */}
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

     {/* Rodapé institucional da loja */}
      <Footer />
    </>
  );
}

export default Home;