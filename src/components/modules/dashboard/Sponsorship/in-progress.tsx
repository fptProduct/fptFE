interface InProgressProps {
  name: string;
  isPaid: boolean;
}
const InProgress = ({ name, isPaid }: InProgressProps) => {
  return (
    <div className="card-border-2 card-border-5 flex items-center justify-between rounded-xl px-4 py-3">
      <p className="text-sm font-medium">{name}</p>
      {isPaid && (
        <div className="background-card-3 card-border-5 rounded-xl px-3 py-2">
          <p className="text-sm font-medium">En attente</p>
        </div>
      )}
    </div>
  );
};

export default InProgress;
