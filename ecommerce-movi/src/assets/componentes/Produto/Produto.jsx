import React, {useState, useEffect} from 'react';
import './produto.css'

// Importação das imagens locais (foto do produto e icone da seta de paginacao)
import productImg from '../../images/imagem_produto.png'
import setaIcone from '../../images/icone_seta.png'

// Lista estática com todos os produtos exibidos no cátalogo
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

// Compponente que exibe o catálogo de produtos com buscas e paginação
// Recebe o termo de busca a função de adicionar ao carrinho via props
const Produto = ({ termoBusca = '', onAdicionarCarrinho}) => {

  // Controla qual página da listagem está sendo exibida
  const [paginaAtual, setPaginaAtual] = useState(1);
  // Quantidade fixa de produtos exibidos por pagina
  const itensPorPagina = 6;

  // Sempre que o usuário digitar uma nova busca, volta automaticamente para página
  useEffect(() => {
    setPaginaAtual(1);
  }, [termoBusca]);

  //Filtra a lista de produtos comparando o nome com o termo digitado
  const produtosFiltrados = produtos.filter((produto) =>
    produto.nome.toLowerCase().includes(termoBusca.toLowerCase())
  );

  // Cálculo da paginação
  const totalPaginas = Math.ceil(produtosFiltrados.length / itensPorPagina);
  const indiceUltimo = paginaAtual * itensPorPagina;
  const indicePrimeiro = indiceUltimo - itensPorPagina;
  const produtosDaPagina = produtosFiltrados.slice(indicePrimeiro, indiceUltimo);

  // Atualiza a página selecionada e rola suavemente de volta para o topo da tela
  const mudarPagina = (numero) => {
    setPaginaAtual(numero);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      <section className="section-produtos">
        {/* Grade que exibe apenas os produtos da página atual */}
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

        {/* Barra da paginação exibida apenas se houver mais de 1 página*/}
        {totalPaginas > 1 && (
          <div className="paginacao-container">
            {/* Botão para voltar á pagina anterior (desabilitado se já estiver na página 1*/}
            <button type="button" className="paginacao-seta seta-direita" onClick={() => mudarPagina(paginaAtual - 1)} disabled={paginaAtual === 1} aria-label="Página anterior">
              <img src={setaIcone} alt="Anterior" />
            </button>

            {/*Gera um botão númerico para cada página existente (1, 2, 3..)*/}
            <div className="paginacao-numeros">
              {Array.from({ length: totalPaginas }, (_, i) => i + 1).map((numero) => (
                <button type="button" key={numero} className={`paginacao-numero ${paginaAtual === numero ? 'ativo' : ''}`} onClick={() => mudarPagina(numero)}>
                  {numero}
                </button>
              ))}
            </div>

           {/* Botão para avançar à próxima página (desabilitado se já estiver na última página)*/}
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