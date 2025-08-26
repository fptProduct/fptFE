import AppIcon from "@/components/app/app-icon";

export type TabSuperAdminType = "client" | "dealer" | "popup";

interface TabSuperAdminProps {
  isClose?: boolean;
  onClose?: (e: React.MouseEvent) => void;
  type: TabSuperAdminType;
}

const TabSuperAdminConfig = {
  client: {
    borderColor: "#7386FF",
    textColor: "#7386FF",
    label: "Client",
  },
  dealer: {
    borderColor: "#DDDD98",
    textColor: "#DDDD98",
    label: "Revendeur",
  },
  popup: {
    borderColor: "#FA99FF",
    textColor: "#FA99FF",
    label: "Popup",
  },
};
const TabSuperAdmin = ({
  isClose = false,
  onClose,
  type = "client",
}: TabSuperAdminProps) => {
  const config = TabSuperAdminConfig[type];
  return (
    <div
      className="flex h-6 items-center justify-center gap-[5px] rounded-2xl border p-2"
      style={{ borderColor: config.borderColor, color: config.textColor }}
    >
      <span className="text-sm font-medium">{config.label}</span>
      {isClose && (
        <div className="mt-[2px]" onClick={onClose}>
          <AppIcon src="/assets/Close.svg#id" width={14} height={14} />
        </div>
      )}
    </div>
  );
};

export default TabSuperAdmin;
