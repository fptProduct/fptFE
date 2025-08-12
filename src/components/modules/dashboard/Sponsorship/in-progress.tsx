interface InProgressProps {
  name: string;
  status: string;
}
const InProgress = ({ name, status }: InProgressProps) => {
  return (
    <div className="card-border-2 card-border-5 flex items-center justify-between rounded-xl px-4 py-3">
      <p className="text-sm font-medium">{name}</p>
      <div className="background-card-3 card-border-5 rounded-xl px-3 py-2">
        <p className="text-sm font-medium">{status}</p>
      </div>
    </div>
  );
};

export default InProgress;
