import { useEffect } from "react";
import { UseFormReturn } from "react-hook-form";

import {
  getBaseUrl,
  getPlaceholder,
  getSocialMediaMapping,
} from "@/components/modules/dashboard/create-glowave/_components/social-media-mapping";

interface UseSocialMediaUrlProps {
  selectedSocialMedia?: { icon: string; name: string; image: string } | null;
  initialUrl?: string;
  form: UseFormReturn<any>;
  isMultiple?: boolean;
}

const useSocialMediaUrl = ({
  selectedSocialMedia,
  initialUrl,
  form: { setValue },
  isMultiple = false,
}: UseSocialMediaUrlProps) => {
  // Auto-fill base URL when a social media is selected (only for single mode)
  useEffect(() => {
    if (isMultiple || !selectedSocialMedia?.name) return;

    const baseUrl = getBaseUrl(selectedSocialMedia.name);
    if (!baseUrl) return;

    const shouldSetBase =
      (!initialUrl && baseUrl) ||
      (initialUrl && !initialUrl.startsWith(baseUrl));

    if (shouldSetBase) {
      setValue("url", baseUrl, { shouldValidate: true });
    }
  }, [selectedSocialMedia?.name, initialUrl, setValue, isMultiple]);

  // Shared handler for input changes (prevents deletion of base URL)
  const handleUrlChange = (
    socialMediaName?: string,
    fieldName: string = "url",
  ) => {
    return (e: React.ChangeEvent<HTMLInputElement>) => {
      const name = isMultiple ? socialMediaName : selectedSocialMedia?.name;
      if (!name) return;

      const { baseUrl = "", allowDeleteBaseUrl = false } =
        getSocialMediaMapping(name) || {};
      const currentValue = e.target.value;

      // Free input if base URL is not required (Mail, WhatsApp, Phone, etc.)
      if (!baseUrl || allowDeleteBaseUrl) {
        setValue(fieldName, currentValue, { shouldValidate: true });
        return;
      }

      // Prevent deleting or overriding the base URL
      const nextValue =
        currentValue.length < baseUrl.length ||
        !currentValue.startsWith(baseUrl)
          ? baseUrl
          : currentValue;

      setValue(fieldName, nextValue, { shouldValidate: false });
    };
  };

  // Returns placeholder text for the input based on social media
  const getPlaceholderText = (socialMediaName?: string) => {
    const name = isMultiple ? socialMediaName : selectedSocialMedia?.name;
    return name ? getPlaceholder(name) : "https://example.com/username";
  };

  // Auto-fill base URL for multiple social media mode
  const autoFillBaseUrl = (
    socialMediaName: string,
    fieldName: string,
    currentValue?: string,
  ) => {
    if (!isMultiple) return;

    const baseUrl = getBaseUrl(socialMediaName);
    if (!baseUrl) return;

    const shouldSetBase =
      (!currentValue && baseUrl) ||
      (currentValue && !currentValue.startsWith(baseUrl));

    if (shouldSetBase) {
      setValue(fieldName, baseUrl, { shouldValidate: false });
    }
  };

  return {
    handleUrlChange,
    getPlaceholderText,
    autoFillBaseUrl,
  };
};

export default useSocialMediaUrl;
