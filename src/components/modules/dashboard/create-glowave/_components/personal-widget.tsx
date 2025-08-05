import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import AppIcon from "@/components/app/app-icon";
import BaseInput from "@/components/common/base-input";
import BaseLabel from "@/components/common/base-label";
import CommonButton from "@/components/common/button";

import {
  PersonalWidgetFormValues,
  personalWidgetSchema,
} from "./validate-input";

interface PersonalWidgetProps {
  selectedSocialMedia?: { icon: string; name: string } | null;
  onBackToCard?: () => void;
  onBackToRoot?: () => void;
}

const PersonalWidget = ({
  selectedSocialMedia,
  onBackToCard,
  onBackToRoot,
}: PersonalWidgetProps) => {
  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<PersonalWidgetFormValues>({
    resolver: zodResolver(personalWidgetSchema),
    defaultValues: {
      title: "",
      url: "",
    },
  });

  const onSubmit = (data: PersonalWidgetFormValues) => {
    console.log(data);
  };

  const displayIcon = selectedSocialMedia?.icon || "/assets/youtube-icon.svg";

  return (
    <div className="input-border background-calendar rounded-xl border p-5 backdrop-blur-[60px] backdrop-filter">
      <div className="flex items-center justify-between">
        <button
          className="h-[22px] w-[22px] rounded-[5px] bg-white/10 p-[2px] text-gray-400 flex-center"
          onClick={onBackToCard}
        >
          <AppIcon src="/assets/chevron-left.svg" width={6} height={14} />
        </button>
        <p className="text-base font-medium leading-[100%]">
          {/* Widget {selectedSocialMedia?.name} */}
          Widget personnalisé
        </p>
        <button
          className="rounded-[5px] bg-white/10 p-[2px] text-gray-400"
          onClick={onBackToRoot}
        >
          <AppIcon src="/assets/Close.svg" width={18} height={18} />
        </button>
      </div>
      <div className="my-[25px] flex gap-[15px]">
        {/* icon displayed in widget */}
        <div className="card-social shrink-0 cursor-pointer rounded-xl p-[18px] flex-center">
          <AppIcon src={displayIcon} width={44} height={44} />
        </div>
        <div className="flex items-end">
          <CommonButton variant="secondary">
            <AppIcon src="/assets/pencil-icon.svg" width={18} height={18} />
            <span>Créer votre widget</span>
          </CommonButton>
        </div>
      </div>
      <div className="w-full space-y-1">
        <BaseLabel title="Titre du widget" />
        <Controller
          control={control}
          name="title"
          render={({ field }) => (
            <BaseInput
              {...field}
              className="h-[38px]"
              placeholder="Votre titre du widget"
              error={errors.title?.message}
            />
          )}
        />

        <div className="mt-3 space-y-1">
          <BaseLabel title="Url du widget" />
          <Controller
            control={control}
            name="url"
            render={({ field }) => (
              <BaseInput
                {...field}
                className="h-[38px]"
                placeholder="https://www.domaine.com"
                error={errors.url?.message}
              />
            )}
          />
        </div>
      </div>
      <CommonButton
        variant="secondary"
        className="mt-[25px] w-full"
        onClick={handleSubmit(onSubmit)}
      >
        <AppIcon src="/assets/plus-icon.svg" width={12} height={12} />
        <span>Ajouter votre widget</span>
      </CommonButton>
    </div>
  );
};

export default PersonalWidget;
