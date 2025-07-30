import { Controller, useForm } from "react-hook-form";
import { Link } from "react-router-dom";

import AppIcon from "@/components/app/app-icon";
import BaseInput from "@/components/common/base-input";
import CommonButton from "@/components/common/button";
import { useDashboard } from "@/components/layouts/dashboard-layout";

import { RouteNames } from "@/services/app/route-names";

import ButtonAction from "../_components/button-action";
import NavBar from "../_components/navbar";

import CardItem from "./card-item";
import SectionCard from "./section-card";

export type Card = {
  title: string;
  desc: string;
  code: string;
  quantity: number;
  subscribers: number;
  shipments?: number;
  clicks?: number;
  date?: string;
};

const programmeeCards: Card[] = [
  {
    title: "Titre exemple notification push",
    desc: "Description exemple pour la notifications push, lorem ipsum lorem ipsum lorem ipsum lorem ipsum",
    code: "GW-846964268-N",
    quantity: 2,
    subscribers: 1459,
    date: "Programmé le 22/04/2025 13h30",
  },
];

const brouillonCards: Card[] = [
  {
    title: "Titre exemple notification push",
    desc: "Description exemple pour la notifications push, lorem ipsum lorem ipsum lorem ipsum lorem ipsum",
    code: "GW-846964268-N",
    quantity: 2,
    subscribers: 1459,
  },
  {
    title: "Titre exemple notification push",
    desc: "Description exemple pour la notifications push, lorem ipsum lorem ipsum lorem ipsum lorem ipsum",
    code: "GW-846964268-N",
    quantity: 2,
    subscribers: 1459,
  },
];
const envoyeeCards: Card[] = [
  {
    title: "Titre exemple notification push",
    desc: "Description exemple pour la notifications push, lorem ipsum lorem ipsum lorem ipsum lorem ipsum",
    code: "GW-846964268-N",
    quantity: 2,
    subscribers: 11459,
    shipments: 11459,
    clicks: 8458,
    date: "Programmé le 22/04/2025 13h30",
  },
  {
    title: "Titre exemple notification push",
    desc: "Description exemple pour la notifications push, lorem ipsum lorem ipsum lorem ipsum lorem ipsum",
    code: "GW-846964268-N",
    quantity: 2,
    subscribers: 11459,
    shipments: 11459,
    clicks: 8458,
    date: "Programmé le 22/04/2025 13h30",
  },
  {
    title: "Titre exemple notification push",
    desc: "Description exemple pour la notifications push, lorem ipsum lorem ipsum lorem ipsum lorem ipsum",
    code: "GW-846964268-N",
    quantity: 2,
    subscribers: 11459,
    shipments: 11459,
    clicks: 8458,
    date: "Programmé le 22/04/2025 13h30",
  },
];
const NotificationsPage = () => {
  const { handleSubmit, control } = useForm();
  const { isCollapsed, setIsCollapsed } = useDashboard();

  const onSubmit = (data: any) => {
    console.log(data);
  };
  return (
    <div>
      <NavBar onToggle={setIsCollapsed} isCollapsed={isCollapsed}>
        <div className="ml-[10px] flex w-full items-center justify-between">
          <p className="text-lg font-semibold">Notification</p>
          <CommonButton variant="primary" className="z-40">
            <AppIcon src="/assets/plus-icon.svg" width={12} height={12} />
            <Link
              to={RouteNames.NotificationPush}
              className="hidden text-base md:block"
            >
              Créer une notification
            </Link>
            <Link
              to={RouteNames.NotificationPush}
              className="block text-base md:hidden"
            >
              Créer
            </Link>
          </CommonButton>
        </div>
      </NavBar>

      <div className="mx-auto mt-[72px] max-w-[393px] px-4 py-8 md:max-w-[560px] md:px-0">
        <form
          className="flex justify-center gap-[10px]"
          onSubmit={handleSubmit(onSubmit)}
        >
          <Controller
            control={control}
            name="search"
            render={({ field }) => (
              <BaseInput
                {...field}
                className="h-[38px] w-full md:w-[459px]"
                placeholder="Rechercher"
                icon={
                  <AppIcon
                    src="/assets/search-icon.svg"
                    width={18}
                    height={18}
                  />
                }
              />
            )}
          />

          <button type="submit">
            <ButtonAction
              icon={
                <AppIcon src="/assets/filter-icon.svg" width={14} height={14} />
              }
            />
          </button>
        </form>
        <div className="mt-[30px] w-full">
          <SectionCard title="Programmée">
            {programmeeCards.map((card, index) => (
              <CardItem key={index} card={card} type="programmee" />
            ))}
          </SectionCard>

          <SectionCard title="Brouillon">
            {brouillonCards.map((card, index) => (
              <CardItem key={index} card={card} type="brouillon" />
            ))}
          </SectionCard>

          <SectionCard title="Historique">
            {envoyeeCards.map((card, index) => (
              <CardItem key={index} card={card} type="envoyee" />
            ))}
          </SectionCard>
        </div>
      </div>
    </div>
  );
};

export default NotificationsPage;
