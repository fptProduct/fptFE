import axios from "@/lib/axios";

import { UploadImageEndPoints } from "./constants";
import { UploadImgResponse } from "./types";

export const UploadActions = {
  UploadFile: async (file: File) => {
    const formData = new FormData();
    formData.append("files", file);

    const res = await axios.post<UploadImgResponse>(
      UploadImageEndPoints.UploadFiles,
      formData,
      {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      },
    );

    return res.data;
  },
};
