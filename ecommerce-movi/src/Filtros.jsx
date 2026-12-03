import React, { useState } from 'react';
import './filtros.css';

import setaIcone from './assets/images/icone_seta.png';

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

const Filtros = ({ filtrosSelecionados = {}, onAlterarFiltro, onLimparFiltros }) => {
  const [abertos, setAbertos] = useState({});

  const alternarSecao = (id) => {
    setAbertos((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  const handleCheckbox = (categoriaId, opcao) => {
    if (onAlterarFiltro) {
      onAlterarFiltro(categoriaId, opcao);
    }
  };

  const temFiltroAtivo = Object.values(filtrosSelecionados).some(
    (lista) => lista && lista.length > 0
  );

  return (
    <aside className="filtros-sidebar">
      <div className="filtros-topo">
        <h2 className="filtros-titulo">Filtros</h2>
        {temFiltroAtivo && (
          <button type="button" className="btn-limpar-filtros" onClick={onLimparFiltros}>
            Limpar
          </button>
        )}
      </div>

      <div className="filtros-lista">
        {categoriasDeFiltro.map((grupo) => {
          const estaAberto = !!abertos[grupo.id];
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

              {estaAberto && (
                <div className="filtro-opcoes">
                  {grupo.opcoes.map((opcao) => {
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