import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";

const sfProDisplay = localFont({
  src: [
    {
      path: "../../public/fonts/sf-pro-display/SFProDisplay-Regular.woff2",
      weight: "400",
      style: "normal",
    },
    {
      path: "../../public/fonts/sf-pro-display/SFProDisplay-Medium.woff2",
      weight: "500",
      style: "normal",
    },
    {
      path: "../../public/fonts/sf-pro-display/SFProDisplay-Bold.woff2",
      weight: "700",
      style: "normal",
    },
    {
      path: "../../public/fonts/sf-pro-display/SFProDisplay-LightItalic.woff2",
      weight: "300",
      style: "italic",
    },
    {
      path: "../../public/fonts/sf-pro-display/SFProDisplay-SemiboldItalic.woff2",
      weight: "600",
      style: "italic",
    },
    {
      path: "../../public/fonts/sf-pro-display/SFProDisplay-HeavyItalic.woff2",
      weight: "900",
      style: "italic",
    },
    {
      path: "../../public/fonts/sf-pro-display/SFProDisplay-BlackItalic.woff2",
      weight: "900",
      style: "italic",
    },
    {
      path: "../../public/fonts/sf-pro-display/SFProDisplay-UltralightItalic.woff2",
      weight: "200",
      style: "italic",
    },
    {
      path: "../../public/fonts/sf-pro-display/SFProDisplay-ThinItalic.woff2",
      weight: "100",
      style: "italic",
    },
  ],
  variable: "--font-sf-pro-display",
  display: "swap",
});

const retroVintage = localFont({
  src: "../../public/fonts/retro-vintage/RetroVintage-LV3ZG.woff",
  variable: "--font-retro-vintage",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.sparkeefy.com"),
  title: "Keefie, by Withera Labs",
  description: "Keefie helps you write your next message, in your own words, inside the chat apps you already use.",
  openGraph: {
    title: "Keefie, by Withera Labs",
    description: "Keefie helps you write your next message, in your own words, inside the chat apps you already use.",
    url: "https://www.sparkeefy.com",
    siteName: "Keefie",
    images: [
      {
        url: "/logo-heart.png",
        width: 1080,
        height: 1080,
        alt: "Keefie",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary",
    title: "Keefie, by Withera Labs",
    description: "Keefie helps you write your next message, in your own words, inside the chat apps you already use.",
    images: ["/logo-heart.png"],
  },
  icons: {
    icon: [
      { url: '/favicon.ico' },
      { url: '/favicon-16x16.png', sizes: '16x16', type: 'image/png' },
      { url: '/favicon-32x32.png', sizes: '32x32', type: 'image/png' },
    ],
    apple: [
      { url: '/apple-touch-icon.png' },
    ],
  },
  manifest: '/site.webmanifest',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" data-theme="dark" className="snap-y snap-proximity scroll-smooth">
      <body className={`${sfProDisplay.variable} ${retroVintage.variable} antialiased overflow-x-hidden`}>
        {children}
      </body>
    </html>
  );
}
