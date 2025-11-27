import { LIST_COUNTRIES } from "@/components/app/popup-subcription/components/list-countries";
import { RadioGroupItem } from "@/components/ui/radio-group";

import { cn } from "@/lib/utils";

interface Address {
  id: string;
  name: string;
  address: string;
  companyName?: string;
  additionalAddress?: string;
  city?: string;
  country?: string;
  postalCode?: string;
  isDefault?: boolean;
}

interface AddressSelectionProps {
  address: Address;
  isLast?: boolean;
}

const AddressSelection = ({ address, isLast }: AddressSelectionProps) => {
  const countryName =
    LIST_COUNTRIES.find((country) => country.code === address.country)?.name ??
    address.country;
  return (
    <div
      className={cn("flex items-start gap-4 p-3", !isLast && "custom-border")}
    >
      <RadioGroupItem value={address.id} className="card-border-3" />
      <div className="flex-1">
        <h3 className="text-base font-semibold text-white">{address.name}</h3>
        <p className="text-sm text-lavenderGray">
          {address.address}, {address.additionalAddress} {address.postalCode}{" "}
          {address.city}, {countryName}
        </p>
      </div>
    </div>
  );
};

export default AddressSelection;
