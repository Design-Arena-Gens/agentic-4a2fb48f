import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-primary",
});

const siteUrl = "https://agentic-4a2fb48f.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "ICEEM Tunisie | Robot de désinfection UV-C SteriPro",
  description:
    "Robot UV-C SteriPro certifié par le Ministère de la Santé en Tunisie. ICEEM accompagne cliniques et hôpitaux pour éliminer 99,9999 % des agents infectieux en moins de 10 minutes.",
  openGraph: {
    title: "ICEEM Tunisie | Robot UV-C SteriPro",
    description:
      "Solution de désinfection UV-C log 6 pour blocs opératoires, chambres et salles critiques. Démonstration gratuite partout en Tunisie.",
    url: siteUrl,
    siteName: "ICEEM Tunisie",
    locale: "fr_FR",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "ICEEM Tunisie | Robot UV-C SteriPro",
    description:
      "Éliminez 99,9999 % des bactéries et virus en 10 minutes avec le robot de désinfection UV-C certifié SteriPro.",
  },
  alternates: {
    canonical: siteUrl,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr" suppressHydrationWarning>
      <body className={`${plusJakarta.variable} antialiased bg-slate-950 text-slate-100`}>
        {children}
      </body>
    </html>
  );
}
