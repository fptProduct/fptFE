import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";
import { z } from "zod";

import BaseInput from "@/components/common/base-input";
import BaseLabel from "@/components/common/base-label";
import ButtonPrimary from "@/components/common/button-primary";
import TitleCommon from "@/components/common/title";

interface PopupProfileProps {
  isOpen: boolean;
  onClose: () => void;
  onComplete: () => void;
}

export const profileSchema = z.object({
  name: z.string().min(1, "Champs requis."),
  additionalAddress: z.string().min(1, "Champs requis."),
  postalCode: z.string().min(1, "Champs requis."),
  city: z.string().min(1, "Champs requis."),
  country: z.string().min(1, "Champs requis."),
});

export type Profile = z.infer<typeof profileSchema>;

const PopupProfile = ({ isOpen, onClose, onComplete }: PopupProfileProps) => {
  // const navigate = useNavigate();

  const {
    handleSubmit,
    control,
    formState: { isSubmitting: isLoading },
  } = useForm<Profile>({
    resolver: zodResolver(profileSchema),
    defaultValues: {
      name: "",
      additionalAddress: "",
      postalCode: "",
      city: "",
      country: "",
    },
  });

  const onSubmit = async (data: any) => {
    try {
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 1000));

      // Store user data in localStorage
      console.log(data);
      toast.success("Adresse enregistrée!", {
        description: "Votre adresse a été enregistrée avec succès",
      });
      onClose();
      onComplete();
    } catch (error) {
      console.error(error);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black flex-center">
      {/* Popup Content */}
      <div className="scrollbar-hide relative z-10 max-h-[99vh] w-full max-w-md overflow-y-auto rounded-2xl p-6 shadow-xl duration-300 animate-in fade-in zoom-in">
        <div className="relative flex w-full max-w-md flex-col items-center px-4 md:w-[400px] md:px-0">
          {/* Close Button */}

          <div className="mb-5 text-center">
            <TitleCommon
              title="Bienvenue sur GloWave"
              className="mb-2 text-5xl"
              width={300}
            />
            <p className="text-sm text-lavenderGray">
              Parlez-nous un peu de vous.
            </p>
          </div>

          {/* Form */}
          <form className="w-full" onSubmit={handleSubmit(onSubmit)}>
            {/* Address */}
            <div className="mt-3 space-y-2">
              <BaseLabel title="Adresse" />
              <Controller
                name="name"
                control={control}
                render={({ field, fieldState: { error } }) => (
                  <BaseInput
                    {...field}
                    placeholder="Entrez votre adresse"
                    error={error?.message}
                  />
                )}
              />
            </div>

            {/* Additional Address */}
            <div className="mt-3 space-y-2">
              <BaseLabel title="Complément d'adresse (facultatif)" />
              <Controller
                name="additionalAddress"
                control={control}
                render={({ field, fieldState: { error } }) => (
                  <BaseInput
                    {...field}
                    placeholder="Entrez votre complément d'adresse"
                    error={error?.message}
                  />
                )}
              />
            </div>

            {/* Postal Code */}
            <div className="mt-3 space-y-2">
              <BaseLabel title="Code postal" />
              <Controller
                name="postalCode"
                control={control}
                render={({ field, fieldState: { error } }) => (
                  <BaseInput
                    {...field}
                    placeholder="Entrez votre code postal"
                    error={error?.message}
                  />
                )}
              />
            </div>

            {/* City */}
            <div className="mt-3 space-y-2">
              <BaseLabel title="Ville" />
              <Controller
                name="city"
                control={control}
                render={({ field, fieldState: { error } }) => (
                  <BaseInput
                    {...field}
                    placeholder="Entrez votre ville"
                    error={error?.message}
                  />
                )}
              />
            </div>

            {/* Country */}
            <div className="mt-3 space-y-2">
              <BaseLabel title="Pays" />
              <Controller
                name="country"
                control={control}
                render={({ field, fieldState: { error } }) => (
                  <BaseInput
                    {...field}
                    placeholder="Entrez votre pays"
                    error={error?.message}
                  />
                )}
              />
            </div>

            <ButtonPrimary
              title="Continuer"
              className="mb-4 mt-8 w-full px-5 py-2 md:mb-0"
              type="submit"
              isLoading={isLoading}
            />
          </form>
        </div>
      </div>
    </div>
  );
};

export default PopupProfile;
