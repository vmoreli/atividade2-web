export default function PocaoCard({ pocao }) {
  const imagem =
    pocao.imagem || "https://placehold.co/400x400/1f1812/b6a98f?text=Sem+imagem";

  function comprar() {
    alert(
      `Você adicionou "${pocao.nome}" ao caldeirão! (compra ainda não implementada)`
    );
  }

  return (
    <article className="card">
      <img src={imagem} alt={pocao.nome} />
      <div className="card-corpo">
        <h3>{pocao.nome}</h3>
        <p className="card-descricao">{pocao.descricao}</p>
        <div className="card-preco">{Number(pocao.preco)} moedas</div>
        <button className="btn btn-primario" type="button" onClick={comprar}>
          Comprar
        </button>
      </div>
    </article>
  );
}
