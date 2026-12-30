import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import "@fontsource-variable/outfit";
import "@fontsource-variable/mona-sans/wdth.css";
import { Logo, Shell } from "@/components/Shell";
import { site } from "@/lib/content";
import "./globals.css";

const ogImage = { url: `${site.url}/og.png`, width: 1200, height: 630, alt: `${site.name}, ${site.role}` };

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: `${site.name} | ${site.role}`, template: `%s | ${site.name}` },
  description: site.description,
  openGraph: { type: "website", siteName: site.name, title: `${site.name} | ${site.role}`, description: site.description, locale: "en_US", images: [ogImage] },
  twitter: { card: "summary_large_image", images: [ogImage] },
};
export const viewport: Viewport = { width: "device-width", initialScale: 1, viewportFit: "cover", themeColor: "#fdfefd" };

// Runs before first paint so the greeting plays once per browser session, without a flash.
const intro = `try{if(!sessionStorage.getItem("intro")&&!matchMedia("(prefers-reduced-motion: reduce)").matches){sessionStorage.setItem("intro","1");document.documentElement.dataset.intro=""}}catch(e){}`;

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <script dangerouslySetInnerHTML={{ __html: intro }} />
        <div className="intro" aria-hidden="true">
          <span>Halo</span><span>Hello</span><span>Hola</span><Logo />
        </div>
        <Shell>{children}</Shell>
      </body>
    </html>
  );
}
