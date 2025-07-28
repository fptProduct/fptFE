import BaseInput from "@/components/common/base-input";
import { useDashboard } from "@/components/layouts/dashboard-layout";

import NavBar from "../_components/navbar";

const MesGloWare = () => {
  const { isCollapsed, setIsCollapsed } = useDashboard();

  return (
    <div>
      <NavBar
        onToggle={setIsCollapsed}
        isCollapsed={isCollapsed}
        title="Mes GloWave"
      />
      <div className="bg-glowave-gradient max-h-screen p-6 pt-[72px]">
        <BaseInput className="w-full" />
      </div>
    </div>
  );
};

export default MesGloWare;
