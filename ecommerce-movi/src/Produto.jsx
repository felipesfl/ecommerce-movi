import React, {useState, useEffect} from 'react';
import './produto.css'

import productImg from './assets/images/imagem_produto.png'
import setaIcone from './assets/images/icone_seta.png'

const produtos = [
   {
       id: 1,
       imagem: productImg,
       nome: 'Tênis Unissex Olympikus Corre 4',
       desconto: '20% OFF',
       precoAntigo: 'De R$ 599,99',
       precoAtual: 'R$ 399,99',
       vendidos: '+500 vendidos',
       parcelasInfo: 'ou R$ 415,00 em ',
       parcelasDestaque: '7x R$ 78,00 sem juros',
       frete: 'Frete grátis',
     },
     {
       id: 2,
       imagem: productImg,
       nome: 'Tênis Unissex Olympikus Corre 4',
       desconto: '20% OFF',
       precoAntigo: 'De R$ 599,99',
       precoAtual: 'R$ 399,99',
       vendidos: '+500 vendidos',
       parcelasInfo: 'ou R$ 415,00 em ',
       parcelasDestaque: '7x R$ 78,00 sem juros',
       frete: 'Frete grátis',
     },
     {
       id: 3,
       imagem: productImg,
       nome: 'Tênis Unissex Olympikus Corre 4',
       desconto: '20% OFF',
       precoAntigo: 'De R$ 599,99',
       precoAtual: 'R$ 399,99',
       vendidos: '+500 vendidos',
       parcelasInfo: 'ou R$ 415,00 em ',
       parcelasDestaque: '7x R$ 78,00 sem juros',
       frete: 'Frete grátis',
     },
     {
       id: 4,
       imagem: productImg,
       nome: 'Tênis Unissex Olympikus Corre 4',
       desconto: '20% OFF',
       precoAntigo: 'De R$ 599,99',
       precoAtual: 'R$ 399,99',
       vendidos: '+500 vendidos',
       parcelasInfo: 'ou R$ 415,00 em ',
       parcelasDestaque: '7x R$ 78,00 sem juros',
       frete: 'Frete grátis',
     },
     {
       id: 5,
       imagem: productImg,
       nome: 'Tênis Unissex Olympikus Corre 4',
       desconto: '20% OFF',
       precoAntigo: 'De R$ 599,99',
       precoAtual: 'R$ 399,99',
       vendidos: '+500 vendidos',
       parcelasInfo: 'ou R$ 415,00 em ',
       parcelasDestaque: '7x R$ 78,00 sem juros',
       frete: 'Frete grátis',
     },
     {
       id: 6,
       imagem: productImg,
       nome: 'Tênis Unissex Olympikus Corre 4',
       desconto: '20% OFF',
       precoAntigo: 'De R$ 599,99',
       precoAtual: 'R$ 399,99',
       vendidos: '+500 vendidos',
       parcelasInfo: 'ou R$ 415,00 em ',
       parcelasDestaque: '7x R$ 78,00 sem juros',
       frete: 'Frete grátis',
     },
     {
       id: 7,
       imagem: productImg,
       nome: 'Tênis Unissex Olympikus Corre 4',
       desconto: '20% OFF',
       precoAntigo: 'De R$ 599,99',
       precoAtual: 'R$ 399,99',
       vendidos: '+500 vendidos',
       parcelasInfo: 'ou R$ 415,00 em ',
       parcelasDestaque: '7x R$ 78,00 sem juros',
       frete: 'Frete grátis',
     },
     {
       id: 8,
       imagem: productImg,
       nome: 'Tênis Unissex Olympikus Corre 4',
       desconto: '20% OFF',
       precoAntigo: 'De R$ 599,99',
       precoAtual: 'R$ 399,99',
       vendidos: '+500 vendidos',
       parcelasInfo: 'ou R$ 415,00 em ',
       parcelasDestaque: '7x R$ 78,00 sem juros',
       frete: 'Frete grátis',
     },
     {
       id: 9,
       imagem: productImg,
       nome: 'Tênis Unissex Olympikus Corre 4',
       desconto: '20% OFF',
       precoAntigo: 'De R$ 599,99',
       precoAtual: 'R$ 399,99',
       vendidos: '+500 vendidos',
       parcelasInfo: 'ou R$ 415,00 em ',
       parcelasDestaque: '7x R$ 78,00 sem juros',
       frete: 'Frete grátis',
     },
     {
       id: 10,
       imagem: productImg,
       nome: 'Tênis Unissex Olympikus Corre 4',
       desconto: '20% OFF',
       precoAntigo: 'De R$ 599,99',
       precoAtual: 'R$ 399,99',
       vendidos: '+500 vendidos',
       parcelasInfo: 'ou R$ 415,00 em ',
       parcelasDestaque: '7x R$ 78,00 sem juros',
       frete: 'Frete grátis',
     },
     {
       id: 11,
       imagem: productImg,
       nome: 'Tênis Unissex Olympikus Corre 4',
       desconto: '20% OFF',
       precoAntigo: 'De R$ 599,99',
       precoAtual: 'R$ 399,99',
       vendidos: '+500 vendidos',
       parcelasInfo: 'ou R$ 415,00 em ',
       parcelasDestaque: '7x R$ 78,00 sem juros',
       frete: 'Frete grátis',
     },
     {
       id: 12,
       imagem: productImg,
       nome: 'Tênis Unissex Olympikus Corre 4',
       desconto: '20% OFF',
       precoAntigo: 'De R$ 599,99',
       precoAtual: 'R$ 399,99',
       vendidos: '+500 vendidos',
       parcelasInfo: 'ou R$ 415,00 em ',
       parcelasDestaque: '7x R$ 78,00 sem juros',
       frete: 'Frete grátis',
     },
]

