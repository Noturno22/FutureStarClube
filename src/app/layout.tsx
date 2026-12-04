import type { Metadata } from "next";
import { Archivo } from "next/font/google";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Reveal from "@/components/Reveal";
import SplashScreen from "@/components/SplashScreen";
import "./globals.css";

const archivo = Archivo({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
  style: ["normal", "italic"],
  variable: "--font-archivo",
  display: "swap",
});

const siteUrl = process.env.SITE_URL || "http://localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "FUTURAS ESTRELAS — Academia de Futebol em Luanda",
    template: "%s | FUTURAS ESTRELAS",
  },
  description:
    "Academia de futebol em Cacuaco, Luanda. Formamos campeões, com disciplina, sonhos e futuro. Mais que uma Academia, um caminho para o futuro.",
  keywords: [
    "academia de futebol em Luanda",
    "formação de futebol em Angola",
    "academia de futebol Cacuaco",
    "formação de jovens futebolistas",
    "Futuras Estrelas",
  ],
  openGraph: {
    title: "FUTURAS ESTRELAS — Academia de Futebol",
    description:
      "Formamos campeões, com disciplina, sonhos e futuro. Academia de futebol em Cacuaco, Luanda.",
    locale: "pt_AO",
    type: "website",
    siteName: "FUTURAS ESTRELAS",
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="pt" className={`${archivo.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col font-sans">
        <script
          dangerouslySetInnerHTML={{
            __html:
              "document.documentElement.classList.add('has-reveal');" +
              "setTimeout(function(){if(!document.documentElement.dataset.revealReady)document.documentElement.classList.remove('has-reveal')},4000);" +
              "setTimeout(function(){var s=document.getElementById('splash');if(s){s.style.opacity='0';s.style.pointerEvents='none';setTimeout(function(){if(s.parentNode)s.parentNode.removeChild(s)},500)}},6000);",
          }}
        />
        <SplashScreen />
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
        <Reveal />
      </body>
    </html>
  );
}
