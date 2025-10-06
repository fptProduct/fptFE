import { useRef } from "react";
import { motion } from "framer-motion";

import BaseInput from "@/components/common/base-input";
import BaseLabel from "@/components/common/base-label";
import CloseButton from "@/components/common/close-button";

import useClickOutside from "@/hooks/use-click-outside";
import { cn } from "@/lib/utils";

interface ContactPopupProps {
  onClose: () => void;
  contactData?: {
    lastName: string;
    firstName: string;
    phoneNumber: string;
    email: string;
  };
}

const ContactPopup = ({ onClose, contactData }: ContactPopupProps) => {
  const contactRef = useRef<HTMLDivElement>(null);

  useClickOutside(contactRef, onClose);

  return (
    <div
      ref={contactRef}
      className="background-calendar filter-blur mx-auto h-full w-full max-w-sm overflow-y-auto rounded-2xl p-3 scrollbar-hide sm:max-w-md"
    >
      <div className={cn("flex items-center justify-between")}>
        <p className="text-base font-medium text-white">
          Ajouter au répertoire
        </p>
        <CloseButton
          onClose={onClose}
          className="rounded-full bg-[#FFFFFF1F]"
          classNameContent="text-white"
        />
      </div>
      <motion.div
        initial={false}
        transition={{ type: "spring", stiffness: 200, damping: 25 }}
        className="flex flex-col gap-4 pb-3"
      >
        {/* Prénom */}
        <div>
          <BaseLabel title="Prénom" className="text-white/40" />
          <BaseInput
            placeholder="Aucune information"
            value={contactData?.firstName ?? ""}
            classNameInput="placeholder:text-white/40"
            disabled
          />
        </div>
        {/* Nom */}
        <div>
          <BaseLabel title="Nom" className="text-white/40" />
          <BaseInput
            placeholder="Aucune information"
            value={contactData?.lastName ?? ""}
            classNameInput="placeholder:text-white/40"
            disabled
          />
        </div>
        {/* Email */}
        <div>
          <BaseLabel title="Email" className="text-white/40" />
          <BaseInput
            placeholder="Aucune information"
            value={contactData?.email ?? ""}
            classNameInput="placeholder:text-white/40"
            disabled
          />
        </div>
        {/* Téléphone */}
        <div>
          <BaseLabel title="Téléphone" className="text-white/40" />
          <BaseInput
            placeholder="Aucune information"
            value={contactData?.phoneNumber ?? ""}
            classNameInput="placeholder:text-white/40"
            disabled
          />
        </div>
      </motion.div>
    </div>
  );
};

export default ContactPopup;
