interface TitleCommonProps {
  title: string;
  width?: number;

  className?: string;
}

const TitleCommon = ({
  title,
  width,

  className,
}: TitleCommonProps) => {
  return (
    <p
      style={{
        background: "var(--gradient-text)",
        WebkitBackgroundClip: "text",
        WebkitTextFillColor: "transparent",
        width: `${width}px`,
      }}
      className={`text-center font-bold leading-[52px] ${className || ""}`}
    >
      {title}
    </p>
  );
};

export default TitleCommon;
