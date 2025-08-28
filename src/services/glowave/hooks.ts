import { useEffect, useState } from "react";

import useHandleError from "@/hooks/use-handle-error";

import { GlowaveActions } from "./actions";
import { GetGlowaveRequest, Glowave, GlowaveTemplates } from "./types";

const LIMIT = 20;
const IS_ONLINE = true;
const IS_OFFLINE = false;
const IS_PUBLISHED = true;

export const useFetchListGlowave = () => {
  const handleError = useHandleError();
  const [glowaveOnline, setGlowaveOnline] = useState<Glowave[] | null>(null);
  const [glowaveOffline, setGlowaveOffline] = useState<Glowave[] | null>(null);
  const [isLoadingOnline, setIsLoadingOnline] = useState(false);
  const [isLoadingOffline, setIsLoadingOffline] = useState(false);
  const page = 1;

  const fetchGlowaveOnline = async () => {
    const dataRequest: GetGlowaveRequest = {
      limit: LIMIT,
      page: page,
      isPublished: IS_ONLINE,
    };
    try {
      setIsLoadingOnline(true);
      const res = await GlowaveActions.GetGlowave(dataRequest);
      setGlowaveOnline(res.payload.data);
    } catch (error) {
      handleError(error);
    } finally {
      setIsLoadingOnline(false);
    }
  };
  const fetchGlowaveOffline = async () => {
    const dataRequest: GetGlowaveRequest = {
      limit: LIMIT,
      page: page,
      isPublished: IS_OFFLINE,
    };
    try {
      setIsLoadingOffline(true);
      const res = await GlowaveActions.GetGlowave(dataRequest);
      setGlowaveOffline(res.payload.data);
    } catch (error) {
      handleError(error);
    } finally {
      setIsLoadingOffline(false);
    }
  };

  useEffect(() => {
    fetchGlowaveOnline();
    fetchGlowaveOffline();
  }, []);

  return {
    glowaveOnline,
    glowaveOffline,
    isLoadingOnline,
    isLoadingOffline,
    fetchGlowaveOnline,
    fetchGlowaveOffline,
  };
};

export const useFetchListGlowaveTemplates = () => {
  const handleError = useHandleError();
  const [glowaveTemplates, setGlowaveTemplates] = useState<GlowaveTemplates[]>(
    [],
  );
  const [isLoading, setIsLoading] = useState(false);
  const page = 1;

  const fetchGlowaveTemplates = async () => {
    const dataRequest: GetGlowaveRequest = {
      limit: LIMIT,
      page: page,
      isPublished: IS_PUBLISHED,
    };
    try {
      setIsLoading(true);
      const res = await GlowaveActions.GetGlowaveTemplates(dataRequest);
      setGlowaveTemplates(res.payload.data);
    } catch (error) {
      handleError(error);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchGlowaveTemplates();
  }, []);

  return {
    isLoading,
    glowaveTemplates,
    fetchGlowaveTemplates,
  };
};
