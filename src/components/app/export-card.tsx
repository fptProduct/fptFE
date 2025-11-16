import {
  forwardRef,
  useEffect,
  useImperativeHandle,
  useRef,
  useState,
} from "react";
import { Image as KonvaImage, Layer, Stage, Text } from "react-konva";
import QRCode from "react-qrcode-logo";
import useImage from "use-image";

import { dataURLtoFile } from "@/utils/data-url-to-file";

const imgWidth = 350;
const imgHeight = 230;

interface ExportCardProps {
  text1: string;
  text2: string;
  glowaveId: string;
}

export interface ExportCardHandle {
  handleExport: () => Promise<File | undefined>;
}

const URL_QR = window.location.origin;

const ExportCard = forwardRef<ExportCardHandle, ExportCardProps>(
  ({ text1, text2, glowaveId }, ref) => {
    const stageRef = useRef<any>(null);
    const qrRef = useRef<any>(null);
    const text1Ref = useRef<any>(null);
    const text2Ref = useRef<any>(null);
    const [qrSrc, setQrSrc] = useState("");

    const [bgImage] = useImage("/assets/card-back-image.png");

    const [qrImage] = useImage(qrSrc);

    const displayText1 = text1 || "Prénom Nom";
    const displayText2 = text2 || "Entreprise";

    useEffect(() => {
      const timer = setTimeout(() => {
        const canvas = qrRef.current?.canvasRef?.current;
        if (canvas) {
          const dataUrl = canvas.toDataURL("image/png");
          setQrSrc(dataUrl);
        }
      }, 300);
      return () => clearTimeout(timer);
    }, [glowaveId]);

    useEffect(() => {
      document.fonts.ready.then(() => {
        stageRef.current?.batchDraw();
      });
    }, []);

    const handleExport = async () => {
      if (!stageRef.current) return;
      await document.fonts.ready;

      if (!qrSrc) {
        const canvas = qrRef.current?.canvasRef?.current;
        if (canvas) {
          setQrSrc(canvas.toDataURL("image/png"));
        } else {
          console.warn("QR not ready, please try again!");
          return;
        }
      }

      const originalText1 = text1Ref.current?.text();
      const originalText2 = text2Ref.current?.text();

      if (text1Ref.current) {
        text1Ref.current.text(text1 || "");
      }
      if (text2Ref.current) {
        text2Ref.current.text(text2 || "");
      }

      stageRef.current.batchDraw();
      const uri = stageRef.current.toDataURL({
        pixelRatio: 2,
      });

      if (text1Ref.current && originalText1) {
        text1Ref.current.text(originalText1);
      }
      if (text2Ref.current && originalText2) {
        text2Ref.current.text(originalText2);
      }
      stageRef.current.batchDraw();

      const file = dataURLtoFile(uri, "card_pvc.png");
      return file;
    };

    useImperativeHandle(ref, () => ({ handleExport }));

    return (
      <div>
        <div className="hidden">
          <QRCode
            ref={qrRef}
            key={glowaveId}
            value={`${URL_QR}/info/${glowaveId}`}
            size={150}
            logoImage="/assets/logo-qr.svg"
            logoWidth={30}
            logoHeight={30}
            logoOpacity={1}
            logoPadding={5}
            removeQrCodeBehindLogo={true}
            ecLevel="H"
          />
        </div>

        <Stage width={imgWidth} height={imgHeight} ref={stageRef}>
          <Layer>
            {bgImage && (
              <KonvaImage image={bgImage} width={imgWidth} height={imgHeight} />
            )}

            <Text
              ref={text1Ref}
              x={20}
              y={16}
              text={displayText1}
              fontSize={16}
              fill="#ECE4FF"
              fontFamily="Manrope"
              fontStyle="normal"
            />

            <Text
              ref={text2Ref}
              x={20}
              y={38}
              text={displayText2}
              fontSize={11}
              fill="#A673FF"
              fontFamily="Manrope"
              fontStyle="bold"
            />

            {qrImage && (
              <KonvaImage
                image={qrImage}
                x={266}
                y={144}
                width={64}
                height={64}
              />
            )}
          </Layer>
        </Stage>
      </div>
    );
  },
);

export default ExportCard;
