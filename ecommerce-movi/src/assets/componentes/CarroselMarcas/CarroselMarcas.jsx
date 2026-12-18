import React from "react";
import "./carroselmarcas.css";

import logoAdidas from "../../images/icone_adidas.png";
import logoNike from "../../images/icone_nike.png";
import logoOlympikus from "../../images/icone_olympikus.png";
import logoJoma from "../../images/icone_joma.png";
import logoUmbro from "../../images/icone_umbro.png";
import logoUnder from "../../images/icone_under.png";

const marcas = [
  { id: 1, nome: "Adidas", imagem: logoAdidas },
  { id: 2, nome: "Nike", imagem: logoNike },
  { id: 3, nome: "Olympikus", imagem: logoOlympikus },
  { id: 4, nome: "Joma", imagem: logoJoma },
  { id: 5, nome: "Umbro", imagem: logoUmbro },
  { id: 6, nome: "Under Armour", imagem: logoUnder },
];

const CarroselMarcas = () => {
  return (
    <section className="marcas-section">
      <div className="marcas-marquee">
        <div className="marcas-track">
          {/* Primeira lista de marcas */}
          {marcas.map((marca) => (
            <div className="marca-item" key={`original-${marca.id}`}>
              <img src={marca.imagem} alt={marca.nome} />
            </div>
          ))}

          {/* Lista duplicada para criar o efeito de loop infinito */}
          {marcas.map((marca) => (
            <div className="marca-item" key={`copia-${marca.id}`}>
              <img src={marca.imagem} alt={marca.nome} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CarroselMarcas;