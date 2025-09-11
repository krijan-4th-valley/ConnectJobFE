import type { Metadata } from "next";
import I18nProvider from "./i18n-provider";
// import Analytics from "./analytics";
import AmplifyProvider from "../src/components/AmplifyProvider";
import StoreProvider from "../src/store/StoreProvider";
import "./globals.scss";

export const metadata: Metadata = {
  title: "Connect Job",
  description:
    "We are supporting job seekers from all over the world to get a job in Japan. Free consultation and multi-language support are provided.",
  keywords: ["job", "japan", "employment", "career"],
  authors: [{ name: "Connect Job" }],
  openGraph: {
    title: "Connect Job",
    description:
      "We are supporting job seekers from all over the world to get a job in Japan. Free consultation and multi-language support are provided.",
    url: process.env.NEXT_PUBLIC_URL,
    siteName: "Connect Job",
    images: [
      {
        url: `${process.env.NEXT_PUBLIC_URL_IN}/logo.png?t=12345`,
        width: 1200,
        height: 630,
      },
    ],
    locale: "ja_JP",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Connect Job",
    description:
      "We are supporting job seekers from all over the world to get a job in Japan. Free consultation and multi-language support are provided.",
    images: [`${process.env.NEXT_PUBLIC_URL_IN}/logo.png?t=12345`],
  },
  manifest: "/manifest.json",
  icons: {
    icon: `${process.env.NEXT_PUBLIC_RESOURCE_DOMAIN}/favicon.ico`,
  },
};

interface RootLayoutProps {
  children: React.ReactNode;
}

export default function RootLayout({ children }: RootLayoutProps) {
  return (
    <html lang="ja">
      <head>
        <meta
          httpEquiv="Content-Security-Policy"
          content="
                  default-src 'self';
                  img-src 'self' data: https:;
                  script-src 'self' 'unsafe-inline' 'unsafe-eval' https://www.googletagmanager.com https://snap.licdn.com https://api.herefish.com;
                  style-src 'self' 'unsafe-inline' https://fonts.googleapis.com;
                  font-src 'self' data: https://fonts.gstatic.com;
                  connect-src 'self' https://*.amazonaws.com https://*.amplifyapp.com https://api.herefish.com;
                  frame-src 'self' https://test-visa-chat.connectiu.com;
                  object-src 'none';
                  base-uri 'self';
                  form-action 'self';"
        />
      </head>
      <body>
        <AmplifyProvider>
          <StoreProvider>
            {/* <Analytics /> */}
            <I18nProvider>{children}</I18nProvider>
          </StoreProvider>
        </AmplifyProvider>
      </body>
    </html>
  );
}
