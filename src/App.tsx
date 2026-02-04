import { useState } from "react";
import "./App.css";

import logo from "./assets/logo.png";

function App() {
  const [textoFrase, setTextoFrase] = useState("");
  const [categoriaSelecionada, setCategoriaSelecionada] = useState(0);

  const allFrases = [
    {
      id: 1,
      nome: "Motivation",
      frases: [
        "The only way to do great work is to love what you do.",
        "Life is 10% what happens to us and 90% how we react to it.",
        "The future belongs to those who believe in the beauty of their dreams.",
        "Don't watch the clock; do what it does. Keep going.",
        "Success is not final, failure is not fatal: It is the courage to continue that counts.",
        "Hardships often prepare ordinary people for an extraordinary destiny.",
        "Believe you can and you're halfway there.",
      ],
    },
    {
      id: 2,
      nome: "Well-being",
      frases: [
        "Take care of your body. It's the only place you have to live.",
        "Happiness is not something ready made. It comes from your own actions.",
        "The greatest wealth is health.",
        "To keep the body in good health is a duty... otherwise we shall not be able to keep our mind strong and clear.",
        "A healthy outside starts from the inside.",
        "Well-being is a state of mind, not a destination.",
        "Nurture your mind with great thoughts, for you will never go any higher than you think.",
      ],
    },
  ];

  function gerarFrase() {
    const numeroAleatorio = Math.floor(
      Math.random() * allFrases[categoriaSelecionada].frases.length,
    );
    setTextoFrase(
      `"${allFrases[categoriaSelecionada].frases[numeroAleatorio]}"`,
    );
  }

  function handleSwitchCategory(index: number) {
    setCategoriaSelecionada(index);
  }
  return (
    <div className="container">
      <img src={logo} className="logo" alt="Logo Phrases" />
      <h2 className="title">Categories</h2>
      <section className="category-area">
        {allFrases.map((item, index) => (
          <button
            key={item.id}
            className="category-button"
            style={{
              borderWidth:
                item.nome === allFrases[categoriaSelecionada].nome ? 2 : 1,
              borderColor: "#1fa4db",
            }}
            onClick={() => handleSwitchCategory(index)}
          >
            {item.nome}
          </button>
        ))}
      </section>
      <button className="button-frase" onClick={gerarFrase}>
        Gerar Phrase
      </button>

      {textoFrase !== "" && <p className="textoFrase">{textoFrase}</p>}
    </div>
  );
}

export default App;
