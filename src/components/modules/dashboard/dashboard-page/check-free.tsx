import { cn } from "@/lib/utils";

interface CheckFreeProps {
  className?: string;
}
const CheckFree = ({ className }: CheckFreeProps) => {
  return (
    <div
      className={cn(
        "absolute left-0 top-0 z-10 flex h-full w-full items-center justify-center rounded-[18px] bg-black/80 px-[50px] text-center text-base lg:text-sm xl:text-base",
        className,
      )}
    >
      Votre forfait Free ne permet pas d'utiliser cette statistique. Veuillez
      mettre à niveau votre forfait pour pouvoir utiliser cette fonctionnalité.
    </div>
  );
};

export default CheckFree;
