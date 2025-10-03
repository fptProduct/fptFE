import { useEffect } from "react";
import { UseFormReturn } from "react-hook-form";

import {
  getBaseUrl,
  getPlaceholder,
  getSocialMediaMapping,
} from "@/components/modules/dashboard/create-glowave/_components/social-media-mapping";

interface UseSocialMediaUrlProps {
  // For single social media (original useSocialMediaUrl)
  selectedSocialMedia?: { icon: string; name: string; image: string } | null;
  initialUrl?: string;
  form: UseFormReturn<any>;
  // For multiple social media (useSocialMediaUrlMultiple)
  isMultiple?: boolean;
}

const useSocialMediaUrl = ({
  selectedSocialMedia,
  initialUrl,
  form: { setValue },
  isMultiple = false,
}: UseSocialMediaUrlProps) => {
  // Auto-fill base URL when social media is selected (only for single mode)
  useEffect(() => {
    if (!isMultiple && selectedSocialMedia?.name) {
      const baseUrl = getBaseUrl(selectedSocialMedia.name);
      if (baseUrl && !initialUrl) {
        // Only auto-fill if no initial URL (add mode)
        setValue("url", baseUrl);
      } else if (baseUrl && initialUrl) {
        // In edit mode, ensure the URL starts with base URL
        if (!initialUrl.startsWith(baseUrl)) {
          setValue("url", baseUrl);
        }
      }
    }
  }, [selectedSocialMedia?.name, initialUrl, setValue, isMultiple]);

  // Handle input change to prevent deletion of base URL
  const handleUrlChange = (socialMediaName?: string, fieldName?: string) => {
    if (isMultiple) {
      // For multiple mode, return a function that takes event
      return (e: React.ChangeEvent<HTMLInputElement>) => {
        if (!socialMediaName || !fieldName) return;

        const mapping = getSocialMediaMapping(socialMediaName);
        const baseUrl = mapping?.baseUrl || "";
        const allowDeleteBaseUrl = mapping?.allowDeleteBaseUrl || false;
        const currentValue = e.target.value;

        // If base URL is empty (like for Mail), allow free input
        if (!baseUrl) {
          setValue(fieldName, currentValue);
          return;
        }

        // If allowDeleteBaseUrl is true (WhatsApp, Téléphone), allow free input
        if (allowDeleteBaseUrl) {
          setValue(fieldName, currentValue);
          return;
        }

        // If user tries to delete base URL, restore it (for other social media)
        if (
          currentValue.length < baseUrl.length ||
          !currentValue.startsWith(baseUrl)
        ) {
          setValue(fieldName, baseUrl);
          return;
        }

        // Allow normal input if base URL is preserved
        setValue(fieldName, currentValue);
      };
    } else {
      // For single mode, return a function that takes event directly
      return (e: React.ChangeEvent<HTMLInputElement>) => {
        if (!selectedSocialMedia?.name) return;

        const mapping = getSocialMediaMapping(selectedSocialMedia.name);
        const baseUrl = mapping?.baseUrl || "";
        const allowDeleteBaseUrl = mapping?.allowDeleteBaseUrl || false;
        const currentValue = e.target.value;

        // If base URL is empty (like for Mail), allow free input
        if (!baseUrl) {
          setValue("url", currentValue);
          return;
        }

        // If allowDeleteBaseUrl is true (WhatsApp, Téléphone), allow free input
        if (allowDeleteBaseUrl) {
          setValue("url", currentValue);
          return;
        }

        // If user tries to delete base URL, restore it (for other social media)
        if (
          currentValue.length < baseUrl.length ||
          !currentValue.startsWith(baseUrl)
        ) {
          setValue("url", baseUrl);
          return;
        }

        // Allow normal input if base URL is preserved
        setValue("url", currentValue);
      };
    }
  };

  // Get placeholder based on social media name
  const getPlaceholderText = (socialMediaName?: string) => {
    const mediaName = isMultiple ? socialMediaName : selectedSocialMedia?.name;
    if (mediaName) {
      return getPlaceholder(mediaName);
    }
    return "https://example.com/username";
  };

  // Auto-fill base URL for a specific social media (only for multiple mode)
  const autoFillBaseUrl = (
    socialMediaName: string,
    fieldName: string,
    currentValue?: string,
  ) => {
    if (!isMultiple) return;

    const baseUrl = getBaseUrl(socialMediaName);
    if (baseUrl && !currentValue) {
      setValue(fieldName, baseUrl);
    } else if (baseUrl && currentValue) {
      if (!currentValue.startsWith(baseUrl)) {
        setValue(fieldName, baseUrl);
      }
    }
  };

  return {
    handleUrlChange,
    getPlaceholderText,
    autoFillBaseUrl,
  };
};

export default useSocialMediaUrl;
