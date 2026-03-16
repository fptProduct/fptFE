import { useState } from "react";
import { Controller, useForm } from "react-hook-form";
// import toast from "react-hot-toast";
import { useNavigate } from "react-router";
import { zodResolver } from "@hookform/resolvers/zod";

import BaseInput from "@/components/common/base-input";
import BaseLabel from "@/components/common/base-label";
import BaseTextarea from "@/components/common/base-textarea";
import CommonButton from "@/components/common/button";
import TitleCommon from "@/components/common/title";

import { RouteNames } from "@/services/app/route-names";
import { profileGlowaveSchema } from "@/services/app/validate";

import { SocialNetworksIcon } from "..";

import AvatarUpload from "./avatar-upload";
import { CreateProfileFormValues } from "./validate-popup";

interface CreateProfileProps {
  onClose: () => void;
  socialNetworks: SocialNetworksIcon[];
}
const CreateProfile = ({ onClose, socialNetworks }: CreateProfileProps) => {
  // const handleError = useHandleFormError();
  const [preview, setPreview] = useState<string | undefined>(undefined);
  const navigate = useNavigate();

  const {
    handleSubmit,
    control,
    formState: { isSubmitting: isLoading },
  } = useForm<CreateProfileFormValues>({
    resolver: zodResolver(profileGlowaveSchema),
    defaultValues: {
      name: "",
      bio: "",
    },
  });

  const onSubmit = async (data: CreateProfileFormValues) => {
    const dataRequest = {
      name: data.name,
      bio: data.bio,
      avatar: preview,
      socialNetworks,
    };

    navigate(
      `${RouteNames.MesGloWave}/${RouteNames.CreateMesGlowave}?mode=glowave`,
      {
        state: {
          dataGlowave: dataRequest,
        },
      },
    );
    onClose();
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
            <BaseLabel title="Titre de la GloWave Profile" />
            <Controller
              name="name"
              control={control}
              render={({ field, fieldState: { error } }) => (
                <>
                  <BaseInput
                    {...field}
                    placeholder="Titre de votre GloWave Profile"
                    maxLength={25}
                    className="mt-1"
                    error={error?.message}
                  />
                  <span className="absolute top-[61px] self-end text-[10px] font-medium opacity-40">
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
                    placeholder="Votre bio ici..."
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

        <CommonButton
          className="mb-10 mt-8 h-[38px] w-[237px] md:mb-0 md:mt-[60px]"
          type="submit"
          isLoading={isLoading}
        >
          <span className="text-base">Votre GloWave Profile !</span>
        </CommonButton>
      </form>
    </div>
  );
};

export default CreateProfile;