const Produto = ({ termoBusca = '', onAdicionarCarrinho}) => {

  const [paginaAtual, setPaginaAtual] = useState(1);
  const itensPorPagina = 6;

  useEffect(() => {
    setPaginaAtual(1);
  }, [termoBusca]);

  const produtosFiltrados = produtos.filter((produto) =>
    produto.nome.toLowerCase().includes(termoBusca.toLowerCase())
  );

  const totalPaginas = Math.ceil(produtosFiltrados.length / itensPorPagina);
  const indiceUltimo = paginaAtual * itensPorPagina;
  const indicePrimeiro = indiceUltimo - itensPorPagina;
  const produtosDaPagina = produtosFiltrados.slice(indicePrimeiro, indiceUltimo);

  const mudarPagina = (numero) => {
    setPaginaAtual(numero);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      <section className="section-produtos">
        <div className="produtos-grid">
          {produtosDaPagina.map((produto) => (
            <article className="produto-card" key={produto.id}>
              <div className="produto-img-box">
                <img src={produto.imagem} alt={produto.nome} />
              </div>

              <div className="produto-info">
                <h3 className="produto-nome">{produto.nome}</h3>

                <div className="preco-antigo-row">
                  <span className="badge-desconto">{produto.desconto}</span>
                  <span className="preco-de">{produto.precoAntigo}</span>
                </div>

                <div className="preco-atual-row">
                  <span className="preco-valor">{produto.precoAtual}</span>
                  <span className="vendidos">{produto.vendidos}</span>
                </div>

                <p className="texto-pix">no Pix</p>

                <p className="texto-parcelas">
                  {produto.parcelasInfo}
                  <span className="parcelas-verde">{produto.parcelasDestaque}</span>
                </p>

                <p className="texto-frete">{produto.frete}</p>
              </div>

              <button type="button" className="btn-comprar" onClick={() => onAdicionarCarrinho && onAdicionarCarrinho(produto)}>
                Comprar
              </button>
            </article>
          ))}
        </div>

        {totalPaginas > 1 && (
          <div className="paginacao-container">
            <button type="button" className="paginacao-seta seta-direita" onClick={() => mudarPagina(paginaAtual - 1)} disabled={paginaAtual === 1} aria-label="Página anterior">
              <img src={setaIcone} alt="Anterior" />
            </button>

            <div className="paginacao-numeros">
              {Array.from({ length: totalPaginas }, (_, i) => i + 1).map((numero) => (
                <button type="button" key={numero} className={`paginacao-numero ${paginaAtual === numero ? 'ativo' : ''}`} onClick={() => mudarPagina(numero)}>
                  {numero}
                </button>
              ))}
            </div>

            <button type="button" className="paginacao-seta" onClick={() => mudarPagina(paginaAtual + 1)} disabled={paginaAtual === totalPaginas} aria-label="Próxima Página">
              <img src={setaIcone} alt="Próxima" />
            </button>
          </div>
        )}
      </section>
    </>
  );
};

export default Produto;