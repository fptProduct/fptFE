import CommonButton from "./button";

interface PopupActionConfirmProps {
  isOpen: boolean;
  title: string;
  description?: string;
  cancelText?: string;
  confirmText?: string;
  onCancel: () => void;
  onConfirm: () => void;
}

const PopupActionConfirm = ({
  isOpen,
  title,
  description,
  cancelText = "Annuler",
  confirmText = "Confirmer",
  onCancel,
  onConfirm,
}: PopupActionConfirmProps) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
      <div className="card-border-7 w-[450px] rounded-xl bg-mutedAubergine p-3 text-center">
        <h2 className="text-base font-semibold text-white">{title}</h2>

        <p className="my-3 text-sm font-medium text-lavenderGray">
          {description}
        </p>

        <div className="flex items-center justify-center gap-3">
          <CommonButton
            variant="secondary"
            onClick={onCancel}
            className="flex-1"
          >
            {cancelText}
          </CommonButton>
          <CommonButton
            variant="primary"
            onClick={onConfirm}
            className="flex-1"
          >
            {confirmText}
          </CommonButton>
        </div>
      </div>
    </div>
  );
};

export default PopupActionConfirm;
