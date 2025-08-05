import { useEffect } from "react";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import BaseInput from "@/components/common/base-input";

import { cn } from "@/lib/utils";

import {
  editPaginationSchema,
  EditPaginationSchemaFormValues,
} from "./validate-prospect";

interface EditPaginationProps {
  className?: string;
  onClose?: () => void;
  visible?: boolean;
  totalPage: number;
  onSubmitPage: (page: number) => void;
  currentPage?: number;
}
const EditPagination = ({
  className = "",
  onClose,
  visible,
  totalPage,
  onSubmitPage,
  currentPage,
}: EditPaginationProps) => {
  const { handleSubmit, control, reset } =
    useForm<EditPaginationSchemaFormValues>({
      resolver: zodResolver(editPaginationSchema),
      defaultValues: {
        number: currentPage?.toString() || "1",
      },
    });

  useEffect(() => {
    if (visible) {
      reset({ number: currentPage?.toString() || "1" });
    }
  }, [visible, reset]);

  const onSubmit = (data: { number: string }) => {
    let pageNum = parseInt(data.number, 10);
    if (isNaN(pageNum) || pageNum < 1) pageNum = 1;
    if (pageNum > totalPage) pageNum = totalPage;
    onSubmitPage(pageNum);
    onClose?.();
  };
  return (
    <form
      className={cn(
        "filter-blur input-border background-calendar w-[150px] overflow-hidden rounded-xl",
        className,
      )}
      onSubmit={handleSubmit(onSubmit)}
    >
      <div className="input-border h-1/2 rounded-t-xl border p-[10px]">
        <Controller
          control={control}
          name="number"
          render={({ field, fieldState: { error } }) => (
            <BaseInput
              {...field}
              value={field.value ?? ""}
              type="text"
              className="h-[30px] w-full rounded-xl text-sm font-medium"
              error={error?.message}
              onChange={(e) => {
                const value = e.target.value.replace(/[^0-9]/g, "");
                field.onChange(value);
              }}
              inputMode="numeric"
              pattern="[0-9]*"
            />
          )}
        />
      </div>
      <div className="rounded-b-xl border border-t-0 p-2">
        <button
          type="submit"
          className="input-border h-full w-full rounded-[6px] px-[6px] py-2 text-left text-sm font-medium leading-none transition-all duration-300 hover:bg-lavenderGray/10"
        >
          Allez à la page
        </button>
      </div>
    </form>
  );
};

export default EditPagination;
