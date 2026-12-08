import React from 'react';
import './carrinho.css'

const Carrinho = ({
    aberto, 
    onFechar,
    itens,
    onAlterarQuantidade,
    onRemoverItem,
    onFinalizarCompra,
}) => {
    if (!aberto) return null;
    
    const calcularTotal = () => {
        return itens.reduce((total, item) => {
            const valorNumerico = parseFloat(
                item.precoAtual.replace('R$', '').replace('.', '').replace(',', '.').trim()
            );
            return total + valorNumerico * item.quantidade;
        }, 0);
    };

    const formatarMoeda = (valor) => {
        return valor.toLocaleString('pt-BR', {
            style: 'currency',
            currency: 'BRL',
        });
    };

    return (
        <div className="carrinho-overlay" onClick={onFechar}>
            <aside className='carrinho-drawer' onClick={(e) => e.stopPropagation()}>
                <div className="carrinho-header">
                    <h2>Seu Carrinho ({itens.reduce((acc, i) => acc + i.quantidade, 0)})</h2>
                    <button type="button" className='btn-fechar-carrinho' onClick={onFechar}>x</button>
                </div>

                <div className="carrinho-body">
                    {itens.length === 0 ? (
                        <div className="carrinho-vazio">
                            <p>Seu carrinho está vazio</p>
                            <span>Adicione produtos para começar sua compras!</span>
                        </div>
                    ): (
                        itens.map((item) => (
                            <div className="carrinho-item" key={item.id}>
                                <img src={item.imagem} alt={item.nome} className='carrinho-item-img'/>

                                <div className="carrinho-item-detalhes">
                                    <h4>{item.nome}</h4>
                                    <span className='carrinho-item-preco'>{item.precoAtual}</span>

                                    <div className="carrinho-controles">
                                        <div className="qtd-box">
                                            <button type="button" onClick={() => onAlterarQuantidade(item.id, item.quantidade - 1)}></button>
                                            <span>{item.quantidade}</span>--
                                            <button type="button" onClick={() => onAlterarQuantidade(item.id, item.quantidade + 1)}>+</button>
                                        </div>

                                        <button type="button" className='btn-remover' onClick={() => onRemoverItem(item.id)}>Remover</button>
                                    </div>
                                </div>
                            </div>
                        ))
                    )}
                </div>

                {itens.length > 0 && (
                <div className="carrinho-footer">
                    <div className="carrinho-total-row">
                        <span>Total no Pix</span>
                        <strong>{formatarMoeda(calcularTotal())}</strong>
                    </div>

                    <button type="button" className='btn-finalizar' onClick={onFinalizarCompra}>Finalizar Compra</button>
                </div>
                )}
            </aside>
        </div>
    );
};

export default Carrinho;