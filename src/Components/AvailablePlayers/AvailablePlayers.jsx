import React, { use } from "react";
// import logoImg from "../../assets/user_1.png";
import PlayerCard from "../PlayerCard/PlayerCard";

const AvailablePlayers = ({
  playerPromise,
  setAvailableCoins,
  availableCoins,
  purchasedPlayers,
  setPurchasedPlayers,
}) => {
  const playersData = use(playerPromise);
  console.log(playersData);

  return (
    <div className="max-w-[1200px] mx-auto grid grid-cols-3 gap-4">
      {playersData.map((player) => (
        <PlayerCard
          setAvailableCoins={setAvailableCoins}
          player={player}
          availableCoins={availableCoins}
          purchasedPlayers={purchasedPlayers}
          setPurchasedPlayers={setPurchasedPlayers}
        ></PlayerCard>
      ))}
    </div>
  );
};

export default AvailablePlayers;
