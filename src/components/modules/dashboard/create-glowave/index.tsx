import { useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";

import CommonButton from "@/components/common/button";
import { useDashboard } from "@/components/layouts/dashboard-layout";
import ButtonNavigate from "@/components/modules/dashboard/_components/button-navigate";

import Contact from "@/assets/contact.svg";
import Design from "@/assets/design-icon.png";
import Optione from "@/assets/option.svg";
import Share from "@/assets/share.svg";
import Sheet from "@/assets/sheet.svg";
import Widget from "@/assets/widget.svg";
import { RouteNames } from "@/services/app/route-names";

import ButtonReturn from "../_components/button-return";
import NavBar from "../_components/navbar";

import ButtonNavbarMobile from "./_components/button-navbar-mobile";
import ContactPage from "./_components/contact";
import DesignPage from "./_components/design";
import IphoneLayout from "./_components/iphone-layout";
import Profil from "./_components/profil";
import WidgetPage from "./_components/widget";

type TabType = "profil" | "design" | "widgets" | "contact";

const CreateGlowave = () => {
  // Add background color state
  const [selectedBgColor, setSelectedBgColor] = useState<string>("#ffffff");
  // Add widget background color state
  const [selectedWidgetBgColor, setSelectedWidgetBgColor] =
    useState<string>("#479d9d");
  // Add icon color state for widget text
  const [selectedIconColor, setSelectedIconColor] = useState<string>("#ffffff");

  const { isCollapsed, setIsCollapsed } = useDashboard();
  const [searchParams] = useSearchParams();
  const [activeTab, setActiveTab] = useState<TabType>("profil");
  const [preview, setPreview] = useState<string | null>(null);
  const [formValues, setFormValues] = useState({
    title: "",
    bio: "",
  });
  const [selectedSocialNetworks, setSelectedSocialNetworks] = useState<
    {
      icon: string;
      name: string;
      value: string;
      url?: string;
    }[]
  >([]);

  const navigate = useNavigate();
  // Widget/social state for widgets tab and preview
  const [widgets, setSavedWidgets] = useState<
    {
      icon: string;
      name: string;
      url: string;
    }[]
  >([]);

  // Get profileMode from URL parameters, default to "glowave"
  const profileMode =
    (searchParams.get("mode") as "glowave" | "module") || "glowave";

  const handleTabChange = (tab: TabType) => {
    setActiveTab(tab);
  };

  const handleRedirect = () => {
    navigate(RouteNames.MesGloWave);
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

  const handleSocialNetworkAdd = (network: {
    icon: string;
    name: string;
    value: string;
    url: string;
  }) => {
    setSelectedSocialNetworks([...selectedSocialNetworks, network]);
  };

  const tabs = [
    { id: "profil" as TabType, label: "Profil", icon: Sheet },
    { id: "design" as TabType, label: "Design", icon: Design },
    { id: "widgets" as TabType, label: "Widgets", icon: Widget },
    { id: "contact" as TabType, label: "Contact", icon: Contact },
  ];

  const renderContent = () => {
    switch (activeTab) {
      case "profil":
        return (
          <Profil
            preview={preview}
            onFileChange={handleFileChange}
            onFieldChange={handleFieldChange}
            profileMode={profileMode}
            selectedSocialNetworks={selectedSocialNetworks}
            onSocialNetworkAdd={handleSocialNetworkAdd}
            titleValue={formValues.title}
            bioValue={formValues.bio}
          />
        );
      case "design":
        return (
          <DesignPage
            profileMode={profileMode}
            selectedBgColor={selectedBgColor}
            selectedWidgetBgColor={selectedWidgetBgColor}
            selectedIconColor={selectedIconColor}
            onBgColorChange={setSelectedBgColor}
            onWidgetBgColorChange={setSelectedWidgetBgColor}
            onIconColorChange={setSelectedIconColor}
          />
        );
      case "widgets":
        return (
          <WidgetPage
            profileMode={profileMode}
            widgets={widgets}
            setSavedWidgets={setSavedWidgets}
          />
        );
      case "contact":
        return <ContactPage profileMode={profileMode} />;
      default:
        return null;
    }
  };

  return (
    <>
      <NavBar onToggle={setIsCollapsed} isCollapsed={isCollapsed}>
        <div className="ml-[10px] flex w-full items-center justify-between">
          <ButtonReturn onClick={handleRedirect} />
          <p className="text-lg font-semibold text-white">Ma GloWave</p>

          <div className="hidden justify-center gap-[10px] md:flex">
            <button className="flex items-center gap-2">
              <img src={Optione} alt="Optione" />
              <p className="text-sm font-medium text-lavenderGray">Options</p>
            </button>
            <CommonButton variant="secondary">
              <div className="text-white">
                <img src={Share} alt="Share" className="size-[18px]" />
              </div>

              <p className="text-base font-normal">Partager</p>
            </CommonButton>
            <CommonButton variant="primary" className="">
              <p className="text-base font-normal">Publier</p>
            </CommonButton>
          </div>

          <CommonButton variant="primary" className="md:hidden">
            <p className="text-base font-normal">Publier</p>
          </CommonButton>
        </div>
        <ButtonNavbarMobile
          title={formValues.title}
          bio={formValues.bio}
          preview={preview}
          backgroundColor={selectedBgColor}
          widgets={widgets}
          widgetBackgroundColor={selectedWidgetBgColor}
          widgetTextColor={selectedIconColor}
        />
      </NavBar>

      {/* Split Layout Content */}
      <div className="mt-[72px] flex flex-col pt-[85px] lg:mt-8 lg:min-h-screen lg:flex-row lg:py-0">
        {/* Left Panel - Editing Form */}
        <div className="flex-1 overflow-y-auto p-4 lg:pt-[72px]">
          <div className="mx-auto max-w-[600px]">
            <p className="mb-3 text-center text-base font-medium text-textMeglowave">
              {profileMode === "module"
                ? "Team Support"
                : "GloWave sans modèle"}
            </p>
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
        <div className="hidden min-h-screen bg-darkMode md:block md:min-h-0">
          <p className="mt-10 p-[15px] text-xs text-lavenderGray">Preview</p>
          <div className="flex justify-center pb-20 lg:pb-0">
            <IphoneLayout
              title={formValues.title}
              bio={formValues.bio}
              preview={preview}
              selectedSocialNetworks={selectedSocialNetworks}
              backgroundColor={selectedBgColor}
              widgets={widgets}
              widgetBackgroundColor={selectedWidgetBgColor}
              widgetTextColor={selectedIconColor}
            />
          </div>
        </div>
      </div>
    </>
  );
};

export default CreateGlowave;
