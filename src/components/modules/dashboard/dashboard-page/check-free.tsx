const CheckFree = () => {
  return (
    <div className="absolute left-0 top-0 z-10 flex h-full w-full items-center justify-center rounded-[18px] bg-black/50 px-[50px] text-center text-base lg:text-sm xl:text-base">
      Votre forfait Free ne permet pas d'utiliser cette statistique. Veuillez
      mettre à niveau votre forfait pour pouvoir utiliser cette fonctionnalité.
    </div>
  );
};

export default CheckFree;
