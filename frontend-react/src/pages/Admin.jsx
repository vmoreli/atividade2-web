import { useState, useEffect } from "react";
import { listarPocoes, criarPocao, removerPocao } from "../api.js";

export default function Admin() {
  const [pocoes, setPocoes] = useState([]);
  const [feedback, setFeedback] = useState(null);

  const [form, setForm] = useState({
    nome: "",
    descricao: "",
    imagem: "",
    preco: "",
  });

  async function carregar() {
    try {
      const dados = await listarPocoes();
      setPocoes(dados);
    } catch (e) {
      setFeedback({ tipo: "erro", texto: "Erro ao carregar. Back-end no ar?" });
    }
  }

  useEffect(() => {
    carregar();
  }, []);

  function aoDigitar(evento) {
    const { name, value } = evento.target;
    setForm((anterior) => ({ ...anterior, [name]: value }));
  }

  async function aoEnviar(evento) {
    evento.preventDefault();
    try {
      await criarPocao({
        nome: form.nome.trim(),
        descricao: form.descricao.trim(),
        imagem: form.imagem.trim(),
        preco: Number(form.preco),
      });
      setFeedback({ tipo: "sucesso", texto: `Poção "${form.nome}" cadastrada!` });
      setForm({ nome: "", descricao: "", imagem: "", preco: "" });
      carregar();
    } catch (e) {
      setFeedback({ tipo: "erro", texto: e.message });
    }
  }

  async function aoRemover(pocao) {
    if (!confirm(`Remover a poção "${pocao.nome}"?`)) return;
    try {
      await removerPocao(pocao.id);
      setFeedback({ tipo: "sucesso", texto: `Poção "${pocao.nome}" removida.` });
      carregar();
    } catch (e) {
      setFeedback({ tipo: "erro", texto: "Não foi possível remover." });
    }
  }

  return (
    <>
      <section>
        <div className="container">
          <h2>Cadastrar nova poção</h2>
          <p className="subtitulo">
            O campo "imagem" recebe a URL de uma imagem (salvamos apenas o link).
          </p>

          <form className="form-card" onSubmit={aoEnviar}>
            <div className="campo">
              <label htmlFor="nome">Nome *</label>
              <input
                id="nome"
                name="nome"
                type="text"
                value={form.nome}
                onChange={aoDigitar}
                required
              />
            </div>

            <div className="campo">
              <label htmlFor="descricao">Descrição *</label>
              <textarea
                id="descricao"
                name="descricao"
                value={form.descricao}
                onChange={aoDigitar}
                required
              />
            </div>

            <div className="campo">
              <label htmlFor="imagem">URL da imagem</label>
              <input
                id="imagem"
                name="imagem"
                type="url"
                placeholder="https://..."
                value={form.imagem}
                onChange={aoDigitar}
              />
            </div>

            <div className="campo">
              <label htmlFor="preco">Preço (em moedas) *</label>
              <input
                id="preco"
                name="preco"
                type="number"
                min="0"
                step="1"
                value={form.preco}
                onChange={aoDigitar}
                required
              />
            </div>

            <button type="submit" className="btn btn-primario">
              Cadastrar poção
            </button>

            {feedback && (
              <div className={`feedback ${feedback.tipo}`}>{feedback.texto}</div>
            )}
          </form>
        </div>
      </section>

      <section>
        <div className="container">
          <h2>Poções cadastradas</h2>

          {pocoes.length === 0 ? (
            <div className="aviso">Nenhuma poção cadastrada.</div>
          ) : (
            <table className="tabela">
              <thead>
                <tr>
                  <th>Imagem</th>
                  <th>Nome</th>
                  <th>Descrição</th>
                  <th>Preço</th>
                  <th>Ações</th>
                </tr>
              </thead>
              <tbody>
                {pocoes.map((pocao) => (
                  <tr key={pocao.id}>
                    <td>
                      <img
                        src={
                          pocao.imagem ||
                          "https://placehold.co/48x48/1f1812/b6a98f?text=%3F"
                        }
                        alt={pocao.nome}
                      />
                    </td>
                    <td>{pocao.nome}</td>
                    <td>{pocao.descricao}</td>
                    <td>{Number(pocao.preco)} moedas</td>
                    <td>
                      <button
                        className="btn btn-perigo"
                        type="button"
                        onClick={() => aoRemover(pocao)}
                      >
                        Remover
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </section>
    </>
  );
}
