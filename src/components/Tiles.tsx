import React from "react";
import { NavLink } from "react-router-dom";

interface TileData {
  title: string;
  desc: string;
  img: string;
  link: string;
}
interface TilesProps {
  tileData: TileData[];
}
const Tiles: React.FC<TilesProps> = ({ tileData }) => {
  return (
    <div className="flex flex-wrap justify-center gap-10 max-w-7xl mx-auto px-6 py-10">
      {tileData.map((item, index) => (
        <NavLink to={item.link} key={index} className="relative group w-80 h-64 overflow-hidden rounded-xl p-[2px]">
          <div className="absolute inset-[-1000%] animate-border-spin bg-[conic-gradient(from_90deg_at_50%_50%,#E2E8F0_0%,#3B82F6_50%,#E2E8F0_100%)]" />
          <div className="relative h-full w-full rounded-xl bg-white flex flex-col items-center justify-between overflow-hidden group-hover:scale-99 ">
            <img
              src={item.img}
              alt={item.title}
              className="w-full h-40 object-contain p-4 bg-gray-50"
            />
            <div className="p-4 text-center bg-white w-full">
              <h3 className="text-lg font-bold text-gray-800">{item.title}</h3>
              <p className="text-sm text-gray-500 mt-1">{item.desc}</p>
            </div>
          </div>
        </NavLink>
      ))}
    </div>
  );
};

export default Tiles