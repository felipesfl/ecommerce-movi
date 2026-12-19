import React, { useState, useEffect } from 'react';
import './header.css';

// Importação das imagens e ícones locais utilizados no cabeçalho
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
  // Estados para controlar o modal de CEP e a localização salva
  const [modalCepAberto, setModalCepAberto] = useState(false);
  const [cepDigitado, setCepDigitado] = useState('');
  const [carregandoCep, setCarregandoCep] = useState(false);
  const [erroCep, setErroCep] = useState('');

  // Carrega a localização salva no localStorage ao iniciar
  const [localizacao, setLocalizacao] = useState(() => {
    const salvo = localStorage.getItem('movi_cep');
    return salvo ? JSON.parse(salvo) : null;
  });

  // Salva no localStorage sempre que a localização mudar
  useEffect(() => {
    if (localizacao) {
      localStorage.setItem('movi_cep', JSON.stringify(localizacao));
    }
  }, [localizacao]);

  // Formata o CEP enquanto o usuário digita (ex: 63195000 -> 63195-000)
  const handleCepChange = (e) => {
    const apenasNumeros = e.target.value.replace(/\D/g, '').slice(0, 8);
    const formatado =
      apenasNumeros.length > 5
        ? `${apenasNumeros.slice(0, 5)}-${apenasNumeros.slice(5)}`
        : apenasNumeros;
    setCepDigitado(formatado);
    setErroCep('');
  };

  // Consulta o CEP na API gratuita do ViaCEP
  const buscarCep = async (e) => {
    e.preventDefault();
    const cepLimpo = cepDigitado.replace(/\D/g, '');

    if (cepLimpo.length !== 8) {
      setErroCep('Digite um CEP válido com 8 números.');
      return;
    }

    setCarregandoCep(true);
    setErroCep('');

    try {
      const resposta = await fetch(`https://viacep.com.br/ws/${cepLimpo}/json/`);
      const dados = await resposta.json();

      if (dados.erro) {
        setErroCep('CEP não encontrado.');
        return;
      }

      setLocalizacao({
        cep: dados.cep,
        cidade: dados.localidade,
        uf: dados.uf,
      });
      setModalCepAberto(false);
      setCepDigitado('');
    } catch {
      setErroCep('Erro ao buscar CEP. Tente novamente.');
    } finally {
      setCarregandoCep(false);
    }
  };

  return (
    <header className="header-container">
      {/* Faixa superior do cabeçalho */}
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
          {/* Bloco de localização clicável */}
          <div
            className="action-item"
            onClick={() => setModalCepAberto(true)}
            style={{ cursor: 'pointer' }}
          >
            <img src={localizacaoIcone} alt="Localização" className="icon" />
            <div className="actions-text">
              <span className="text-top">
                {localizacao ? 'Entregar em' : 'Entrega ou retirada?'}
              </span>
              <strong className="text-bottom">
                {localizacao
                  ? `${localizacao.cidade} - ${localizacao.uf}`
                  : 'Informe seu CEP'}
              </strong>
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

      {/* Menu de navegação inferior */}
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

      {/* Modal para digitar o CEP */}
      {modalCepAberto && (
        <div
          className="cep-overlay"
          onClick={() => setModalCepAberto(false)}
        >
          <div className="cep-modal" onClick={(e) => e.stopPropagation()}>
            <div className="cep-modal-header">
              <h3>Informe seu CEP</h3>
              <button
                type="button"
                className="cep-btn-fechar"
                onClick={() => setModalCepAberto(false)}
              >
                x
              </button>
            </div>

            <p className="cep-modal-desc">
              Consulte prazos e condições de entrega para a sua região.
            </p>

            <form onSubmit={buscarCep} className="cep-form">
              <input type="text" placeholder="00000-000" value={cepDigitado} onChange={handleCepChange} className="cep-input" autoFocus/>
              <button type="submit" className="cep-btn-confirmar" disabled={carregandoCep}>
                {carregandoCep ? 'Buscando...' : 'Confirmar'}
              </button>
            </form>

            {erroCep && <span className="cep-erro">{erroCep}</span>}
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;