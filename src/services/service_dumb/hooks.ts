import { useQuery } from "@tanstack/react-query";

import { DumbActions } from "./actions";
import { IQueryDumbHistory } from "./types";

export const useDumbDetails = (_id: string, open: boolean) =>
  useQuery({
    queryKey: ["dumb-details", _id],
    queryFn: () => DumbActions.GetDetails(_id),
    enabled: Boolean(_id) && open,
    staleTime: 1000 * 60 * 60 * 1, // 1 hour
  });

export const useDumbHistory = (query: IQueryDumbHistory) =>
  useQuery({
    queryKey: ["dumb-history", query],
    queryFn: () => DumbActions.GetHistory(query),
    placeholderData: (prev) => prev,
  });
