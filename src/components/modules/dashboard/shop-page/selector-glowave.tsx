import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router";

import AppIcon from "@/components/app/app-icon";
import CommonButton from "@/components/common/button";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";

import useHandleError from "@/hooks/use-handle-error";
import { cn } from "@/lib/utils";
import { RouteNames } from "@/services/app/route-names";
import { TeamActions } from "@/services/team/actions";
import type { Glowaves } from "@/services/team/types";

type SelectorGloWaveProps = {
  onSelectionChange?: (selected: {
    id: string | null;
    name: string | null;
  }) => void;
  defaultGlowaveId?: string | null;
};

const SelectorGloWave = ({
  onSelectionChange,
  defaultGlowaveId,
}: SelectorGloWaveProps) => {
  const [open, setOpen] = useState(false);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [items, setItems] = useState<Glowaves[]>([]);
  const [search, setSearch] = useState("");

  const handleError = useHandleError();
  const navigate = useNavigate();

  useEffect(() => {
    const fetchGlowaves = async () => {
      try {
        const res = await TeamActions.GetTeamGlowaves();
        setItems(res.payload || []);
      } catch (err: any) {
        handleError(err);
        setItems([]);
      }
    };

    fetchGlowaves();
  }, []);

  useEffect(() => {
    if (
      !selectedId &&
      defaultGlowaveId &&
      items.some((item) => item._id === defaultGlowaveId)
    ) {
      setSelectedId(defaultGlowaveId);
      const defaultName =
        items.find((item) => item._id === defaultGlowaveId)?.name || null;
      onSelectionChange?.({ id: defaultGlowaveId, name: defaultName });
    }
  }, [defaultGlowaveId, items, onSelectionChange, selectedId]);

  const handleValidate = () => {
    if (items.length === 0) {
      navigate(`${RouteNames.MesGloWave}/create?mode=glowave`);
    } else {
      setOpen(false);
    }
  };

  const selectedName = selectedId
    ? items.find((item) => item._id === selectedId)?.name
    : null;

  const filteredItems = useMemo(() => {
    if (!search.trim()) return items;
    const keyword = search.toLowerCase().trim();
    return items.filter((item) =>
      (item.name || "").toLowerCase().includes(keyword),
    );
  }, [items, search]);

  useEffect(() => {
    if (!open) setSearch("");
  }, [open]);

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger
        asChild
        className="flex cursor-pointer items-center justify-between gap-3"
      >
        <div className="card-border-5 select-gradient flex min-w-[190px] items-center justify-between gap-2 rounded-xl px-3 py-2 text-sm font-medium text-white">
          <p className="min-w-0 flex-1 whitespace-nowrap break-all">
            {selectedName || "Choix de la GloWave Profile"}
          </p>
          <AppIcon src="/assets/select-icon.svg#id" width={7} height={14} />
        </div>
      </PopoverTrigger>

      <PopoverContent className="background-calendar card-border-3 w-[232px] rounded-2xl p-0 py-[10px] text-white backdrop-blur-[60px] backdrop-filter">
        <div className="flex flex-col gap-1">
          <div className="input-border text-quaternary-2 border-b px-[18px] pb-3 text-sm font-medium">
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Rechercher"
              className="w-full bg-transparent outline-none placeholder:text-white/60"
            />
          </div>
          <div className="px-[10px]">
            {items.length === 0 && (
              <p className="px-2 py-2 text-sm text-lavenderGray">
                Aucune GloWave Profile disponible
              </p>
            )}
            {items.length > 0 && filteredItems.length === 0 && (
              <p className="px-2 py-2 text-sm text-lavenderGray">
                Aucun résultat
              </p>
            )}
            {filteredItems.map((u) => (
              <button
                key={u._id}
                onClick={() => {
                  setSelectedId(u._id);
                  onSelectionChange?.({ id: u._id, name: u.name || null });
                }}
                className={cn(
                  "flex w-full items-center gap-[5px] rounded-md p-2 transition-all",
                  selectedId === u._id && "bg-lavenderGray/10",
                )}
              >
                <div className="text-lavenderGray">
                  <AppIcon
                    src="/assets/user-icon.svg#id"
                    width={14}
                    height={14}
                  />
                </div>
                <span className="line-clamp-1 break-all">{u.name}</span>
              </button>
            ))}

            <CommonButton
              variant="primary"
              className="mt-3 w-full"
              onClick={handleValidate}
            >
              {items.length === 0 ? "Créer une GloWave Profile" : "Valider"}
            </CommonButton>
          </div>
        </div>
      </PopoverContent>
    </Popover>
  );
};

export default SelectorGloWave;
