import React, { useState } from 'react';
import './filtros.css';

// Importa o icone local de seta usada para indicar abrir/fechar cada seção
import setaIcone from '../../images/icone_seta.png';

//Lista estática com todas as categorias e opções de filtro disponivel na barra lateral
const categoriasDeFiltro = [
  {
    id: 'marca',
    titulo: 'Marca',
    opcoes: ['Olympikus', 'Nike', 'Adidas', 'Puma', 'Under Armour', 'Umbro', 'Joma'],
  },
  {
    id: 'categoria',
    titulo: 'Categoria',
    opcoes: ['Tênis', 'Chuteiras', 'Camisetas', 'Shorts e Bermudas', 'Mochilas', 'Acessórios'],
  },
  {
    id: 'genero',
    titulo: 'Gênero',
    opcoes: ['Masculino', 'Feminino', 'Unissex', 'Infantil'],
  },
  {
    id: 'tamanho',
    titulo: 'Tamanho',
    opcoes: ['37', '38', '39', '40', '41', '42', '43', 'P', 'M', 'G', 'GG'],
  },
  {
    id: 'cor',
    titulo: 'Cor',
    opcoes: ['Preto', 'Branco', 'Cinza', 'Azul', 'Verde Neon', 'Roxo'],
  },
  {
    id: 'preco',
    titulo: 'Preço',
    opcoes: ['Até R$ 150', 'R$ 150 a R$ 300', 'R$ 300 a R$ 500', 'Acima de R$ 500'],
  },
  {
    id: 'esporte',
    titulo: 'Esporte',
    opcoes: ['Corrida', 'Futebol', 'Treino e Academia', 'Casual', 'Basquete'],
  },
  {
    id: 'ofertas',
    titulo: 'Ofertas e Entrega',
    opcoes: ['Frete Grátis', 'Com Desconto', 'Mais Vendidos'],
  },
];

// Componente da barra lateral de filtros (estilo acordeão/sanfona)
//Recebe os filtros ativos e funções de atualização via props do componente pai (PaginaProduto.jsx)

const Filtros = ({ filtrosSelecionados = {}, onAlterarFiltro, onLimparFiltros }) => {
  // Estado local que controla quais seções de filtro estão abertas ou fechadas (ex: {marca: true, cor: false})
  const [abertos, setAbertos] = useState({});

  // Alternas o estado de uma seção entre aberto e fechado ao clicar no cabeçalho  dela
  const alternarSecao = (id) => {
    setAbertos((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };


  // Repassa para o componente pai qual categoria e opção foram marcadadas ou desmarcadas
  const handleCheckbox = (categoriaId, opcao) => {
    if (onAlterarFiltro) {
      onAlterarFiltro(categoriaId, opcao);
    }
  };

  // Verifica se existe pelo menos uma opção masrcada em qualquer categoria
  // Usado para decidir se o botão "Limpar" deve aparecer no topo
  const temFiltroAtivo = Object.values(filtrosSelecionados).some(
    (lista) => lista && lista.length > 0
  );

  return (
    <aside className="filtros-sidebar">
      {/* Cabeçalho da barra lateral com titulo e botão condicional para limpar tudo */}
      <div className="filtros-topo">
        <h2 className="filtros-titulo">Filtros</h2>
        {temFiltroAtivo && (
          <button type="button" className="btn-limpar-filtros" onClick={onLimparFiltros}>
            Limpar
          </button>
        )}
      </div>

     {/* Lista de grupos de filtro */}
      <div className="filtros-lista">
        {categoriasDeFiltro.map((grupo) => {
          // Converte o valor em booleano para saber se o grupo atual está expandindo
          const estaAberto = !!abertos[grupo.id];
          // Obtém as opções já selecionadas nesse grupo (ou array vazio se nenhuma)
          const selecionadosNoGrupo = filtrosSelecionados[grupo.id] || [];

          return (
            <div className="filtro-item" key={grupo.id}>
              <button type="button" className="filtro-header" onClick={() => alternarSecao(grupo.id)} aria-expanded={estaAberto}>
                <span className="filtro-nome">
                  {grupo.titulo}
                  {selecionadosNoGrupo.length > 0 && (
                    <span className="filtro-contador">
                      ({selecionadosNoGrupo.length})
                    </span>
                  )}
                </span>
                <img
                  src={setaIcone}
                  alt="Expandir"
                  className={`filtro-seta ${estaAberto ? 'girada' : ''}`}
                />
              </button>

              {/*Renderiza as opções (checkboxes) apenas quando a seção estiver aberta*/}
              {estaAberto && (
                <div className="filtro-opcoes">
                  {grupo.opcoes.map((opcao) => {
                    // Verifica se a opção aatuall está marcada no estado de filtros
                    const marcado = selecionadosNoGrupo.includes(opcao);
                    return (
                      <label className="filtro-opcao-label" key={opcao}>
                        <input type="checkbox" checked={marcado} onChange={() => handleCheckbox(grupo.id, opcao)}/>
                        <span>{opcao}</span>
                      </label>
                    );
                  })}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </aside>
  );
};

export default Filtros;