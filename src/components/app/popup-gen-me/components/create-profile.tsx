import { useState } from "react";
import { Controller, useForm } from "react-hook-form";
import toast from "react-hot-toast";
import { zodResolver } from "@hookform/resolvers/zod";

import BaseInput from "@/components/common/base-input";
import BaseLabel from "@/components/common/base-label";
import BaseTextarea from "@/components/common/base-textarea";
import ButtonPrimary from "@/components/common/button-primary";
import TitleCommon from "@/components/common/title";

import useHandleFormError from "@/hooks/use-handle-form-error";
import { profileGlowaveSchema } from "@/services/app/validate";
import { GlowaveActions } from "@/services/glowave/actions";
import { CreateGlowaveRequest, SocialNetworks } from "@/services/glowave/types";

import AvatarUpload from "./avatar-upload";
import { CreateProfileFormValues } from "./validate-popup";

interface CreateProfileProps {
  onClose: () => void;
  socialNetworks: SocialNetworks[];
}
const CreateProfile = ({ onClose, socialNetworks }: CreateProfileProps) => {
  const handleError = useHandleFormError();
  const [preview, setPreview] = useState<string | undefined>(undefined);

  const {
    handleSubmit,
    control,
    formState: { isSubmitting: isLoading },
    ...form
  } = useForm<CreateProfileFormValues>({
    resolver: zodResolver(profileGlowaveSchema),
    defaultValues: {
      name: "",
      bio: "",
    },
  });

  const onSubmit = async (data: CreateProfileFormValues) => {
    if (!preview) {
      toast.error("Veuillez télécharger une image de profil");
      return;
    }
    const dataRequest: CreateGlowaveRequest = {
      name: data.name,
      bio: data.bio,
      avatar: preview,
      socialNetworks,
      widgets: [],
      config: {
        name: "GloWave",
        themeColor: "WHITE",
        widgetColor: "#479d9d",
        logoColor: "#ffffff",
        logo: preview || "",
      },
      contact: {
        isPublished: false,
      },
      isPublished: true,
    };

    console.log(dataRequest);

    try {
      await GlowaveActions.CreateGlowave(dataRequest);
      toast.success("Glowave créé avec succès");
      onClose();
    } catch (error: any) {
      handleError(form as any, error);
    }
  };

  return (
    <div className="mx-auto mt-[68px] flex max-w-[572px] flex-col items-center px-8 md:mt-[15px] md:px-3">
      <TitleCommon
        title="Complétez votre profil"
        className="text-center text-[34px] font-bold leading-none md:text-5xl"
      />
      <p className="mt-[10px] text-sm font-medium text-lavenderGray">
        Ajouter une image de profil, un titre et une bio
      </p>
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="mt-[30px] flex w-full flex-col items-center"
      >
        <AvatarUpload
          control={control}
          name="avatar"
          preview={preview}
          setPreview={setPreview}
        />
        <div className="w-full">
          <div className="relative mt-[30px] flex flex-col">
            <BaseLabel title="Titre de la GloWave" />
            <Controller
              name="name"
              control={control}
              render={({ field, fieldState: { error } }) => (
                <>
                  <BaseInput
                    {...field}
                    placeholder="John Doe"
                    maxLength={25}
                    className="mt-1"
                    error={error?.message}
                  />
                  <span className="absolute top-[70px] self-end text-[10px] font-medium opacity-40 md:top-[68px]">
                    {field.value.length}/25
                  </span>
                </>
              )}
            />
          </div>
          <div className="relative mt-[27px] flex flex-col">
            <BaseLabel title="Bio" />
            <Controller
              name="bio"
              control={control}
              render={({ field, fieldState: { error } }) => (
                <>
                  <BaseTextarea
                    {...field}
                    placeholder="Saisir la bio"
                    maxLength={80}
                    className="mt-1 h-[84px]"
                    error={error?.message}
                  />
                  <span className="absolute top-[110px] self-end text-[10px] font-medium opacity-40">
                    {field.value?.length}/80
                  </span>
                </>
              )}
            />
          </div>
        </div>
        <ButtonPrimary
          title="Découvrez votre GloWave !"
          className="mb-10 mt-8 h-[38px] w-[237px] md:mb-0 md:mt-[60px]"
          type="submit"
          isLoading={isLoading}
        />
      </form>
    </div>
  );
};

export default CreateProfile;
