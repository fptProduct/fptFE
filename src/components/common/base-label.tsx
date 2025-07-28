interface BaseLabelProps {
  title: string;
}
const BaseLabel = ({ title }: BaseLabelProps) => {
  return (
    <label className="text-sm font-medium text-lavenderGray">{title}</label>
  );
};

export default BaseLabel;
