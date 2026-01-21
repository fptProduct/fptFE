// import { useLocation, useNavigate } from "react-router";

// import ArrowLeft from "@/assets/arrow-left.svg";
// import Logo from "@/assets/Logo-1.svg";
// import { RouteNames } from "@/services/app/route-names";

// const PolicyPage = () => {
//   const navigate = useNavigate();
//   const location = useLocation();
//   const contentType = (location.state as { contentType?: string })?.contentType;

//   const onNavigate = () => {
//     navigate(RouteNames.DashBoard);
//   };

//   const getContent = () => {
//     switch (contentType) {
//       case "community":
//         return {
//           title: "Rejoindre la communauté",
//           content: "Contenu pour Rejoindre la communauté...",
//         };
//       case "conditions":
//         return {
//           title: "Conditions",
//           content: "Contenu pour Conditions...",
//         };
//       default:
//         return {
//           title: "Politique de confidentialité",
//           content: "Contenu pour Politique de confidentialité...",
//         };
//     }
//   };

//   const { title, content } = getContent();

//   return (
//     <div className="flex min-h-screen flex-col bg-white">
//       <div className="flex flex-shrink-0 items-center justify-between bg-black px-[15px] py-5">
//         <p className="flex items-center gap-2 text-sm font-medium text-white">
//           <img src={Logo} alt="logo" className="size-[18px]" />
//           {/* <span>Politique de confidentialité</span> */}
//           {title}
//         </p>

//         <button onClick={onNavigate} className="flex items-center gap-2">
//           <img src={ArrowLeft} alt="back" className="size-[14px] rotate-180" />
//           <p className="text-sm font-medium text-lavenderGray">Modifier</p>
//         </button>
//       </div>

//       <div className="container mx-auto min-h-0 max-w-[470px] flex-1 overflow-y-auto px-6 py-[28px] pb-24 scrollbar-hide">
//         <h2 className="text-2xl font-semibold text-black">{title}</h2>

//         <p className="mt-3 text-sm font-medium text-lavenderGray">{content}</p>
//       </div>

//       <div></div>
//     </div>
//   );
// };

// export default PolicyPage;
