import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";

import BaseInput from "@/components/common/base-input";
import ButtonPrimary from "@/components/common/button-primary";
import TitleCommon from "@/components/common/title";

import { PHONE_NUMBER_REGEX, URL_REGEX } from "@/services/app/regex";
import { SocialNetworks } from "@/services/glowave/types";
import { Icon } from "@/services/icon/types";

import SocialMediaItem from "./social-media-item";

const buildSchema = (listSocials: Icon[]) => {
  return z.object(
    Object.fromEntries(
      listSocials.map((item) => {
        const socialMediaName = item.name;

        // Check for specific types
        const isPhoneType =
          socialMediaName === "WhatsApp" || socialMediaName === "Téléphone";
        const isMailType = socialMediaName === "Mail";

        // Define schema based on type
        if (isPhoneType) {
          return [
            item.name,
            z.object({
              icon: z.string(),
              value: z
                .string()
                .min(1, "Champs requis.")
                .regex(PHONE_NUMBER_REGEX, "Numéro de téléphone invalide")
                .max(15, "Max 15 caractères"),
            }),
          ];
        }

        if (isMailType) {
          return [
            item.name,
            z.object({
              icon: z.string(),
              value: z
                .string()
                .min(1, "Champs requis.")
                .email("Email invalide"),
            }),
          ];
        }

        // Default: URL
        return [
          item.name,
          z.object({
            icon: z.string(),
            value: z
              .string()
              .min(1, "Champs requis.")
              .regex(
                URL_REGEX,
                "Veuillez saisir une URL valide (ex. https://example.com)",
              ),
          }),
        ];
      }),
    ),
  );
};

type FormValues = Record<string, { icon: string; value: string }>;

interface AddLinkProps {
  listSocials: Icon[];
  onNext: () => void;
  setSocialNetworks: (socialNetworks: SocialNetworks[]) => void;
}

const AddLink = ({ onNext, listSocials, setSocialNetworks }: AddLinkProps) => {
  const schema = buildSchema(listSocials);
  const defaultValues = Object.fromEntries(
    listSocials.map((item) => [item.name, { icon: item._id, value: "" }]),
  );
  const {
    handleSubmit,
    control,
    formState: { isSubmitting: isLoading },
  } = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues,
  });

  const getPlaceholder = (item: Icon) => {
    if (item?.name === "WhatsApp") {
      return "+84 912 345 678";
    }
    if (item?.name === "Téléphone") {
      return "+84 912 345 678";
    }
    if (item?.name === "Mail") {
      return "email@example.com";
    }
    // Default placeholder for other social media
    return "https://domain.com";
  };

  const onSubmit = async (data: FormValues) => {
    const dataArray = Object.values(data);
    setSocialNetworks(dataArray);
    onNext();
  };

  return (
    <div className="mx-auto mt-[68px] flex max-w-[572px] flex-col items-center px-8 md:mt-[15px] md:px-3">
      <TitleCommon
        title="Ajoutez vos liens"
        className="text-center text-[34px] font-bold leading-none md:text-5xl"
      />
      <p className="mt-[10px] text-sm font-medium text-lavenderGray">
        Veuillez compléter les champs ci-dessous
      </p>
      <form
        className="mt-[30px] flex w-full flex-col items-center gap-3"
        onSubmit={handleSubmit(onSubmit)}
      >
        {listSocials.map((item) => (
          <div className="flex w-full items-center gap-3" key={item.name}>
            <SocialMediaItem
              icon={item.image}
              className="size-12 cursor-default self-start"
              widthIcon={32}
              heightIcon={32}
            />
            <div className="flex-1">
              <Controller
                name={`${item.name}.value`}
                control={control}
                render={({ field, fieldState: { error } }) => (
                  <BaseInput
                    {...field}
                    placeholder={getPlaceholder(item)}
                    className="h-[38px] w-full"
                    error={error?.message}
                  />
                )}
              />
            </div>
          </div>
        ))}
        <ButtonPrimary
          title="Continuer"
          className="mt-8 w-max rounded-xl px-5 py-2 md:mt-[60px]"
          type="submit"
          disabled={listSocials.length === 0}
          isLoading={isLoading}
        />
      </form>
    </div>
  );
};

export default AddLink;
