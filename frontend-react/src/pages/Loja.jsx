import { useState, useEffect } from "react";
import { listarPocoes } from "../api.js";
import PocaoCard from "../components/PocaoCard.jsx";

export default function Loja() {
  const [pocoes, setPocoes] = useState([]);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState(null);

  useEffect(() => {
    listarPocoes()
      .then((dados) => setPocoes(dados))
      .catch((e) => setErro(e.message))
      .finally(() => setCarregando(false));
  }, []);

  return (
    <>
      <section className="hero">
        <div className="container">
          <h1>Poções &amp; Soluções</h1>
          <p className="subtitulo">
            Localizada no Beco da Última Saída, a loja de Annabelle Merigold
            oferece as mais finas poções artesanais para todas as ocasiões —
            inspiração, beleza, verdade e muito mais.
          </p>
        </div>
      </section>

      <section id="produtos">
        <div className="container">
          <h2>Nossas Poções</h2>
          <p className="subtitulo">Escolha sua poção e transforme o seu dia.</p>

          {carregando && <div className="aviso">Carregando poções…</div>}

          {erro && (
            <div className="aviso erro">
              {erro} — o back-end está rodando em http://localhost:3000 ?
            </div>
          )}

          {!carregando && !erro && (
            <div className="produtos-grid">
              {pocoes.map((pocao) => (
                <PocaoCard key={pocao.id} pocao={pocao} />
              ))}
            </div>
          )}
        </div>
      </section>

      <section id="historia">
        <div className="container">
          <h2>Nossa História</h2>
          <p className="subtitulo">
            Fundada em 1867, a Poções &amp; Soluções atravessou gerações
            servindo bruxos, curiosos e aventureiros.
          </p>
          <div className="historia-grid">
            <img
              src="https://placehold.co/400x300/2a2017/b6a98f?text=1867+%E2%80%94+Fundacao"
              alt="A fundação da loja em 1867"
            />
            <img
              src="https://placehold.co/400x300/2a2017/b6a98f?text=O+Caldeirao+Original"
              alt="O caldeirão original"
            />
            <img
              src="https://placehold.co/400x300/2a2017/b6a98f?text=Annabelle+Merigold"
              alt="Annabelle Merigold"
            />
          </div>
        </div>
      </section>

      <footer id="contato" className="site-footer">
        <div className="container">
          <div>
            <h3>Poções &amp; Soluções</h3>
            <p>Beco da Última Saída, nº 1867</p>
            <p>Aberto de lua nova a lua cheia</p>
          </div>
          <div>
            <h3>Contato</h3>
            <p>coruja@pocoesesolucoes.bruxo</p>
            <p>(16) 1867-0001</p>
          </div>
          <div>
            <h3>Atendimento</h3>
            <p>Annabelle Merigold — Mestre Alquimista</p>
          </div>
        </div>
      </footer>
    </>
  );
}
