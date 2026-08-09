import "@fontsource/sora/600.css";
import "@fontsource/sora/700.css";
import "@fontsource/sora/800.css";
import "@fontsource/inter/400.css";
import "@fontsource/inter/500.css";
import "@fontsource/inter/600.css";
import "./globals.css";
import { site, SITE_URL } from "@/config/site";
import JsonLd from "@/components/JsonLd";

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${site.name} | Mobile Auto Detailing in Phoenix & Glendale, AZ`,
    template: `%s | ${site.name}`,
  },
  description: site.description,
  keywords: [
    "mobile auto detailing",
    "car detailing Phoenix",
    "car detailing Glendale AZ",
    "ceramic coating Phoenix",
    "interior detailing",
    "mobile car wash Phoenix",
  ],
  alternates: { canonical: SITE_URL },
  openGraph: {
    type: "website",
    url: SITE_URL,
    siteName: site.name,
    title: `${site.name} | Mobile Auto Detailing in Phoenix & Glendale, AZ`,
    description: site.description,
    images: [{ url: "/og.png", width: 1200, height: 630, alt: `${site.name} logo and a detailed McLaren` }],
  },
  twitter: {
    card: "summary_large_image",
    title: `${site.name} | Mobile Auto Detailing`,
    description: site.description,
    images: ["/og.png"],
  },
  icons: {
    icon: [{ url: "/favicon.ico", sizes: "32x32" }, { url: "/icon.png", sizes: "512x512" }],
    apple: "/apple-icon.png",
  },
  robots: { index: true, follow: true },
};

export const viewport = {
  themeColor: "#0B0D12",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <JsonLd />
        {children}
      </body>
    </html>
  );
}
