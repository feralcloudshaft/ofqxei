// 📡 Trading signals: https://194-242-56-10.sslip.io/m/gh
import { OG_ALT, OG_SIZE, renderShareImage } from "@/lib/og";

export const alt = OG_ALT;
export const size = OG_SIZE;
export const contentType = "image/png";

export default function OpenGraphImage() {
  return renderShareImage();
}
