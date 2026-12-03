import React from 'react';
import './paginaproduto.css'
import Header from './Header.jsx'
import Produto from './Produto.jsx'

import banner from './assets/images/imagem_banner.png'

function PaginaProduto() {
    return(
        <>
          <Header />

          <section className='banner-promo-wrapper'>
              <div className="banner-promo-box">
                  <img src={banner} alt="" className='banner-promo-img' />
              </div>
          </section>

          <Produto />
        </>
    )
}

export default PaginaProduto;
