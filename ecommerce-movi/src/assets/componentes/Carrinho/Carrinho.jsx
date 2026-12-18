import React from 'react';
import './carrinho.css'

//Componente da gaveta lateral do carrinho de compras
//Recebe estado e funções do componente pai (App.jsx) via props

const Carrinho = ({
    aberto, 
    onFechar,
    itens,
    onAlterarQuantidade,
    onRemoverItem,
    onFinalizarCompra,
}) => {
    // Se o carrinho não estiver aberto, nãop renderiza nada na tela
    if (!aberto) return null;
    
    // Calcula o valor total do carrinho somando (preço * quantidade) de cada item
    const calcularTotal = () => {
        return itens.reduce((total, item) => {
            //Converte a string de preco (ex: "R$ 399,99") para número decimal (ex: 399,99)
            const valorNumerico = parseFloat(
                item.precoAtual.replace('R$', '').replace('.', '').replace(',', '.').trim()
            );
            return total + valorNumerico * item.quantidade;
        }, 0);
    };

    // Formata um valor númericoi para o padrão monetário brasileiro (ex: "R$ 399,99")
    const formatarMoeda = (valor) => {
        return valor.toLocaleString('pt-BR', {
            style: 'currency',
            currency: 'BRL',
        });
    };

    return (
        // Fundo escuro (overlay) que cobre a tela; clicar fora da gaveta fecha o carrinho
        <div className="carrinho-overlay" onClick={onFechar}>
            {/* Gavbeta lateral; stopPropagation evita que clicar dentro dela fecha o carrinho*/}
            <aside className='carrinho-drawer' onClick={(e) => e.stopPropagation()}>

                {/* Cabeçalho do carrinho com contador total de unidade e bpotão de fechar*/}
                <div className="carrinho-header">
                    <h2>Seu Carrinho ({itens.reduce((acc, i) => acc + i.quantidade, 0)})</h2>
                    <button type="button" className='btn-fechar-carrinho' onClick={onFechar}>x</button>
                </div>

               {/*Corpo do carrinho: exibe mensagem se vazio ou a lista de produtos*/}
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

               {/*Rodapé exibido apenas quando houver pelo menos 1 item no carrinho*/}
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