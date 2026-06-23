const API_URL = "http://localhost:3000/api/pocoes";

export async function listarPocoes() {
  const resposta = await fetch(API_URL);
  if (!resposta.ok) {
    throw new Error("Não foi possível carregar as poções.");
  }
  return resposta.json();
}

export async function criarPocao(dados) {
  const resposta = await fetch(API_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(dados),
  });
  if (!resposta.ok) {
    const erro = await resposta.json().catch(() => ({}));
    throw new Error(erro.erro || "Não foi possível cadastrar a poção.");
  }
  return resposta.json();
}

export async function removerPocao(id) {
  const resposta = await fetch(`${API_URL}/${id}`, { method: "DELETE" });
  if (!resposta.ok) {
    throw new Error("Não foi possível remover a poção.");
  }
}
