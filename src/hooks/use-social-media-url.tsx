import { useEffect } from "react";
import { UseFormReturn } from "react-hook-form";

import {
  getBaseUrl,
  getPlaceholder,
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

    // Only prefill when empty; user can freely edit/delete afterwards
    if (!initialUrl) {
      setValue("url", baseUrl, { shouldValidate: true });
    }
  }, [selectedSocialMedia?.name, initialUrl, setValue, isMultiple]);

  // Shared handler for input changes (baseUrl is only a suggestion; allow free edit/delete)
  const handleUrlChange = (
    socialMediaName?: string,
    fieldName: string = "url",
  ) => {
    return (e: React.ChangeEvent<HTMLInputElement>) => {
      const name = isMultiple ? socialMediaName : selectedSocialMedia?.name;
      if (!name) return;

      const currentValue = e.target.value;
      setValue(fieldName, currentValue, { shouldValidate: true });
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

    // Only prefill when empty; user can freely edit/delete afterwards
    if (!currentValue) {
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
