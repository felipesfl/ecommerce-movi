import React, { useState, useEffect } from 'react';

//Importação das págonas e dos componentes globais
import Home from './assets/pages/Home/Home.jsx';
import PaginaProduto from './assets/pages/PaginaProduto/PaginaProduto.jsx';
import Carrinho from './assets/componentes/Carrinho/Carrinho.jsx';
import Favoritos from './assets/componentes/Favoritos/Favoritos.jsx';

//Componente raiz da aplicação: centraliza a navegação, o estado do carrinho e dos favoritos
function App() {
  // Controla qual página está sendo exibida
    const [paginaAtual, setPaginaAtual] = useState('home');

     // ----- Estado e Lógica do Carrinho -----
    // Controla se a gaveta lateral do carrinho está aberta ou fechada
    const [carrinhoAberto, setCarrinhoAberto] = useState(false);
    //Lists de itenhs no carrinho, iniciando com os dados salvos no localStorage (se houver)
    const [itensCarrinho, setItensCarrinho] = useState(() => {
      const salvo = localStorage.getItem('movi_carrinho');
      return salvo ? JSON.parse(salvo) : [];
    });

    // Salva autmoaticamente o carrinho no lacalStorage sempre que alista for alterada
    useEffect(() => {
      localStorage.setItem('movi_carrinho', JSON.stringify(itensCarrinho));
    }, [itensCarrinho]);

    // Adiciona um produto ao carrinho (ou incrementa a quantidade se ele já existe)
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

    // Altera a quantidade de um item especifico; se chegar a 0 ou menos, remove o item
    const alterarQuantidade = (id, novaQtd) => {
        if (novaQtd <= 0) {
          removerItem(id);
          return;
        }
        setItensCarrinho((prev) => 
         prev.map((item) => (item.id === id ? { ...item, quantidade: novaQtd } : item))
        );
    };

    // Remove um produto do carrinho filtrado pelo ID
    const removerItem = (id) => {
       setItensCarrinho((prev) => prev.filter((item) => item.id !== id));
    };

    // Simula a finalização da compra: exibe alerta, escazia o carrinho e fecha a gaveta
    const finalizarCompra = () => {
         alert('Pedido realizado com sucesso!');
         setItensCarrinho([]);
         setCarrinhoAberto(false);
    };

    // Soma a quantidade total da unidade no carrinho (usado no badge do Header)
    const totalItens = itensCarrinho.reduce((soma, item) => soma + item.quantidade, 0);
    
    // --- Estado e Lógica dos Favoritos ----
    // Controla se a gaveta lateral de favoritos está aberta ou fechada 
    const [favoritosAberto, setFavoritosAberto] = useState(false);

    // Controla se a gaveta laterak de favoritos, carregada inicialmente do localStorage
    const [itensFavorito, setItensFavoritos] = useState(() => {
      const salvo = localStorage.getItem('movi_favoritos');
      return salvo ? JSON.parse(salvo) : [];
    });

    // Salva automaticamente os favoritos no localStorage sempre que a lista mudar
    useEffect(() => {
      localStorage.setItem('movi_favoritos', JSON.stringify(itensFavorito));
    }, [itensFavorito]);

   // Adiciona o produto aos favoritos se ainda não estiver lá, ou remove se já existir
    const alternarFavorito = (produto) => {
        setItensFavoritos((prev) => {
          const jaExiste = prev.some((item) => item.id === produto.id);
          if(jaExiste) {
            return prev.filter((item) => item.id !== produto.id);
          }
          return [...prev, produto];
        });
    };

    // Move um item da aba dos favoritos para o carrinho e fecha os favoritos
    const moverParaCarrinho = (produto) => {
       adicionarAoCarrinho(pŕoduto);
       setFavoritosAberto(false);
    };

    return (
      <>
        {/* Renderização condicional: exibe a página Home ou a PaginaProduto */}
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

          {/* Gaveta lateral do carrinho */}
          <Carrinho 
            aberto={carrinhoAberto} 
            onFechar={() => setCarrinhoAberto(false)} 
            itens={itensCarrinho} 
            onAlterarQuantidade={alterarQuantidade} 
            onRemoverItem={removerItem} 
            onFinalizarCompra={finalizarCompra} 
          />

          {/* Gaveta laterak dos Favoritos */}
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