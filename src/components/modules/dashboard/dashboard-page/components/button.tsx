import CommonButton from "@/components/common/button";

interface ButtonProps {
  title: string;
  img: string;
  buttonClick?: string;
  onClick?: () => void;
}

const Button = ({ title, img, buttonClick, onClick }: ButtonProps) => {
  return (
    <button
      className="member-background card-border-5 flex cursor-pointer flex-col items-start gap-3 rounded-md border p-3 transition-all duration-200 hover:bg-white hover:bg-opacity-10"
      onClick={onClick}
    >
      {/* <div className="bg-darkCharcoal h-[160px] w-full rounded-[18px] p-[5px] flex-center"></div> */}
      <div className="aspect-[266/160] w-full overflow-hidden">
        <img src={img} alt="" className="block w-full object-cover" />
      </div>

      <div className="flex h-[133px] flex-col justify-between">
        <p className="text-left text-2xl font-semibold text-white">{title}</p>

        <CommonButton
          title="Voir le pack"
          className="w-[210px] text-base font-normal"
          onClick={onClick}
        >
          {buttonClick}
        </CommonButton>
      </div>
    </button>
  );
};

export default Button;
