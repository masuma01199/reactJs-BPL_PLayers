import React from "react";
import navImg from "../../assets/logo.png";
const Navber = ({ availableCoins }) => {
  return (
    <div class="navbar max-w-[1200px] mx-auto">
      <div class="flex-1">
        <a class=" text-xl">
          <img className="w-[60px] h-[60px]" src={navImg} alt="" />
        </a>
      </div>
      <div>
        <ul className="flex justify-between gap-[10px]">
          <li className="bcg-[#13131370] ">Home</li>
          <li className="bcg-[#13131370]">Features</li>
          <li className="bcg-[#13131370]">Teams</li>
          <li className="bcg-[#13131370]">Schedules</li>
          <span>{availableCoins}</span>
          <span>coin</span>
        </ul>
      </div>
    </div>
  );
};

export default Navber;
