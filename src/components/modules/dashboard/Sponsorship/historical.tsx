interface HistoricalProps {
  name: string;
  daytime: string;
  price: string;
}
const Historical = ({ name, daytime, price }: HistoricalProps) => {
  return (
    <div className="card-border-2 card-border-5 flex items-center justify-between rounded-xl px-4 py-3">
      <div>
        <p className="text-sm font-medium">{name}</p>
        <p className="text-xs font-medium text-lavenderGray">{daytime}</p>
      </div>
      <div className="card-border-2 card-border-6 rounded-xl px-3 py-2">
        <p className="text-sm font-medium text-Green">{price}€</p>
      </div>
    </div>
  );
};

export default Historical;
