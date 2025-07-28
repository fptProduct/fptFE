import TeamCard from "./team-items";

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
        />
      ))}
    </div>
  );
};

export default TeamList;
