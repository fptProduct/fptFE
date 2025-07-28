interface ButtonProps {
  title: string;
}
const Button = ({ title }: ButtonProps) => {
  return (
    <button className="relative flex h-[382px] items-start justify-start overflow-hidden rounded-md border text-left">
      <div className="pointer-events-none absolute inset-0 bg-white opacity-5" />

      <p className="relative z-10 px-[10px] py-[10px] text-lg font-semibold leading-[100%] tracking-[0%] text-lavenderGray">
        {title}
      </p>
    </button>
  );
};

export default Button;
