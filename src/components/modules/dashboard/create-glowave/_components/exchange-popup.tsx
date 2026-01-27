import { useEffect, useRef, useState } from "react";
import { Controller, useForm } from "react-hook-form";
import toast from "react-hot-toast";
import { useParams } from "react-router-dom";
import { zodResolver } from "@hookform/resolvers/zod";
import { Variants } from "framer-motion";
import { motion } from "framer-motion";

import BaseInput from "@/components/common/base-input";
import BaseLabel from "@/components/common/base-label";
import CommonButton from "@/components/common/button";
import CloseButton from "@/components/common/close-button";

import useClickOutside from "@/hooks/use-click-outside";
import useHandleError from "@/hooks/use-handle-error";
import { cn } from "@/lib/utils";
import { GlowaveActions } from "@/services/glowave/actions";
import type { CreateExchangeRequest } from "@/services/glowave/types";

import {
  createExchangeSchema,
  type ExchangeFormValues,
} from "./validate-input";

interface ExchangePopupProps {
  onClose: () => void;
  disabled?: boolean;
  className?: string;
  contactData?: {
    enabled: boolean;
    lastName: string;
    firstName: string;
    phone: string;
    email: string;
  };
}

const exchangeVariants: Variants = {
  hidden: {
    opacity: 0,
  },
  visible: {
    opacity: 1,
    transition: {
      duration: 0.3,
    },
  },
};

const ExchangePopup = ({
  onClose,
  contactData,
  disabled = false,
  className = "",
}: ExchangePopupProps) => {
  const exchangeRef = useRef<HTMLDivElement>(null);
  const [isEnabled, setIsEnabled] = useState(contactData?.enabled || false);
  const handleError = useHandleError();
  const { id } = useParams<{ id: string }>();

  const phoneInputRegex = /^[0-9+]*$/;

  const { control, handleSubmit, reset } = useForm<ExchangeFormValues>({
    resolver: zodResolver(createExchangeSchema),
    defaultValues: {
      lastName: "",
      firstName: "",
      phoneNumber: "",
      email: "",
      address: "",
      meetingPlace: "",
    },
  });

  useClickOutside(exchangeRef, onClose);
  const toggleSwitch = () => {
    setIsEnabled((prev) => !prev);
  };

  // create exchange
  const onSubmit = async (data: ExchangeFormValues) => {
    try {
      const payload: CreateExchangeRequest = {
        firstName: data.firstName,
        lastName: data.lastName,
        phoneNumber: data.phoneNumber || undefined,
        email: data.email || undefined,
        address: data.address || undefined,
        meetingAddress: data.meetingPlace || undefined,
      };
      await GlowaveActions.CreateExchangeGlowave(id!, payload);
      toast.success("Envoyé avec succès.");
      onClose();
    } catch (error) {
      handleError(error);
    }
  };

  useEffect(() => {
    if (contactData) {
      setIsEnabled(contactData.enabled);
      reset({
        lastName: contactData.lastName || "",
        firstName: contactData.firstName || "",
        phoneNumber: contactData.phone || "",
        email: contactData.email || "",
        address: "",
        meetingPlace: "",
      });
    }
  }, [contactData, reset]);

  return (
    <div
      ref={exchangeRef}
      className={cn(
        "background-calendar filter-blur flex h-full w-full max-w-sm flex-col gap-[102px] rounded-2xl p-3 sm:max-w-md",
        className,
      )}
    >
      <div className={cn("flex items-center justify-between")}>
        <p className="text-base font-medium text-white">
          Échangez vos coordonnées
        </p>
        <CloseButton
          onClose={onClose}
          className="rounded-full bg-[#FFFFFF1F]"
          classNameContent="text-white"
        />
      </div>
      <div className="flex-1 overflow-y-auto scrollbar-hide">
        <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-3">
          {/* Prénom */}
          <div>
            <BaseLabel title="Prénom" className="text-white/40" />
            <Controller
              name="firstName"
              control={control}
              render={({ field, fieldState: { error } }) => (
                <BaseInput
                  {...field}
                  placeholder="Votre Prénom"
                  classNameInput="placeholder:text-white/40"
                  error={error?.message}
                />
              )}
            />
          </div>
          {/* Nom */}
          <div>
            <BaseLabel title="Nom" className="text-white/40" />
            <Controller
              name="lastName"
              control={control}
              render={({ field, fieldState: { error } }) => (
                <BaseInput
                  {...field}
                  placeholder="Votre Nom"
                  classNameInput="placeholder:text-white/40"
                  error={error?.message}
                />
              )}
            />
          </div>
          {/* Email */}
          <div>
            <BaseLabel title="Email" className="text-white/40" />
            <Controller
              name="email"
              control={control}
              render={({ field, fieldState: { error } }) => (
                <BaseInput
                  {...field}
                  placeholder="Votre adresse email"
                  classNameInput="placeholder:text-white/40"
                  error={error?.message}
                />
              )}
            />
          </div>
          {/* Telephone */}
          <div>
            <BaseLabel title="Téléphone" className="text-white/40" />
            <Controller
              name="phoneNumber"
              control={control}
              render={({ field, fieldState: { error } }) => (
                <BaseInput
                  {...field}
                  placeholder="Votre téléphone"
                  classNameInput="placeholder:text-white/40"
                  error={error?.message}
                  onChange={(e) => {
                    if (!phoneInputRegex.test(e.target.value)) return;
                    field.onChange(e);
                  }}
                />
              )}
            />
          </div>
          {/* Toggle button */}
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
            <motion.div
              className="flex flex-col gap-4"
              variants={exchangeVariants}
              initial="hidden"
              animate="visible"
            >
              <div>
                <BaseLabel title="Adresse" className="text-white/40" />
                <Controller
                  name="address"
                  control={control}
                  render={({ field, fieldState: { error } }) => (
                    <BaseInput
                      {...field}
                      placeholder="Votre adresse"
                      classNameInput="placeholder:text-white/40"
                      error={error?.message}
                    />
                  )}
                />
              </div>
              <div>
                <BaseLabel title="Lieu de recontre" className="text-white/40" />
                <Controller
                  name="meetingPlace"
                  control={control}
                  render={({ field, fieldState: { error } }) => (
                    <BaseInput
                      {...field}
                      placeholder="Votre lieu de recontre"
                      classNameInput="placeholder:text-white/40"
                      error={error?.message}
                    />
                  )}
                />
              </div>
            </motion.div>
          )}

          <p className="mb-2 mt-1 block text-center text-[10px] font-medium text-[#b4b1c7]">
            En validant le formulaire, vous acceptez de vous conformer à la{" "}
            <a
              className="cursor-pointer underline transition-all duration-300 hover:text-blueViolet"
              href="https://www.glowave.app/politique-de-confidentialite"
              target="_blank"
            >
              Politique de confidentialité
            </a>{" "}
            et <br />
            aux{" "}
            <a
              className="cursor-pointer underline transition-all duration-300 hover:text-blueViolet"
              href="https://www.glowave.app/conditions-generales-utilisation"
              target="_blank"
            >
              Conditions générales
            </a>{" "}
            de GloWave.
          </p>

          <CommonButton
            variant="primary"
            className="w-full"
            type="submit"
            disabled={disabled}
          >
            <p className="text-base font-medium">Envoyer</p>
          </CommonButton>
        </form>
      </div>
    </div>
  );
};

export default ExchangePopup;
