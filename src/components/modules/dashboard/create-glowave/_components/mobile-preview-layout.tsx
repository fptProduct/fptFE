import ArrowLeft from "@/assets/arrow-left.svg";
import Contact from "@/assets/contact-copy.svg";
import Download from "@/assets/Download.svg";
import Exchange from "@/assets/exchange.svg";
import Logo from "@/assets/Logo.svg";
import Picture from "@/assets/picture-icon.svg";

interface MobilePreviewLayoutProps {
  title?: string;
  bio?: string;
  preview?: string | null;
  onClose?: () => void;
}

const MobilePreviewLayout = ({
  title = "Votre titre de l'application",
  bio = "Votre bio ici...",
  preview,
  onClose,
}: MobilePreviewLayoutProps) => {
  return (
    <div className="fixed inset-0 z-50 bg-white md:hidden">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-gray-200 bg-black px-[15px] py-5">
        <p className="flex items-center gap-2 text-sm font-medium">
          <img src={Logo} alt="logo" className="size-[18px]" />
          Voici votre GloWave.
        </p>
        <button onClick={onClose} className="flex items-center gap-2">
          <img src={ArrowLeft} alt="back" className="size-[14px] rotate-180" />
          <p className="text-sm font-medium text-lavenderGray">Modifier</p>
        </button>
      </div>

      {/* Content */}
      <div className="h-[calc(100vh-64px)] overflow-y-auto p-6">
        {/* App Icon */}
        <div className="flex flex-col items-center">
          <div className="mt-3 size-20 rounded-full bg-gray-100 p-4">
            {preview ? (
              <img
                src={preview}
                alt="appIcon"
                className="size-full rounded-full object-cover"
              />
            ) : (
              <img src={Picture} alt="appIcon" className="size-full" />
            )}
          </div>

          {/* App Title */}
          <h2 className="mt-4 text-center text-xl font-medium text-black">
            {title}
          </h2>
          <p className="text-sm text-gray-500">{bio}</p>
        </div>

        {/* Action Buttons */}
        <div className="mt-8 flex w-full flex-col space-y-3">
          <button className="flex w-full items-center justify-center gap-2 rounded-[12px] bg-darkTranslucen px-4 py-3">
            <img src={Download} alt="download" className="size-5" />
            <p className="text-sm font-medium text-black">
              Installer l'application
            </p>
          </button>
          <button className="flex w-full items-center justify-center gap-2 rounded-[12px] bg-darkTranslucen px-4 py-3">
            <img src={Picture} alt="notification" className="size-5" />
            <p className="text-sm font-medium text-black">
              Activer les notifications
            </p>
          </button>
        </div>

        {/* Contact and Exchange Buttons */}
        <div className="mt-6 flex gap-3">
          <button className="flex flex-1 items-center justify-center gap-2 rounded-lg bg-gray-100 px-4 py-3 text-sm font-medium text-black">
            <img src={Contact} alt="contact" className="size-5" />
            Contact
          </button>
          <button className="flex flex-1 items-center justify-center gap-2 rounded-lg bg-gray-100 px-4 py-3 text-sm font-medium text-black">
            <img src={Exchange} alt="exchange" className="size-5" />
            Échange
          </button>
        </div>
      </div>
    </div>
  );
};

export default MobilePreviewLayout;
