import { useState } from "react";
import "./App.css";
import Header from "./components/Header/Header";
import ProductList from "./components/ProductList/ProductList";

function App() {
  const [gameList, setGameList] = useState([
    {
      id: 1,
      name: "Minecraft",
      price: 25,
      quantity: 5,
      image: "/assets/images/minecraft.jpg",
    },
    {
      id: 2,
      name: "Terraria",
      price: 10,
      quantity: 5,
      image: "/assets/images/terraria.jpg",
    },
    {
      id: 3,
      name: "Valorant",
      price: 25,
      quantity: 0,
      image: "/assets/images/valorant.jpg",
    },
    {
      id: 4,
      name: "World Of Warcraft",
      price: 25,
      quantity: 5,
      image: "/assets/images/wow.jpg",
    },
    {
      id: 5,
      name: "Stardew Valley",
      price: 25,
      quantity: 5,
      image: "/assets/images/stardew_valley.jpg",
    },
  ]);

  function buyHandler(id) {
    setGameList((prevGameList) => {
      return prevGameList.map((game) => {
        if (game.id == id && game.quantity - 1 >= 0) {
          return { ...game, quantity: game.quantity - 1 };
        }
        return game;
      });
    });
  }

  function addHandler(id){
    setGameList(prevGameList => {
      return prevGameList.map(game => game.id == id ? {...game, quantity: game.quantity + 1} : game);
    })
  }

  function deleteHandler(id){
    setGameList(prevGameList => prevGameList.filter(game => game.id != id));
  }

  return (
    <>
      <Header title="GAMESHOP" />
      <ProductList games={gameList} buyHandlerFn={buyHandler} addHandlerFn={addHandler} deleteHandlerFn={deleteHandler} />
    </>
  );
}

export default App;
