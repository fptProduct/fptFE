import { useState } from "react";
import toast from "react-hot-toast";

import AppIcon from "@/components/app/app-icon";
import { LIST_COUNTRIES } from "@/components/app/popup-subcription/components/list-countries";
import DeleteCard from "@/components/common/delete-card";
import Overlay from "@/components/common/overlay";

import useHandleError from "@/hooks/use-handle-error";
import { cn } from "@/lib/utils";
import { UserActions } from "@/services/user/actions";
import {
  DeleteDeliveryAddressRequest,
  DeliveryAddress,
} from "@/services/user/types";

interface AddressItemProps {
  address: DeliveryAddress;
  setIdAddess: React.Dispatch<React.SetStateAction<string>>;
  setIsOpenAddAddressPopup: React.Dispatch<React.SetStateAction<boolean>>;
  fetchDeliveryAddress: () => Promise<void>;
}

const AddressItem = ({
  address,
  setIdAddess,
  setIsOpenAddAddressPopup,
  fetchDeliveryAddress,
}: AddressItemProps) => {
  const handleError = useHandleError();
  const [isOpenDeleteCard, setIsOpenDeleteCard] = useState(false);
  const countryName =
    LIST_COUNTRIES.find((country) => country.code === address.country)?.name ??
    address.country;
  const onEdit = (id: string) => {
    setIdAddess(id);
    setIsOpenAddAddressPopup(true);
  };

  const onDelete = async () => {
    const dataRequest: DeleteDeliveryAddressRequest = {
      addressIds: [address._id],
    };
    try {
      await UserActions.DeleteDeliveryAddress(dataRequest);
      toast.success("L'adresse de livraison a été supprimée.");
      fetchDeliveryAddress();
      setIsOpenDeleteCard(false);
    } catch (error) {
      handleError(error);
    }
  };

  return (
    <div className="input-border flex rounded-[18px] border bg-[#FFFFFF0D] px-4 py-3">
      <div className="flex-1">
        <p className="line-clamp-1 break-all text-sm font-medium">
          {address.firstName} {address.lastName}
        </p>
        <p className="line-clamp-1 flex-1 break-all text-sm font-medium">
          {address.address}
        </p>
        <span className="line-clamp-1 break-all text-xs font-medium text-lavenderGray">
          {address.city}
        </span>
        <span className="line-clamp-1 break-all text-xs font-medium text-lavenderGray">
          {countryName}
        </span>
      </div>
      <div
        className="mr-1 cursor-pointer text-lavenderGray"
        onClick={() => onEdit(address._id)}
      >
        <AppIcon src="/assets/edit-icon.svg#id" width={14} height={14} />
      </div>

      <div
        className="cursor-pointer text-lavenderGray"
        onClick={() => setIsOpenDeleteCard(true)}
      >
        <AppIcon src="/assets/delete-icon.svg#id" width={14} height={14} />
      </div>

      <>
        <Overlay
          isOpen={isOpenDeleteCard}
          onClose={() => setIsOpenDeleteCard(false)}
        />
        <DeleteCard
          className={cn(
            "fixed left-1/2 top-1/2 z-50 -translate-x-1/2 -translate-y-1/2 transition-all duration-300 ease-in-out",
            isOpenDeleteCard ? "opacity-100" : "pointer-events-none opacity-0",
          )}
          title="Supprimer l'adresse"
          onClose={() => setIsOpenDeleteCard(false)}
          handleDelete={onDelete}
        />
      </>
    </div>
  );
};

export default AddressItem;
