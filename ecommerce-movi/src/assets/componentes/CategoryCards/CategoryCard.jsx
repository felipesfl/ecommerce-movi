import React from 'react';
import'./categorycard.css';

//Importação das imagens locais da categorias
import card01 from '../../images/imagem_secao.png'
import card02 from '../../images/imagem_secao01.png'
import card03 from '../../images/imagem_secao03.png'

//Lista de objetos contendo os dados de cada card de categoria
const cards = [
    {id: 1, image: card01, alt: 'Coleção Masculina', link: '#masculino'},
    {id: 2, image: card02, alt: 'Coleção Corrida', link: '#corrida'},
    {id: 3, image: card03, alt: 'Coleção Feminina', link: '#feminina'},
];

//Componente que exibe a seção de ards das principais categorias
const CategoryCard = () => {
   return (
     <section className="cards-section">
        {/* Container que organiza os cards lado a lado*/}
         <div className="cards-container">
            {/* Percorre o array 'cards' e renderiza um card para cada categoria*/}
            {cards.map((card) => (
                <div className="category-card" key={card.id}>
                    <img src={card.image} alt={card.alt} className="card-image" />
                    <a href={card.link} className="card-btn">Ver Mais</a>
                </div>
            ))}
         </div>
     </section>
   );
};

export default CategoryCard;