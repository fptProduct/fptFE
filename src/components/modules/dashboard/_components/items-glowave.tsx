// import { useState } from "react";

// import CardNotification from "@/components/common/card-notification";

// import cheveron from "@/assets/chevron-icon.svg";
// import save from "@/assets/save.svg";
// import share from "@/assets/share.svg";
// import view from "@/assets/view.svg";
// import { cn } from "@/lib/utils";

// import SelectsDropdown from "../_common/selects-dropdown";

// import InputCheckbox from "./input-checkbox";

// // import SelectsDropdown from "./selects-dropdown";

// export interface GloWaveItemProps {
//   name: string;
//   id: string;
//   avatar: string;
//   views: number;
//   subscribers: number;
//   isOnline?: boolean;
// }

// const GloWaveItem = ({
//   name,
//   id,
//   avatar,
//   views,
//   subscribers,
//   isOnline,
// }: GloWaveItemProps) => {
//   const [isChecked, setIsChecked] = useState(false);
//   const [isDropdownOpen, setIsDropdownOpen] = useState(false);

//   return (
//     <CardNotification
//       shadow
//       className="relative flex flex-col justify-between rounded-xl border border-light bg-GunmetalGray/30 p-3 md:p-4"
//     >
//       {/* Checkbox */}
//       <div className="absolute right-2 top-2 md:right-4 md:top-4">
//         <InputCheckbox checked={isChecked} onChange={setIsChecked} size="md" />
//       </div>

//       <div className="flex items-start gap-3 md:items-center md:gap-4">
//         {/* Avatar */}
//         <div className="relative">
//           <img
//             src={avatar}
//             alt={name}
//             className="size-20 rounded-lg object-cover md:size-20"
//           />
//         </div>

//         {/* Info */}
//         <div className="flex flex-col gap-2">
//           <div className="flex">
//             <p
//               className={cn(
//                 "rounded-[50px] border px-2 py-0.5 text-xs md:py-1",
//                 isOnline
//                   ? "border-emerald text-emerald"
//                   : "border-red-500 text-red-500",
//               )}
//             >
//               {isOnline ? "En ligne" : "Hors ligne"}
//             </p>
//           </div>
//           <h3 className="text-base font-medium text-white md:text-lg">
//             {name}
//           </h3>
//           <div className="flex gap-1">
//             <p className="text-xs text-lavenderGray">{id}</p>
//             <img src={save} alt="save" className="size-[14px]" />
//           </div>
//         </div>
//       </div>
//       <div className="flex items-center gap-2 text-xs text-lavenderGray md:gap-4 xl:pl-24">
//         <div className="flex items-center gap-1">
//           <img src={view} alt="view" className="size-4" />
//           <span className="text-sm">{views} vues</span>
//         </div>
//         <div className="flex items-center gap-1">
//           <img src={view} alt="view" className="size-4" />
//           <span className="text-sm">{subscribers}</span>
//           <span className="text-sm">
//             {subscribers === 0 ? "abonné" : "abonnés"}
//           </span>
//         </div>
//         <button className="flex items-center gap-1">
//           <img src={share} alt="share" className="size-[18px]" />
//           <span className="text-sm">Partager</span>
//         </button>
//       </div>

//       <div className="relative">
//         <button
//           className="mt-3 flex w-full items-center justify-between gap-2 rounded-[12px] bg-lightGray/30 px-4 py-2 text-sm text-white backdrop-blur-md md:mt-4 md:px-5"
//           onClick={() => setIsDropdownOpen(!isDropdownOpen)}
//         >
//           <span>Sélectionner</span>
//           <img
//             src={cheveron}
//             alt="left"
//             className={`size-4 transition-transform duration-200 md:size-4 ${isDropdownOpen ? "rotate-90" : ""}`}
//           />
//         </button>

//         <SelectsDropdown
//           isOpen={isDropdownOpen}
//           onClose={() => setIsDropdownOpen(false)}
//         />
//       </div>
//     </CardNotification>
//   );
// };

// export default GloWaveItem;
