import AppIcon from "@/components/app/app-icon";

type ProductCardProps = {
  title: string;
  description: string;
  price: number;
  onClick?: () => void;
};

const ProductCard = ({
  title,
  description,
  price,
  onClick,
}: ProductCardProps) => {
  return (
    <div
      className="flex-1 cursor-pointer sm:w-[316px] sm:flex-none"
      onClick={onClick}
    >
      <div className="card-border-2 rounded-xl py-3 flex-center">
        <AppIcon src="/assets/card-pvc-icon.svg" width={200} height={158} />
      </div>
      <div className="mt-3 flex flex-col gap-1">
        <h3 className="text-lg font-semibold">{title}</h3>
        <p className="text-sm font-medium text-lavenderGray">{description}</p>
        <p>
          {price.toLocaleString("fr-FR", {
            minimumFractionDigits: 2,
            maximumFractionDigits: 2,
          })}
          €
        </p>
      </div>
    </div>
  );
};

export default ProductCard;
