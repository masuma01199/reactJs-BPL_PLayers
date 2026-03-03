import { Suspense, useState } from "react";
import { ToastContainer } from "react-toastify";
import "./App.css";

import AvailablePlayers from "./Components/AvailablePlayers/AvailablePlayers";
import SelectedPlayers from "./Components/SelectedPlayers/SelectedPlayers";
import Navber from "./Components/Navber/Navber";

const fetchPlayer = async () => {
  const res = await fetch("/players.json");
  return res.json();
};
const playerPromise = fetchPlayer();

function App() {
  const [availableCoins, setAvailableCoins] = useState(6000000000);
  const [purchasedPlayers, setPurchasedPlayers] = useState([]);
  const [toggle, setToggle] = useState(true);
  const removePlayer = (p) => {
    const filterData = purchasedPlayers.filter(
      (ply) => ply.player_name !== p.player_name,
    );
    setPurchasedPlayers(filterData);
    setAvailableCoins(availableCoins + p.price_bdt);
  };
  return (
    <>
      <Navber availableCoins={availableCoins}></Navber>
      <div className=" max-w-[1200px] mx-auto flex justify-between items-center">
        <h1 className="font-bold text-2xl">
          {toggle
            ? "Available Players"
            : `Selected Players (${purchasedPlayers.length}/6)`}
        </h1>
        <div className="font-bold">
          <button
            onClick={() => setToggle(true)}
            className={`p-3 border-1 border-gray-400 rounded-l-xl border-r-0 ${toggle === true ? "bg-[#E7FE29]" : ""}`}
          >
            Available
          </button>
          <button
            onClick={() => setToggle(false)}
            className={`p-3 border-1 border-gray-400 rounded-r-xl border-l-0 ${toggle === false ? "bg-[#E7FE29]" : ""}`}
          >
            Selected <span>{`(${purchasedPlayers.length})`}</span>
          </button>
        </div>
      </div>
      {toggle === true ? (
        <Suspense
          fallback={
            <span className="loading loading-infinity loading-lg "></span>
          }
        >
          <AvailablePlayers
            setAvailableCoins={setAvailableCoins}
            playerPromise={playerPromise}
            availableCoins={availableCoins}
            purchasedPlayers={purchasedPlayers}
            setPurchasedPlayers={setPurchasedPlayers}
          ></AvailablePlayers>
        </Suspense>
      ) : (
        <SelectedPlayers
          removePlayer={removePlayer}
          purchasedPlayers={purchasedPlayers}
        ></SelectedPlayers>
      )}
      <ToastContainer />
    </>
  );
}

export default App;
