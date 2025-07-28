import { useState } from "react";

import Logo from "@/assets/Logo.svg";

export interface TeamCardProps {
  name: string;
  count: number;
  id: string;
  onSelect: () => void;
}

export interface Team {
  name: string;
  count: number;
  id: string;
}

export const useTeams = () => {
  const teams: Team[] = [
    {
      name: "Team Vente",
      count: 3,
      id: "GW-846964268-M1",
    },
    {
      name: "Team Support",
      count: 2,
      id: "GW-846964268-M2",
    },
    {
      name: "Team Formation",
      count: 1,
      id: "GW-846964268-M3",
    },
  ];
  return { teams };
};

const TeamCard = ({ name, count, id, onSelect }: TeamCardProps) => {
  const [isChecked, setIsChecked] = useState(false);
  return (
    <div className="flex flex-col gap-2 rounded-xl border border-white/10 bg-GunmetalGray/30 p-4 backdrop-blur-md">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <h3 className="text-lg font-medium text-white">{name}</h3>
        </div>
        <input
          type="checkbox"
          className="peer sr-only"
          checked={isChecked}
          onChange={(e) => setIsChecked(e.target.checked)}
        />
        <div className="relative size-4 rounded-[4px] border border-lavenderGray bg-transparent transition-all duration-200 peer-checked:border-none peer-checked:bg-[#7B3FE4] md:size-4">
          {/* checkbox icon */}
          <svg
            className={`absolute left-1/2 top-1/2 size-3 -translate-x-1/2 -translate-y-1/2 transform text-white transition-opacity duration-200 md:size-4 ${
              isChecked ? "opacity-100" : "opacity-0"
            }`}
            viewBox="0 0 24 24"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M5 13L9 17L19 7"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>
      </div>

      <div className="flex items-center gap-1">
        <span className="flex items-center gap-1 rounded-[20px] border-boderSidebar bg-lavenderGray/30 px-3 py-2 text-sm text-lavenderGray">
          <img src={Logo} alt="logo" className="size-4" />
          {count} GloWave
        </span>
        <p className="text-sm text-lavenderGray">{id}</p>
      </div>

      <button
        onClick={() => onSelect()}
        className="mt-2 w-full rounded-lg bg-lightGray/30 py-2 text-sm text-white backdrop-blur-md transition-colors hover:bg-lightGray/40"
      >
        Sélectionner
      </button>
    </div>
  );
};

export const TeamList = () => {
  const { teams } = useTeams();

  return (
    <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
      {teams.map((team) => (
        <TeamCard
          key={team.id}
          name={team.name}
          count={team.count}
          id={team.id}
          onSelect={() => {
            // Handle team selection
            console.log("Selected team:", team.id);
          }}
        />
      ))}
    </div>
  );
};

export default TeamCard;
