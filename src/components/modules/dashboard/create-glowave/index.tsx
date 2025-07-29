import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { useSearchParams } from "react-router-dom";
import { zodResolver } from "@hookform/resolvers/zod";

import CommonButton from "@/components/common/button";
import { useDashboard } from "@/components/layouts/dashboard-layout";
import ButtonNavigate from "@/components/modules/dashboard/_components/button-navigate";

import Contact from "@/assets/contact.svg";
import Optione from "@/assets/option.svg";
import Right from "@/assets/right.svg";
import Share from "@/assets/share.svg";
import Sheet from "@/assets/sheet.svg";
import Widget from "@/assets/widget.svg";

import NavBar from "../_components/navbar";

import IphoneLayout from "./_components/iphone-layout";
import Profil, {
  type ProfileFormValues,
  profileSchema,
} from "./_components/profil";

type TabType = "profil" | "design" | "widgets" | "contact";

const CreateGlowave = () => {
  const { isCollapsed, setIsCollapsed } = useDashboard();
  const [searchParams, setSearchParams] = useSearchParams();

  // Get state from URL or default to "profil"
  const currentState = searchParams.get("state") as TabType;
  const [activeTab, setActiveTab] = useState<TabType>(
    currentState &&
      ["profil", "design", "widgets", "contact"].includes(currentState)
      ? currentState
      : "profil",
  );

  const [preview, setPreview] = useState<string | null>(null);
  const [formValues, setFormValues] = useState({
    title: "",
    bio: "",
  });

  // Update URL when state changes
  useEffect(() => {
    if (activeTab !== currentState) {
      setSearchParams({ state: activeTab });
    }
  }, [activeTab, currentState, setSearchParams]);

  const { control } = useForm<ProfileFormValues>({
    resolver: zodResolver(profileSchema),
    defaultValues: {
      title: "",
      name: "",
      bio: "",
    },
  });

  const handleTabChange = (tab: TabType) => {
    setActiveTab(tab);
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const url = URL.createObjectURL(file);
      setPreview(url);
    }
  };

  const handleFieldChange = (field: string, value: string) => {
    setFormValues((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const tabs = [
    { id: "profil" as TabType, label: "Profil", icon: Sheet },
    { id: "design" as TabType, label: "Design", icon: Widget },
    { id: "widgets" as TabType, label: "Widgets", icon: Widget },
    { id: "contact" as TabType, label: "Contact", icon: Contact },
  ];

  const renderContent = () => {
    switch (activeTab) {
      case "profil":
        return (
          <Profil
            control={control}
            preview={preview}
            onFileChange={handleFileChange}
            onFieldChange={handleFieldChange}
          />
        );
      case "design":
        return <div>Design Content</div>;
      case "widgets":
        return <div>Widgets Content</div>;
      case "contact":
        return <div>Contact Content</div>;
      default:
        return null;
    }
  };

  return (
    <div>
      <NavBar onToggle={setIsCollapsed} isCollapsed={isCollapsed}>
        <div className="ml-[10px] flex w-full items-center justify-between">
          <button className="flex items-center gap-3 rounded-[6px] bg-GunmetalGray px-2 py-[6px]">
            <img src={Right} alt="right" className="h-2 w-1" />
            <p className="text-sm font-medium">Retour</p>
          </button>
          <p className="text-lg font-semibold text-white">Ma GloWave</p>
          <div className="flex justify-center gap-[10px]">
            <button className="flex items-center gap-2">
              <img src={Optione} alt="Optione" />
              <p className="text-sm font-medium text-lavenderGray">Options</p>
            </button>
            <CommonButton variant="secondary" className="">
              <img src={Share} alt="Share" className="size-[18px]" />
              <p className="text-base font-normal">Partager</p>
            </CommonButton>
            <CommonButton variant="primary" className="">
              <p className="text-base font-normal">Publier</p>
            </CommonButton>
          </div>
        </div>
      </NavBar>

      {/* Split Layout Content */}
      <div className="mt-8 flex h-full">
        {/* Left Panel - Editing Form */}
        <div className="flex-1 overflow-y-auto p-4 py-[72px]">
          <div className="mx-auto max-w-[600px]">
            <div className="mb-[30px] flex items-center justify-center">
              <div className="flex items-center rounded-full border-2 border-lightGray p-1">
                {tabs.map((tab) => (
                  <ButtonNavigate
                    key={tab.id}
                    onClick={() => handleTabChange(tab.id)}
                    isActive={activeTab === tab.id}
                    icon={tab.icon}
                    iconClassName="size-5"
                  >
                    {tab.label}
                  </ButtonNavigate>
                ))}
              </div>
            </div>

            {/* Form Content */}
            {renderContent()}
          </div>
        </div>

        {/* Right Panel - Preview */}
        <div className="bg-[#1C1C1E]">
          <p className="mt-10 p-[15px] text-xs text-lavenderGray">Preview</p>
          <IphoneLayout
            title={formValues.title}
            bio={formValues.bio}
            preview={preview}
          />
        </div>
      </div>
    </div>
  );
};

export default CreateGlowave;
