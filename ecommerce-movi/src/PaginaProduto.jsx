import React, { useState } from 'react';
import './paginaproduto.css';
import Header from './Header.jsx';
import Produto from './Produto.jsx';
import Filtros from './Filtros.jsx';
import ProductCard from './ProductCards.jsx'
import Footer from './Footer.jsx'

import banner from './assets/images/imagem_banner.png';

const PaginaProduto = ({ termoBusca, onNavegar, onAdicionarCarrinho, onAbrirCarrinho, totalItensCarrinho }) => {
  const [filtrosSelecionados, setFiltrosSelecionados] = useState({});

  const handleAlterarFiltro = (categoria, valor) => {
    setFiltrosSelecionados((prev) => {
      const atuais = prev[categoria] || [];
      const jaExiste = atuais.includes(valor);

      return {
        ...prev,
        [categoria]: jaExiste
          ? atuais.filter((item) => item !== valor)
          : [...atuais, valor],
      };
    });
  };

  const handleLimparFiltros = () => {
    setFiltrosSelecionados({});
  };

  return (
    <>
      <Header onNavegar={onNavegar} onAbrirCarrinho={onAbrirCarrinho} totalItensCarrinho={totalItensCarrinho}/>

      <section className="banner-promo-wrapper">
        <div className="banner-promo-box">
          <img src={banner} alt="Banner Promocional" className="banner-promo-img" />
        </div>
      </section>

      <div style={{maxWidth: '1320px', margin: '40px auto', padding: '0 20px', display: 'flex', gap: '30px', alignItems: 'flex-start',}}>
        <Filtros filtrosSelecionados={filtrosSelecionados} onAlterarFiltro={handleAlterarFiltro} onLimparFiltros={handleLimparFiltros} />

        <div style={{ flex: 1 }}>
          <Produto termoBusca={termoBusca} filtros={filtrosSelecionados} onAdicionarCarrinho={onAdicionarCarrinho} />
        </div>
      </div>

      <section className="banner-promo-wrapper">
        <div className="banner-promo-box">
          <img src={banner} alt="Banner Promocional" className="banner-promo-img" />
        </div>
      </section>

      <ProductCard onAdicionarCarrinho={onAdicionarCarrinho} />
      <Footer />
    </>
  );
};

export default PaginaProduto;