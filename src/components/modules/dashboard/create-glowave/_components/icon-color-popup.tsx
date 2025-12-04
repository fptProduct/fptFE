import { forwardRef } from "react";
import { HexColorPicker } from "react-colorful";

interface IconColorPopupProps {
  color: string;
  onChange: (value: string) => void;
}

const ColorPickerPopup = forwardRef<HTMLDivElement, IconColorPopupProps>(
  ({ color, onChange }, ref) => {
    return (
      <div
        ref={ref}
        className="absolute left-0 top-20 z-20 rounded-lg border bg-white shadow-lg"
      >
        <HexColorPicker color={color} onChange={onChange} />
      </div>
    );
  },
);

export default ColorPickerPopup;
