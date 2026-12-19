import React, { useState } from 'react';
import './paginaproduto.css';

//Importação dos componentes reutilizáveis que compõe a página de produtos
import Header from '../../componentes/Header/Header.jsx';
import Produto from '../../componentes/Produto/Produto.jsx';
import Filtros from '../../componentes/Filtros/Filtros.jsx';
import ProductCards from '../../componentes/ProductCards/ProductCards.jsx';
import Footer from '../../componentes/Footer/Footer.jsx';

//Importação da imagem local do banner promocional
import banner from '../../images/imagem_banner.png';

//Componente da página de listagem de produtos com filtros e busca
//Recebe funções de navegação,busca, carrinho e favoritos via props do App.jsx

const PaginaProduto = ({
  termoBusca,
  onNavegar,
  onAdicionarCarrinho,
  onAbrirCarrinho,
  totalItensCarrinho,
  onAbrirFavoritos,
  totalFavoritos,
  onAlternarFavorito,
}) => {
  //Estaado que armazena os filtros marcados pelo usuário agrupados por categoria
  const [filtrosSelecionados, setFiltrosSelecionados] = useState({});

  //Adiciona ou remove uma opção dentro da categoria de filtro selecionado
  const handleAlterarFiltro = (categoria, valor) => {
    setFiltrosSelecionados((prev) => {
      // Obtém as opções jpa marcadas na categoria (ou um array vazio se não houver)
      const atuais = prev[categoria] || [];
      const jaExiste = atuais.includes(valor);

      return {
        ...prev,
        // Se o valor já estiver marcado, remove; caso contrário, adiciona na lista
        [categoria]: jaExiste
          ? atuais.filter((item) => item !== valor)
          : [...atuais, valor],
      };
    });
  };

  // Remove todos os filtros ativos de uma vez só
  const handleLimparFiltros = () => {
    setFiltrosSelecionados({});
  };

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

     {/* Banner promocional superior */}
      <section className="banner-promo-wrapper">
        <div className="banner-promo-box">
          <img src={banner} alt="Banner Promocional" className="banner-promo-img" />
        </div>
      </section>

      {/* Container principal com barra lateral de filtros á esquerda e catálogo á direita*/}
      <div
        style={{
          maxWidth: '1320px',
          margin: '40px auto',
          padding: '0 20px',
          display: 'flex',
          gap: '30px',
          alignItems: 'flex-start',
        }}>

        {/* Barra lateral de filtros em formato acordeão */}
        <Filtros
          filtrosSelecionados={filtrosSelecionados}
          onAlterarFiltro={handleAlterarFiltro}
          onLimparFiltros={handleLimparFiltros}
        />

       {/* Área co cátalogo ocupando o restante da largura disponivel */}
        <div style={{ flex: 1 }}>
          <Produto
            termoBusca={termoBusca}
            filtros={filtrosSelecionados}
            onAdicionarCarrinho={onAdicionarCarrinho}
            onAlternarFavorito={onAlternarFavorito}
          />
        </div>
      </div>
 
     {/* Banner promocional inferior */}
      <section className="banner-promo-wrapper">
        <div className="banner-promo-box">
          <img src={banner} alt="Banner Promocional" className="banner-promo-img" />
        </div>
      </section>

     {/* Vitrine de ofertas sugeridas */}
      <ProductCards
        onAdicionarCarrinho={onAdicionarCarrinho}
        onAlternarFavorito={onAlternarFavorito}
      />

      {/* Rodapé institucional da looja */}
      <Footer />
    </>
  );
};

export default PaginaProduto;