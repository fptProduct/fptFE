import { useState } from "react";
import { Controller, useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";

import AppIcon from "@/components/app/app-icon";
import BaseInput from "@/components/common/base-input";
import BaseLabel from "@/components/common/base-label";
import CommonButton from "@/components/common/button";

import { cn } from "@/lib/utils";
import { RouteNames } from "@/services/app/route-names";

const createModelSchema = z.object({
  modelName: z.string().min(1, "Le nom du modèle est requis"),
});

type FormValues = z.infer<typeof createModelSchema>;

interface CreateModelPopupProps {
  isOpen: boolean;
  onClose: () => void;
  onBack?: () => void;
}

const CreateModelPopup = ({
  isOpen,
  onClose,
  onBack,
}: CreateModelPopupProps) => {
  const navigate = useNavigate();
  const [isClosing, setIsClosing] = useState(false);

  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<FormValues>({
    resolver: zodResolver(createModelSchema),
    defaultValues: {
      modelName: "",
    },
  });

  const handleClose = () => {
    setIsClosing(true);
    onClose();
  };

  const handleBack = () => {
    setIsClosing(true);
    setTimeout(() => {
      onBack?.();
      setIsClosing(false);
    }, 300);
  };

  const onSubmit = (data: FormValues) => {
    navigate(
      `${RouteNames.MesGloWave}/${RouteNames.CreateMesGlowave}?mode=module`,
      {
        state: {
          modelName: data.modelName,
        },
      },
    );
    handleClose();
  };

  if (!isOpen) return null;

  return (
    <>
      <div className="fixed inset-0 z-[70] flex items-center justify-center">
        <div
          className="absolute inset-0 bg-black/50 backdrop-blur-sm"
          onClick={handleClose}
        />

        <div
          className={cn(
            "input-border background-calendar relative w-full max-w-[400px] rounded-xl border p-5 backdrop-blur-[60px] backdrop-filter transition-opacity duration-500 ease-in-out",
            isClosing ? "pointer-events-none opacity-0" : "opacity-100",
          )}
        >
          <div className="flex items-center justify-between">
            <button
              className="h-[22px] w-[22px] rounded-[5px] bg-white/10 p-[2px] text-gray-400 flex-center"
              onClick={handleBack}
            >
              <AppIcon
                src="/assets/chevron-left.svg#id"
                width={6}
                height={14}
              />
            </button>
            <p className="text-base font-medium leading-[100%] text-white">
              Créer un modèle
            </p>
            <button
              className="rounded-[5px] bg-white/10 p-[2px] text-gray-400"
              onClick={handleBack}
            >
              <AppIcon src="/assets/Close.svg#id" width={18} height={18} />
            </button>
          </div>

          <div className="my-[25px] w-full space-y-1">
            <BaseLabel title="Nom du modèle" />
            <Controller
              control={control}
              name="modelName"
              render={({ field }) => (
                <BaseInput
                  {...field}
                  className="h-[38px]"
                  placeholder="Entrez le nom du modèle"
                />
              )}
            />
            {errors.modelName && (
              <p className="text-sm text-red-500">{errors.modelName.message}</p>
            )}
          </div>

          <CommonButton
            variant="primary"
            className="w-full"
            onClick={handleSubmit(onSubmit)}
            type="button"
          >
            <span className="text-base font-normal">Créer</span>
          </CommonButton>
        </div>
      </div>
    </>
  );
};

export default CreateModelPopup;
