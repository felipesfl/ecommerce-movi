import React from 'react';
import './favoritos.css';

const Favoritos = ({
  aberto,
  onFechar,
  itens,
  onRemoverFavorito,
  onMoverParaCarrinho,
}) => {
  if (!aberto) return null;

  return (
    <div className="carrinho-overlay" onClick={onFechar}>
      <aside className="carrinho-drawer" onClick={(e) => e.stopPropagation()}>
        <div className="carrinho-header">
          <h2>Meus Favoritos ({itens.length})</h2>
          <button type="button" className="btn-fechar-carrinho" onClick={onFechar}>
            x
          </button>
        </div>

        <div className="carrinho-body">
          {itens.length === 0 ? (
            <div className="carrinho-vazio">
              <p>Você ainda não tem favoritos</p>
              <span>Clique no coração dos produtos para salvar aqui!</span>
            </div>
          ) : (
            itens.map((item) => (
              <div className="carrinho-item" key={item.id}>
                <img src={item.imagem} alt={item.nome} className="carrinho-item-img" />

                <div className="carrinho-item-detalhes">
                  <h4>{item.nome}</h4>
                  <span className="carrinho-item-preco">{item.precoAtual}</span>

                  <div className="carrinho-controles">
                    <button
                      type="button"
                      className="btn-finalizar"
                      style={{ padding: '6px 12px', fontSize: '12px', width: 'auto' }}
                      onClick={() => onMoverParaCarrinho(item)}>Comprar
                    </button>

                    <button
                      type="button"
                      className="btn-remover"
                      onClick={() => onRemoverFavorito(item.id)}>Remover
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </aside>
    </div>
  );
};

export default Favoritos;