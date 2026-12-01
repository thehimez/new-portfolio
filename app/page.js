import { readFileSync } from "node:fs";
import { join } from "node:path";
import { Domine, Inter } from "next/font/google";
import Script from "next/script";
import PortfolioTextMotion from "@/components/PortfolioTextMotion";
import "./portfolio-typography.css";

const serif = Domine({ subsets: ["latin"], variable: "--portfolio-serif", display: "swap" });
const sans = Inter({ subsets: ["latin"], variable: "--portfolio-sans", display: "swap" });

export default function Home() {
  const html = readFileSync(join(process.cwd(), "public", "Himesh_Portfolio_Data_Analytics.html"), "utf8");
  const styles = html.split("<style>")[1].split("</style>")[0];
  const body = html.split("<body>")[1].split("<script>")[0];
  const script = html.split("<script>")[1].split("</script>")[0];

  return (
    <>
      <style>{styles}</style>
      <div
        id="portfolio"
        className={`${serif.variable} ${sans.variable}`}
        dangerouslySetInnerHTML={{ __html: body }}
      />
      <Script id="portfolio-interactions" strategy="afterInteractive">{script}</Script>
      <PortfolioTextMotion />
    </>
  );
}
