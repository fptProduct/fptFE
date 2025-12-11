import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";

import BaseInput from "@/components/common/base-input";
import CommonButton from "@/components/common/button";
import TitleCommon from "@/components/common/title";

import useSocialMediaUrl from "@/hooks/use-social-media-url";
import {
  emailValidate,
  phoneNumberValidate,
  urlValidate,
} from "@/services/app/validate";
import { Icon } from "@/services/icon/types";

import type { SocialNetworksIcon } from "..";

import SocialMediaItem from "./social-media-item";

const buildSchema = (listSocials: Icon[]) => {
  return z.object(
    Object.fromEntries(
      listSocials.map((item) => {
        const socialMediaName = item.name;

        // Check for specific types
        const isPhoneType =
          socialMediaName === "WhatsApp" || socialMediaName === "Telephone";
        const isMailType = socialMediaName === "Mail";

        // Define schema based on type
        if (isPhoneType) {
          return [
            item.name,
            z.object({
              icon: z.string(),
              value: phoneNumberValidate,
            }),
          ];
        }

        if (isMailType) {
          return [
            item.name,
            z.object({
              icon: z.string(),
              value: emailValidate,
            }),
          ];
        }

        // Default: URL
        return [
          item.name,
          z.object({
            icon: z.string(),
            value: urlValidate,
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
  setSocialNetworks: (socialNetworks: SocialNetworksIcon[]) => void;
  savedValues?: SocialNetworksIcon[];
}

const AddLink = ({
  onNext,
  listSocials,
  setSocialNetworks,
  savedValues = [],
}: AddLinkProps) => {
  const schema = buildSchema(listSocials);
  const defaultValues = Object.fromEntries(
    listSocials.map((item) => {
      const existing = savedValues.find((v) => v.name === item.name);
      return [item.name, { icon: item._id, value: existing?.value ?? "" }];
    }),
  );
  const form = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues,
  });

  const {
    handleSubmit,
    control,
    formState: { isSubmitting: isLoading },
  } = form;

  // Use the custom hook for URL handling
  const { handleUrlChange, getPlaceholderText, autoFillBaseUrl } =
    useSocialMediaUrl({
      form,
      isMultiple: true,
    });

  const onSubmit = async (data: FormValues) => {
    const dataArray = listSocials.map((item) => ({
      ...data[item.name],
      name: item.name,
      image: item.image,
    }));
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
                    placeholder={getPlaceholderText(item.name)}
                    className="h-[38px] w-full"
                    onChange={(e) => {
                      // Call the original field onChange
                      field.onChange(e);
                      // Call our custom URL change handler
                      handleUrlChange(item.name, `${item.name}.value`)(e);
                    }}
                    onFocus={() => {
                      // Auto-fill base URL when focusing on empty field
                      if (!field.value) {
                        autoFillBaseUrl(
                          item.name,
                          `${item.name}.value`,
                          field.value,
                        );
                      }
                    }}
                    error={error?.message}
                  />
                )}
              />
            </div>
          </div>
        ))}

        <CommonButton
          className="mt-8 h-[38px] w-max md:mt-[60px]"
          type="submit"
          disabled={listSocials.length === 0}
          isLoading={isLoading}
        >
          <span className="text-base">Continuer</span>
        </CommonButton>
      </form>
    </div>
  );
};

export default AddLink;
