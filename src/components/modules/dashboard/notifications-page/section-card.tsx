interface SectionCardProps {
  title: string;
  children: React.ReactNode;
  className?: string;
}

const SectionCard = ({ title, children, className = "" }: SectionCardProps) => {
  return (
    <div className={className}>
      <p className="text-base font-medium text-lavenderGray">{title}</p>
      <div className="mt-3">
        <div className="space-y-[18px]">{children}</div>
      </div>
    </div>
  );
};

export default SectionCard;
