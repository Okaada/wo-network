import type { Metadata } from "next";
import { Barlow, Barlow_Condensed, Nunito } from "next/font/google";
import "./globals.css";
import ThemeProvider from "./components/ThemeProvider";

const barlow = Barlow({
  subsets: ["latin"],
  variable: "--font-barlow",
  weight: ["400", "500", "600"],
});

const barlowCondensed = Barlow_Condensed({
  subsets: ["latin"],
  variable: "--font-barlow-condensed",
  weight: ["500", "600", "700", "800"],
});

// wordmark stand-in until the original vector logo is supplied
const nunito = Nunito({
  subsets: ["latin"],
  variable: "--font-logo",
  weight: ["500", "800"],
});

export const metadata: Metadata = {
  title: "W.O Network · Suporte e infraestrutura de TI desde 2000",
  description:
    "Field service, profissionais alocados, fibra óptica, redes e projetos de infraestrutura de TI. Em serviço desde 3 de agosto de 2000.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" suppressHydrationWarning>
      <body className={`${barlow.variable} ${barlowCondensed.variable} ${nunito.variable} font-sans antialiased`}>
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
