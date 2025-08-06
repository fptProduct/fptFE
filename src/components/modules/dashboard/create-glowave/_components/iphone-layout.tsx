import Bell from "@/assets/bell.png";
import Contact from "@/assets/contact-copy.svg";
import Download from "@/assets/Download.svg";
import Exchange from "@/assets/exchange.svg";
import IconIphone from "@/assets/icon-iphone.svg";
import Iphone from "@/assets/iphone.svg";
import Picture from "@/assets/picture-icon.svg";

interface IphoneLayoutProps {
  title?: string;
  bio?: string;
  preview?: string | null;
  selectedSocialNetworks?: {
    icon: string;
    name: string;
    value: string;
  }[];
}

const IphoneLayout = ({
  title = "Votre titre de l'application",
  bio = "Votre bio ici...",
  preview,
  selectedSocialNetworks,
}: IphoneLayoutProps) => {
  return (
    <div className="flex w-[400px] justify-center py-5">
      <div className="relative">
        <img src={Iphone} alt="Iphone" className="relative w-[280px]" />
        {/* Dynamic Island */}
        <div className="absolute left-1/2 top-[20px] z-10 h-[30px] w-[95px] -translate-x-1/2 rounded-[20px] bg-black"></div>
        <img
          src={IconIphone}
          alt=""
          className="absolute right-5 top-[32px] z-10"
        />
        {/* Content Area */}
        <div className="absolute inset-x-[15px] inset-y-[10px] z-0 flex w-[90%] flex-col items-center justify-start rounded-[40px] bg-white pt-14">
          {/* App Icon */}
          <div className="mt-3 flex size-16 items-center justify-center rounded-full bg-gray-100">
            {preview ? (
              <img
                src={preview}
                alt="appIcon"
                className="size-full rounded-full object-cover"
              />
            ) : (
              <img src={Picture} alt="appIcon" className="size-8" />
            )}
          </div>

          {/* App Title */}
          <h2 className="mt-4 max-w-[200px] truncate text-center text-lg font-medium text-black">
            {title}
          </h2>
          <p className="max-w-[100px] truncate text-sm text-gray-500">{bio}</p>

          {/* Selected Social Networks */}
          {selectedSocialNetworks && selectedSocialNetworks.length > 0 && (
            <div className="mt-2 flex items-center gap-2 text-sm text-black">
              {selectedSocialNetworks.slice(0, 5).map((item) => (
                <img
                  key={item.name}
                  src={item.icon}
                  alt={item.name}
                  className="size-5"
                />
              ))}
              {selectedSocialNetworks.length > 5 && (
                <span className="flex size-4 items-center justify-center rounded-full text-xs font-bold">
                  ...
                </span>
              )}
            </div>
          )}

          {/* Action Buttons */}
          <div className="mt-6 flex w-full flex-col space-y-3 px-4">
            <button className="flex items-center gap-2 rounded-xl bg-darkTranslucen px-4 py-2">
              <img src={Download} alt="download" className="size-4" />
              <p className="text-sm text-black">Installer l'application</p>
            </button>
            <button className="flex items-center gap-2 rounded-xl bg-darkTranslucen px-4 py-2">
              <img src={Bell} alt="notification" className="size-4" />
              <p className="text-sm text-black">Activer les notifications</p>
            </button>
          </div>

          {/* Contact and Exchange Buttons */}
          <div className="mt-4 flex gap-3 px-4">
            <button className="flex items-center gap-2 rounded-lg bg-gray-100 px-4 py-2 text-sm text-black">
              <img src={Contact} alt="contact" className="size-5" />
              Contact
            </button>
            <button className="flex items-center gap-2 rounded-lg bg-gray-100 px-4 py-2 text-sm text-black">
              <img src={Exchange} alt="exchange" className="size-5" />
              Échange
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default IphoneLayout;
