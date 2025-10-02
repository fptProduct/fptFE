import ResellerAccount from "./reseller-account";

interface AddAccountPopupProps {
  onClose: () => void;
}
const AddAccountPopup = ({ onClose }: AddAccountPopupProps) => {
  return (
    <div className="fixed inset-0 z-50 h-screen bg-blackViolet">
      <div className="flex justify-between px-[15px] py-[18px]">
        <div className="flex items-center gap-[10px]">
          <img src="/assets/logo-color.svg#id" alt="" className="size-6" />
          <p className="text-sm font-medium text-lavenderGray">SuperAdmin</p>
        </div>

        <button
          className="text-sm font-medium text-lavenderGray"
          onClick={onClose}
        >
          Retour
        </button>
      </div>
      <div className="flex h-[calc(100vh-70px)] w-full justify-center overflow-auto">
        <ResellerAccount />
      </div>
    </div>
  );
};

export default AddAccountPopup;
