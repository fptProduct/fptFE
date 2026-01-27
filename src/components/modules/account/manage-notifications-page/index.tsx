import { useEffect, useRef, useState } from "react";

import useHandleError from "@/hooks/use-handle-error";
import { UserActions } from "@/services/user/actions";
import { useUserStores } from "@/services/user/stores";
import type { NotificationSettingRequest } from "@/services/user/types";

import CardManageNotification from "./card-manage-notification";

const ManageNotificationsPage = () => {
  const debounceTimerRef = useRef<number | null>(null);
  const { user } = useUserStores.getState();

  const DEBOUNCE_MS = 500;
  const [settings, setSettings] = useState<NotificationSettingRequest>({
    glowaveEmail: user!.notificationSetting?.glowaveEmail || false,
    glowaveFCM: user!.notificationSetting?.glowaveFCM || false,
    referralEmail: user!.notificationSetting?.referralEmail || false,
    referralFCM: user!.notificationSetting?.referralFCM || false,
    exchangeEmail: user!.notificationSetting?.exchangeEmail || false,
    exchangeFCM: user!.notificationSetting?.exchangeFCM || false,
  });

  const handleError = useHandleError();

  const flushSave = async (payload: NotificationSettingRequest) => {
    try {
      const res = await UserActions.NotificationSetting(payload);
      setSettings(res.payload.notificationSetting);

      useUserStores.setState({
        user: {
          ...user!,
          notificationSetting: res.payload.notificationSetting,
        },
      });
    } catch (err) {
      handleError(err);
    }
  };

  const scheduleSave = (payload: NotificationSettingRequest) => {
    if (debounceTimerRef.current) window.clearTimeout(debounceTimerRef.current);
    debounceTimerRef.current = window.setTimeout(() => {
      flushSave(payload);
    }, DEBOUNCE_MS);
  };

  const updateSetting = (partial: Partial<NotificationSettingRequest>) => {
    setSettings((prev) => {
      const next = { ...prev, ...partial };
      scheduleSave(next);
      return next;
    });
  };

  useEffect(() => {
    return () => {
      if (debounceTimerRef.current)
        window.clearTimeout(debounceTimerRef.current);
    };
  }, []);

  return (
    <div className="mx-auto my-8 max-w-[560px]">
      <h4 className="text-xl font-semibold">Notifications</h4>
      <p className="text-sm font-medium text-lavenderGray">
        Gérez la manière dont vous serez notifié
      </p>
      <div className="mt-[30px]">
        <h5 className="text-base font-medium text-lavenderGray">Par Email</h5>
        <div className="mt-[30px] space-y-3">
          <CardManageNotification
            title="GloWave News"
            desc="Restez informés des nouveautés et actualités de  GloWave."
            checked={settings.glowaveEmail}
            onChange={(v) => updateSetting({ glowaveEmail: v })}
          />
          <CardManageNotification
            title="Parrainage"
            desc="Suivez vos gains et les statuts de vos filleuls."
            checked={settings.referralEmail}
            onChange={(v) => updateSetting({ referralEmail: v })}
          />
          <CardManageNotification
            title="Prospect"
            desc="Soyez immédiatement informé lorsqu’un prospect transmet ses coordonnées."
            checked={settings.exchangeEmail}
            onChange={(v) => updateSetting({ exchangeEmail: v })}
          />
        </div>
      </div>

      <div className="mt-[30px]">
        <h5 className="text-base font-medium text-lavenderGray">
          Dans l’application
        </h5>
        <div className="mb-[80px] mt-[30px] space-y-3 lg:mb-0">
          <CardManageNotification
            title="GloWave News"
            desc="Restez informés des nouveautés et actualités de  GloWave."
            checked={settings.glowaveFCM}
            onChange={(v) => updateSetting({ glowaveFCM: v })}
          />
          <CardManageNotification
            title="Parrainage"
            desc="Suivez vos gains et les statuts de vos filleuls."
            checked={settings.referralFCM}
            onChange={(v) => updateSetting({ referralFCM: v })}
          />
          <CardManageNotification
            title="Prospect"
            desc="Soyez immédiatement informé lorsqu’un prospect transmet ses coordonnées."
            checked={settings.exchangeFCM}
            onChange={(v) => updateSetting({ exchangeFCM: v })}
          />
          {/* <CardManageNotification
            title="Activité utilisateur"
            desc="Soyez alertés des activités importantes liées à votre compte."
            checked={false}
            onChange={undefined}
          /> */}
        </div>
      </div>
    </div>
  );
};

export default ManageNotificationsPage;
