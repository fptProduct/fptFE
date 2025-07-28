import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import BaseInput from "@/components/common/base-input";
import BaseLabel from "@/components/common/base-label";
import BaseTextarea from "@/components/common/base-textarea";
import ButtonPrimary from "@/components/common/button-primary";
import TitleCommon from "@/components/common/title";

import AvatarUpload from "./avatar-upload";
import { CreateProfileFormValues, createProfileSchema } from "./validate-popup";

interface CreateProfileProps {
  onClose: () => void;
}
const CreateProfile = ({ onClose }: CreateProfileProps) => {
  const {
    handleSubmit,
    control,
    formState: { isSubmitting: isLoading },
  } = useForm<CreateProfileFormValues>({
    resolver: zodResolver(createProfileSchema),
    defaultValues: {
      name: "",
      bio: "",
      avatar: undefined,
    },
  });

  const onSubmit = async (data: CreateProfileFormValues) => {
    await new Promise((resolve) => setTimeout(resolve, 1000));
    console.log(data);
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
        <AvatarUpload control={control} name="avatar" />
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
                    className="mt-1 h-[84px]"
                    error={error?.message}
                  />
                  <span className="absolute top-[110px] self-end text-[10px] font-medium opacity-40">
                    {field.value.length}/80
                  </span>
                </>
              )}
            />
          </div>
        </div>
        <ButtonPrimary
          title="Découvrez votre GloWave !"
          className="mb-[100px] mt-8 h-[38px] w-[237px] md:mb-0 md:mt-[60px]"
          type="submit"
          isLoading={isLoading}
        />
      </form>
    </div>
  );
};

export default CreateProfile;
