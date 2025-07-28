import Amex from "@/assets/amex-icon.svg";
import Diners from "@/assets/diners-icon.svg";
import Discover from "@/assets/discover-icon.svg";
import Jcb from "@/assets/jcb-icon.svg";
import Mastercard from "@/assets/mastercard-icon.svg";
import Unionpay from "@/assets/unionpay-icon.svg";
import Visa from "@/assets/Visa-icon.svg";

export const PAYMENT_CARDS = [
  {
    type: "visa",
    src: Visa,
    alt: "visa",
    width: 24,
    height: 16,
  },
  {
    type: "mastercard",
    src: Mastercard,
    alt: "mastercard",
    width: 24,
    height: 16,
  },
  {
    type: "amex",
    src: Amex,
    alt: "amex",
    width: 24,
    height: 16,
  },
  {
    type: "discover",
    src: Discover,
    alt: "visa",
    width: 24,
    height: 16,
  },
  {
    type: "jcb",
    src: Jcb,
    alt: "jcb",
    width: 23,
    height: 16,
  },
  {
    type: "dinersclub",
    src: Diners,
    alt: "diners",
    width: 24,
    height: 16,
  },
  {
    type: "unionpay",
    src: Unionpay,
    alt: "unionpay",
    width: 24,
    height: 16,
  },
];
