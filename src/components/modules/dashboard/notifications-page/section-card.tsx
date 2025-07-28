interface SectionCardProps {
  title: string;
  children: React.ReactNode;
}

const SectionCard = ({ title, children }: SectionCardProps) => {
  return (
    <div className="mb-[30px]">
      <p className="text-base font-medium text-lavenderGray">{title}</p>
      <div className="mt-3">
        <div className="space-y-[18px]">{children}</div>
      </div>
    </div>
  );
};

export default SectionCard;
