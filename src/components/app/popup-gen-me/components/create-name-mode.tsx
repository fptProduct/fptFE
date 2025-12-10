import { Controller, useForm } from "react-hook-form";
import { useNavigate } from "react-router";
import { zodResolver } from "@hookform/resolvers/zod";

import BaseInput from "@/components/common/base-input";
import BaseLabel from "@/components/common/base-label";
import CommonButton from "@/components/common/button";
import TitleCommon from "@/components/common/title";

import { RouteNames } from "@/services/app/route-names";

import {
  CreateNameModeFormValues,
  createNameModeSchema,
} from "./validate-popup";

interface CreateNameModeProps {
  onClose: () => void;
}

const CreateNameMode = ({ onClose }: CreateNameModeProps) => {
  const {
    handleSubmit,
    control,
    formState: { isSubmitting: isLoading },
  } = useForm<CreateNameModeFormValues>({
    resolver: zodResolver(createNameModeSchema),
    defaultValues: {
      name: "",
    },
  });

  const navigate = useNavigate();

  const onSubmit = async (data: CreateNameModeFormValues) => {
    navigate(
      `${RouteNames.MesGloWave}/${RouteNames.CreateMesGlowave}?mode=model`,
      {
        state: {
          modelName: data.name,
        },
      },
    );
    onClose();
  };

  return (
    <div className="mx-auto mt-[68px] flex max-w-[572px] flex-col items-center px-8 md:mt-[15px] md:px-3">
      <TitleCommon
        title="Quelle est le nom de votre modèle"
        className="text-center text-[34px] font-bold leading-none md:text-5xl"
      />
      <p className="mt-[10px] text-sm font-medium text-lavenderGray">
        Vous pourrez le modifier à tout moment.
      </p>
      <form
        className="mt-[30px] flex w-full flex-col items-center gap-3"
        onSubmit={handleSubmit(onSubmit)}
      >
        <div className="w-full">
          <BaseLabel title="Nom de votre modèle" />
          <Controller
            name="name"
            control={control}
            render={({ field, fieldState: { error } }) => (
              <BaseInput
                {...field}
                placeholder="Équipe commerciale"
                error={error?.message}
                className="mt-1"
              />
            )}
          />
        </div>

        <CommonButton
          className="mt-8 h-[38px] w-max md:mt-[60px]"
          type="submit"
          isLoading={isLoading}
        >
          <span className="text-base">Continuer</span>
        </CommonButton>
      </form>
    </div>
  );
};

export default CreateNameMode;
