import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";

import BaseInput from "@/components/common/base-input";
import ButtonPrimary from "@/components/common/button-primary";
import TitleCommon from "@/components/common/title";

import type { SocialMediaItemType } from "./social-media";
import SocialMediaItem from "./social-media-item";

function buildSchema(listSocials: SocialMediaItemType[]) {
  return z.object(
    Object.fromEntries(
      listSocials.map((item) => [
        item.name,
        z.string().min(1, "Champs requis."),
      ]),
    ),
  );
}

type FormValues = Record<string, string>;

interface AddLinkProps {
  listSocials: SocialMediaItemType[];
  onNext: () => void;
}

const AddLink = ({ onNext, listSocials }: AddLinkProps) => {
  const schema = buildSchema(listSocials);
  const defaultValues = Object.fromEntries(
    listSocials.map((item) => [item.name, ""]),
  );
  const {
    handleSubmit,
    control,
    formState: { isSubmitting: isLoading },
  } = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues,
  });

  const onSubmit = async (data: FormValues) => {
    await new Promise((resolve) => setTimeout(resolve, 1000));
    console.log(data);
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
              icon={item.icon}
              className="size-12 cursor-default self-start"
              widthIcon={32}
              heightIcon={32}
            />
            <div className="flex-1">
              <Controller
                name={item.name}
                control={control}
                render={({ field, fieldState: { error } }) => (
                  <BaseInput
                    {...field}
                    placeholder="@username"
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
          className="mt-8 w-max rounded-[12px] px-5 py-2 md:mt-[60px]"
          type="submit"
          disabled={listSocials.length === 0}
          isLoading={isLoading}
        />
      </form>
    </div>
  );
};

export default AddLink;
