interface GlowaveTypeProps {
  title: string;
  content: string;
}

const GlowaveType = ({ title, content }: GlowaveTypeProps) => {
  return (
    <div className="group relative flex cursor-pointer justify-center">
      <p className="text-base">{title}</p>
      <p className="mt-[1px] text-xs font-medium">?</p>
      <p className="input-border background-calendar filter-blur absolute top-full z-50 hidden w-max max-w-[232px] rounded-xl border p-[5px] text-sm font-medium text-white group-hover:block">
        {content}
      </p>
    </div>
  );
};

export default GlowaveType;
