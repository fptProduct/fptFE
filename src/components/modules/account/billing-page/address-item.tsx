import AppIcon from "@/components/app/app-icon";

interface AddressItemProps {
  setIdAddess: React.Dispatch<React.SetStateAction<string>>;
  setIsOpenAddAddressPopup: React.Dispatch<React.SetStateAction<boolean>>;
}

const AddressItem = ({
  setIdAddess,
  setIsOpenAddAddressPopup,
}: AddressItemProps) => {
  const onEdit = () => {
    setIdAddess("1");
    setIsOpenAddAddressPopup(true);
  };
  return (
    <div className="input-border flex rounded-[18px] border bg-[#FFFFFF0D] px-4 py-3">
      <div className="flex-1">
        <p className="line-clamp-1 flex-1 break-all text-sm font-medium">
          Dr. Ing. h.c. F. Porsche AG
        </p>
        <p className="line-clamp-1 break-all text-sm font-medium">
          Kévin Estre
        </p>
        <span className="line-clamp-1 break-all text-xs font-medium text-lavenderGray">
          Paris
        </span>
        <span className="line-clamp-1 break-all text-xs font-medium text-lavenderGray">
          France
        </span>
      </div>
      <div className="cursor-pointer text-lavenderGray" onClick={onEdit}>
        <AppIcon src="/assets/edit-icon.svg#id" width={14} height={14} />
      </div>
    </div>
  );
};

export default AddressItem;
