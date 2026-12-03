import "./ProductCard.css";

export default function ProductCard({ gameInfo, buyHandlerFn, addHandlerFn, deleteHandlerFn }) {
  console.log(gameInfo.image);
  return (
    <div className="game-card">
      <img src={gameInfo.image} alt={`${gameInfo.name} image`} />

      <div className="info" style={{background: gameInfo.quantity == 0 ? "var(--qunatity-zero-bg)" : "var(--card-bg)"}}>
        <h6>{gameInfo.name}</h6>
        <p className="price">{gameInfo.price.toFixed(2).replace(".", ",")} €</p>
        <p className="quantity">Liko: {gameInfo.quantity || "Išparduota"}</p>

        <button type="button" className="buy-button" onClick={() => buyHandlerFn(gameInfo.id)} disabled={gameInfo.quantity == 0}>
          Pirkti
        </button>
        <button type="button" className="add-button" onClick={() => addHandlerFn(gameInfo.id)}>
          Papildyti
        </button>
        <button type="button" className="delete-button" onClick={() => deleteHandlerFn(gameInfo.id)}>
          Pašalinti
        </button>
      </div>
    </div>
  );
}
