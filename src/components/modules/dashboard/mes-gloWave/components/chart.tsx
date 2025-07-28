interface ChartProps {
  title: string;
}
const Chart = ({ title }: ChartProps) => {
  return (
    <div className="relative h-[250px] overflow-hidden rounded-md border-[1.5px] border-[rgba(255,255,255,0.1)] text-left">
      {/* lớp nền mờ */}
      <div className="pointer-events-none absolute inset-0 bg-white opacity-5" />

      {/* nội dung bên trên */}
      <p className="relative z-10 px-[10px] py-[10px] text-lg font-semibold leading-[100%] tracking-[0%] text-lavenderGray">
        {title}
      </p>
    </div>
  );
};

export default Chart;
