import React from 'react';
import './header.css';

import logoImage from '../../images/logo_01.png';
import searchIcone from '../../images/icone_buscar.png';
import localizacaoIcone from '../../images/icone_localizacao.png';
import carrinhoIcone from '../../images/icone_carrinho.png';
import userIcone from '../../images/icone_usuario.png';
import favoritoIcone from '../../images/icone_favorito.png';

const Header = ({
  onNavegar,
  onAbrirCarrinho,
  totalItensCarrinho,
  onAbrirFavoritos,
  totalFavoritos,
}) => {
  return (
    <header className="header-container">
      <div className="header-top">
        <div
          className="header-logo"
          onClick={() => onNavegar && onNavegar('home')}
          style={{ cursor: 'pointer' }}
        >
          <img src={logoImage} id="logo" alt="Logo Movi" />
        </div>

        <div className="header-search">
          <input type="text" placeholder="O que você procura?" />
          <img src={searchIcone} alt="Buscar" className="icon search-icon" />
        </div>

        <div className="header-actions">
          <div className="action-item">
            <img src={localizacaoIcone} alt="Localização" className="icon" />
            <div className="actions-text">
              <span className="text-top">Entrega ou retirada?</span>
              <strong className="text-bottom">Informe seu CEP</strong>
            </div>
          </div>

          <div className="action-item">
            <img src={userIcone} alt="Perfil do Usuário" className="icon" />
            <div className="actions-text">
              <span className="text-top">Entre ou cadastre-se</span>
              <strong className="text-bottom">Acompanhe o seu pedido</strong>
            </div>
          </div>

          <div
            className="action-item cart-icon"
            onClick={onAbrirCarrinho}
            style={{ position: 'relative', cursor: 'pointer' }}
          >
            <img src={carrinhoIcone} alt="Carrinho de compras" className="icon-large" />
            {totalItensCarrinho > 0 && (
              <span
                style={{
                  position: 'absolute',
                  top: '-6px',
                  right: '-8px',
                  backgroundColor: '#dcff13',
                  color: '#2b2b2b',
                  fontSize: '11px',
                  fontWeight: '700',
                  width: '18px',
                  height: '18px',
                  borderRadius: '50%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                {totalItensCarrinho}
              </span>
            )}
          </div>

          <div
            className="action-item favorito-icon"
            onClick={onAbrirFavoritos}
            style={{ position: 'relative', cursor: 'pointer' }}
          >
            <img src={favoritoIcone} alt="Favoritos" className="icon-large" />
            {totalFavoritos > 0 && (
              <span
                style={{
                  position: 'absolute',
                  top: '-6px',
                  right: '-8px',
                  backgroundColor: '#dcff13',
                  color: '#2b2b2b',
                  fontSize: '11px',
                  fontWeight: '700',
                  width: '18px',
                  height: '18px',
                  borderRadius: '50%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                {totalFavoritos}
              </span>
            )}
          </div>
        </div>
      </div>

      <nav className="header-bottom">
        <ul className="nav-links">
          <li><a href="#esportes">Esportes</a></li>
          <li><a href="#masculino">Masculino</a></li>
          <li><a href="#feminino">Feminino</a></li>
          <li><a href="#infantil">Infantil</a></li>
          <li>
            <a
              href="#calcados"
              onClick={(e) => {
                e.preventDefault();
                onNavegar && onNavegar('produtos');
              }}
            >
              Calçados
            </a>
          </li>
          <li><a href="#roupas">Roupas</a></li>
          <li><a href="#corrida">Corrida</a></li>
          <li><a href="#futebol">Futebol</a></li>
          <li><a href="#suplementos">Suplementos</a></li>
        </ul>
      </nav>
    </header>
  );
};

export default Header;