import React, { useState } from 'react';
import Home from './Home.jsx';
import PaginaProduto from './PaginaProduto.jsx';

function App() {
  const [paginaAtual, setPaginaAtual] = useState('home');

  return (
    <>
      {paginaAtual === 'home' ? (
        <Home onNavegar={setPaginaAtual} />
      ) : (
        <PaginaProduto onNavegar={setPaginaAtual} />
      )}
    </>
  );
}

export default App;