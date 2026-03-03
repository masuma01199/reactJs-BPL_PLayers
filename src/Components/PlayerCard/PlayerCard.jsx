import React, { useState } from "react";
import logoImg from "../../assets/user_1.png";
import { toast } from "react-toastify";
const PlayerCard = ({
  player,
  setAvailableCoins,
  availableCoins,
  purchasedPlayers,
  setPurchasedPlayers,
}) => {
  const [isSelected, setIsSelected] = useState(false);
  const handleSelected = (playerData) => {
    if (availableCoins < playerData.price_bdt) {
      toast("Not Enough coins");
      return;
    }
    if (purchasedPlayers.length === 6) {
      toast("Six players already selected");
      return;
    }
    setIsSelected(true);
    setAvailableCoins(availableCoins - playerData.price_bdt);
    setPurchasedPlayers([...purchasedPlayers, playerData]);
    toast(`Successfully purchased ${playerData.player_name}`);
  };
  return (
    <div className="card bg-base-100 w-96 shadow-sm p-4">
      <figure>
        <img
          className="w-full h-[300px] object-cover"
          src={player.player_image}
          alt="Shoes"
        />
      </figure>
      <div className="mt-4">
        <div className="flex items-center gap-2">
          <img src={logoImg} alt="" />
          <h2 className="card-title">{player.player_name}</h2>
        </div>
        <div className="flex justify-between mt-4 mb-4">
          <span className="text-[#13131370]">
            <i class="fa-solid fa-flag"></i> {player.player_country}
          </span>
          <p className="bg-[#f3efef] w-[119px] h-[36px] text-center pt-2 text-wrap">
            {player.playing_role}
          </p>
        </div>
        <div className="border-t-2 border-gray-200 ">
          <h3 className="mt-4 font-bold">Rating: {player.rating}</h3>
        </div>
        <div className="flex justify-between align-middle items-center mb-3">
          <h3 className="font-bold">{player.batting_style}</h3>
          <h3 className="text-[#13131370]">{player.bowling_style}</h3>
        </div>
        <div className="flex justify-between">
          <p className="font-bold">Price: {player.price_bdt}</p>
          <button
            disabled={isSelected}
            onClick={() => {
              handleSelected(player);
            }}
            className="btn"
          >
            {isSelected ? "Selected" : "Choose Player"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default PlayerCard;
