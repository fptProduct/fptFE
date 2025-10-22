import AppIcon from "@/components/app/app-icon";

type ProductCardProps = {
  title: string;
  description: string;
  price: string;
  onClick?: (price: string) => void;
};

const ProductCard = ({
  title,
  description,
  price,
  onClick,
}: ProductCardProps) => {
  return (
    <div className="w-[316px] cursor-pointer" onClick={() => onClick?.(price)}>
      <div className="card-border-2 rounded-xl px-[58px] py-3">
        <AppIcon src="/assets/card-pvc-icon.svg" width={200} height={158} />
      </div>
      <div className="mt-3 flex flex-col gap-1">
        <h3 className="text-lg font-semibold">{title}</h3>
        <p className="text-sm font-medium text-lavenderGray">{description}</p>
        <p>{price}€</p>
      </div>
    </div>
  );
};

export default ProductCard;
