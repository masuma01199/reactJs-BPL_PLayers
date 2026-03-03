import React from "react";

const SelectedCard = ({ player, removePlayer }) => {
  const handleRemove = () => {
    removePlayer(player);
  };
  return (
    <div className=" border-2 border-gray-100 p-4 rounded-xl flex justify-between items-center mt-3">
      <div className="flex items-center">
        <img
          src={player.player_image}
          className="w-[100px] h-[100px] rounded-xl"
          alt=""
        />
        <div className="ml-3">
          <h1>{player.player_name}</h1>
          <p className="text-xs">{player.playing_role}</p>
        </div>
      </div>
      <div onClick={handleRemove}>
        <i class="fa-solid fa-trash-can"></i>
      </div>
    </div>
  );
};

export default SelectedCard;
