interface BaseLabelProps {
  title: string;
}
const BaseLabel = ({ title }: BaseLabelProps) => {
  return (
    <label className="text-lavenderGray text-sm font-medium">{title}</label>
  );
};

export default BaseLabel;
