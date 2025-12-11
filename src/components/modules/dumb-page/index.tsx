// import { useRef } from "react";

import PopupGenMe from "@/components/app/popup-gen-me";

// import ExportCard, { ExportCardHandle } from "@/components/app/export-card";

const DumbPage = () => {
  // const cardRef = useRef<ExportCardHandle>(null);

  // const handleClick = async () => {
  //   const uri = await cardRef.current?.handleExport();
  //   if (uri) {
  //     console.log("exported uri", uri);
  //   }
  // };

  return (
    <div>
      {/* <ExportCard
        ref={cardRef}
        text1="Prénom Nom"
        text2="Entreprise"
        glowaveId="123"
      />
      <button onClick={handleClick}>Click me</button> */}
      <PopupGenMe onClose={() => alert("close")} />
    </div>
  );
};

export default DumbPage;
