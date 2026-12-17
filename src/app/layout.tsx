import type { Metadata, Viewport } from "next";
import { SITE } from "@/data/site";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: "CT Design | Flyers esportivos para o seu time",
    template: "%s | CT Design",
  },
  description:
    "Flyers esportivos de pré-jogo, escalação, resultado e destaque da partida. Arte avulsa por R$ 45, pacote por jogo ou planos mensais. Peça pelo WhatsApp.",
  applicationName: "CT Design",
  authors: [{ name: "Caio Toledo" }],
  keywords: ["flyer esportivo", "arte de futebol", "matchday", "escalação", "resultado", "design esportivo", "futsal", "várzea"],
  openGraph: {
    type: "website",
    locale: "pt_BR",
    url: "/",
    siteName: "CT Design",
    title: "CT Design | Flyers esportivos para o seu time",
    description: "Pré-jogo, escalação, resultado e destaque. Avulso por R$ 45 ou em planos mensais.",
    images: [{ url: "/vitrine/ciclo-matchday.jpg", width: 1080, height: 1350, alt: "Arte de pré-jogo feita pela CT Design" }],
  },
  robots: { index: true, follow: true },
  formatDetection: { telephone: false },
};

export const viewport: Viewport = {
  themeColor: "#000000",
  colorScheme: "dark",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}
