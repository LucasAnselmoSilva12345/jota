import "@/styles/globals.css";
import { useAuthSync } from "@/store/useAuthSync";
import type { AppProps } from "next/app";
import { Inter, Source_Serif_4 } from "next/font/google";

const sans = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const serif = Source_Serif_4({
  subsets: ["latin"],
  variable: "--font-source-serif",
  display: "swap",
});

export default function App({ Component, pageProps }: AppProps) {
  useAuthSync();

  return (
    <div className={`${sans.variable} ${serif.variable} font-sans`}>
      <Component {...pageProps} />
    </div>
  );
}
