import React, { useState, useEffect } from 'react';

import Home from './assets/pages/Home/Home.jsx';
import PaginaProduto from './assets/pages/PaginaProduto/PaginaProduto.jsx';
import Carrinho from './assets/componentes/Carrinho/Carrinho.jsx';
import Favoritos from './assets/componentes/Favoritos/Favoritos.jsx';

function App() {
    const [paginaAtual, setPaginaAtual] = useState('home');
    const [carrinhoAberto, setCarrinhoAberto] = useState(false);
 
    const [itensCarrinho, setItensCarrinho] = useState(() => {
      const salvo = localStorage.getItem('movi_carrinho');
      return salvo ? JSON.parse(salvo) : [];
    });

    useEffect(() => {
      localStorage.setItem('movi_carrinho', JSON.stringify(itensCarrinho));
    }, [itensCarrinho]);

    const adicionarAoCarrinho = (produto) => {
      setItensCarrinho((prev) => {
        const existente = prev.find((item) => item.id === produto.id);
        if (existente) {
          return prev.map((item) => 
            item.id === produto.id ? { ...item, quantidade: item.quantidade + 1 } : item
          );
        }
        return [...prev, { ...produto, quantidade: 1 }];
      });
      setCarrinhoAberto(true);
    };

    const alterarQuantidade = (id, novaQtd) => {
        if (novaQtd <= 0) {
          removerItem(id);
          return;
        }
        setItensCarrinho((prev) => 
         prev.map((item) => (item.id === id ? { ...item, quantidade: novaQtd } : item))
        );
    };

    const removerItem = (id) => {
       setItensCarrinho((prev) => prev.filter((item) => item.id !== id));
    };

    const finalizarCompra = () => {
         alert('Pedido realizado com sucesso!');
         setItensCarrinho([]);
         setCarrinhoAberto(false);
    };

    const totalItens = itensCarrinho.reduce((soma, item) => soma + item.quantidade, 0);
    
    const [favoritosAberto, setFavoritosAberto] = useState(false);

    const [itensFavorito, setItensFavoritos] = useState(() => {
      const salvo = localStorage.getItem('movi_favoritos');
      return salvo ? JSON.parse(salvo) : [];
    });

    useEffect(() => {
      localStorage.setItem('movi_favoritos', JSON.stringify(itensFavorito));
    }, [itensFavorito]);

    const alternarFavorito = (produto) => {
        setItensFavoritos((prev) => {
          const jaExiste = prev.some((item) => item.id === produto.id);
          if(jaExiste) {
            return prev.filter((item) => item.id !== produto.id);
          }
          return [...prev, produto];
        });
    };

    const moverParaCarrinho = (produto) => {
       adicionarAoCarrinho(pŕoduto);
       setFavoritosAberto(false);
    };

    return (
      <>
        {paginaAtual === 'home' ? (
            <Home 
              onNavegar={setPaginaAtual} 
              onAdicionarCarrinho={adicionarAoCarrinho} 
              onAbrirCarrinho={() => setCarrinhoAberto(true)} 
              totalItensCarrinho={totalItens}
              onAbrirFavoritos={() => setFavoritosAberto(true)}
              totalFavoritos={itensFavorito.length}
              onAlterarFavorito={alternarFavorito}
            />
          ) : (
            <PaginaProduto 
              onNavegar={setPaginaAtual} 
              onAdicionarCarrinho={adicionarAoCarrinho} 
              onAbrirCarrinho={() => setCarrinhoAberto(true)} 
              totalItensCarrinho={totalItens}
            />
          )}

          <Carrinho 
            aberto={carrinhoAberto} 
            onFechar={() => setCarrinhoAberto(false)} 
            itens={itensCarrinho} 
            onAlterarQuantidade={alterarQuantidade} 
            onRemoverItem={removerItem} 
            onFinalizarCompra={finalizarCompra} 
          />

          <Favoritos 
             aberto={favoritosAberto}
             onFechar={() => setFavoritosAberto(false)}
             itens={itensFavorito}
             onRemoverFavorito={(id) => 
              setItensFavoritos((prev) => prev.filter((item) => item.id !== id))
             }
             onMoverParaCarrinho={moverParaCarrinho}
          />
      </>
    );
}

export default App;