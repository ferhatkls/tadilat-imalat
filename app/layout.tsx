import "@fontsource-variable/manrope";
import "./style.css";
import { brand, labels } from "../content/site";
export const metadata = { title: brand + " | " + labels.copyright };
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="tr">
      <body>{children}</body>
    </html>
  );
}
