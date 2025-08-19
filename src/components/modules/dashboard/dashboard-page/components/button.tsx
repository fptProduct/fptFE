interface ButtonProps {
  title: string;
  onClick?: () => void;
}

const Button = ({ title, onClick }: ButtonProps) => {
  return (
    <button
      className="relative flex h-[382px] cursor-pointer items-start justify-start overflow-hidden rounded-md border text-left transition-all duration-200 hover:bg-white hover:bg-opacity-10"
      onClick={onClick}
    >
      <div className="pointer-events-none absolute inset-0 bg-white opacity-5" />

      <p className="relative z-10 px-[10px] py-[10px] text-lg font-semibold leading-[100%] tracking-[0%] text-lavenderGray">
        {title}
      </p>
    </button>
  );
};

export default Button;
