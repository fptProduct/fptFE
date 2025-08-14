import { useEffect, useRef, useState } from "react";
import { Controller, useForm } from "react-hook-form";
import { animate, motion } from "framer-motion";

import BaseInput from "@/components/common/base-input";
import BaseLabel from "@/components/common/base-label";
import CommonButton from "@/components/common/button";
import CloseButton from "@/components/common/close-button";

import { cn } from "@/lib/utils";

interface ExchangePopupProps {
  onClose: () => void;
  contactData?: {
    enabled: boolean;
    lastName: string;
    firstName: string;
    phone: string;
    email: string;
  };
}

const ExchangePopup = ({ onClose, contactData }: ExchangePopupProps) => {
  const [isEnabled, setIsEnabled] = useState(contactData?.enabled || false);
  const { control, handleSubmit, reset } = useForm({
    defaultValues: {
      lastName: "",
      firstName: "",
      phone: "",
      email: "",
      address: "",
      meetingPlace: "",
    },
  });
  const toggleSwitch = () => {
    setIsEnabled((prev) => !prev);
  };

  const onSubmit = (data: any) => {
    // Handle form submit for sharing
    console.log("ExchangePopup submit", data);
  };

  useEffect(() => {
    if (contactData) {
      setIsEnabled(contactData.enabled);
      reset({
        lastName: contactData.lastName || "",
        firstName: contactData.firstName || "",
        phone: contactData.phone || "",
        email: contactData.email || "",
      });
    }
  }, [contactData, reset]);

  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!scrollRef.current) return;
    const node = scrollRef.current;
    animate(node.scrollTop, isEnabled ? node.scrollHeight : 0, {
      duration: 0.7,
      ease: "easeInOut",
      onUpdate: (latest) => {
        node.scrollTop = latest;
      },
    });
  }, [isEnabled]);

  return (
    <div
      ref={scrollRef}
      className="scrollbar-hide mx-auto h-[551px] max-w-[276px] overflow-y-auto rounded-2xl bg-GunmetalGray/60 p-3 shadow-xl backdrop-blur-md"
    >
      <div className={cn("flex items-center justify-between")}>
        <p className="text-lg font-semibold text-white">
          Échangez vos coordonnées
        </p>
        <CloseButton onClose={onClose} />
      </div>
      <motion.div
        initial={false}
        animate={{ y: isEnabled ? 0 : 96 }}
        transition={{ type: "spring", stiffness: 200, damping: 25 }}
        className="pb-3"
      >
        <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-4">
          {/* Prénom */}
          <div>
            <BaseLabel title="Prénom" />
            <Controller
              name="firstName"
              control={control}
              render={({ field, fieldState: { error } }) => (
                <BaseInput
                  {...field}
                  placeholder="Votre Prénom"
                  className="border-none bg-[#211d2a] text-white"
                  error={error?.message}
                />
              )}
            />
          </div>
          {/* Nom */}
          <div>
            <BaseLabel title="Nom" />
            <Controller
              name="lastName"
              control={control}
              render={({ field, fieldState: { error } }) => (
                <BaseInput
                  {...field}
                  placeholder="Votre Nom"
                  className="border-none bg-[#211d2a] text-white"
                  error={error?.message}
                />
              )}
            />
          </div>
          {/* Email */}
          <div>
            <BaseLabel title="Email" />
            <Controller
              name="email"
              control={control}
              render={({ field, fieldState: { error } }) => (
                <BaseInput
                  {...field}
                  placeholder="Votre adresse email"
                  className="border-none bg-[#211d2a] text-white"
                  error={error?.message}
                />
              )}
            />
          </div>
          {/* Téléphone */}
          <div>
            <BaseLabel title="Téléphone" />
            <Controller
              name="phone"
              control={control}
              render={({ field, fieldState: { error } }) => (
                <BaseInput
                  {...field}
                  placeholder="Votre téléphone"
                  className="border-none bg-[#211d2a] text-white"
                  error={error?.message}
                />
              )}
            />
          </div>
          {/* Toggle Ajout infos */}
          <div className="mt-2 flex w-full items-center justify-between">
            <span className="text-sm font-medium text-[#b4b1c7]">
              Ajouter des informations
            </span>
            <button
              type="button"
              onClick={toggleSwitch}
              className={cn(
                "relative flex h-[19px] w-9 items-center rounded-full transition-colors duration-300",
                isEnabled ? "bg-blueViolet" : "bg-darkGray",
              )}
            >
              <div
                className={cn(
                  "absolute top-1/2 h-[14px] w-[14px] -translate-y-1/2 rounded-full bg-blackViolet",
                  isEnabled ? "translate-x-[18px]" : "translate-x-[3px]",
                )}
              />
            </button>
          </div>
          {isEnabled && (
            <div className="flex flex-col">
              <div>
                <BaseLabel title="Adresse" />
                <Controller
                  name="address"
                  control={control}
                  render={({ field, fieldState: { error } }) => (
                    <BaseInput
                      {...field}
                      placeholder="Votre adresse"
                      className="border-none bg-[#211d2a] text-white placeholder-[#b4b1c7]"
                      error={error?.message}
                    />
                  )}
                />
              </div>
              <div>
                <BaseLabel title="Lieu de recontre" />
                <Controller
                  name="meetingPlace"
                  control={control}
                  render={({ field, fieldState: { error } }) => (
                    <BaseInput
                      {...field}
                      placeholder="Votre lieu de recontre"
                      className="border-none bg-[#211d2a] text-white"
                      error={error?.message}
                    />
                  )}
                />
              </div>
            </div>
          )}

          <span className="mb-2 mt-1 block text-[10px] font-medium text-[#b4b1c7]">
            En validant le formulaire, vous acceptez de vous conformer à la
            Politique de confidentialité et aux Conditions générales de GloWave.
          </span>

          <CommonButton variant="primary" className="w-full" type="submit">
            <p className="text-base font-medium">Envoyer</p>
          </CommonButton>
        </form>
      </motion.div>
    </div>
  );
};

export default ExchangePopup;
