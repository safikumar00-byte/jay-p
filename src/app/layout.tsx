import type { Metadata, Viewport } from "next";
import "./globals.css";
import { DogStateProvider } from "@/context/DogStateContext";
import { ActiveVisitorsProvider } from "@/context/ActiveVisitorsContext";
import {
  AskChatProvider,
  FloatingAskChat,
  GlobalInteractions,
} from "@/components/shared";
import { getSeoMetadata } from "@/lib/content";
import { Analytics } from "@vercel/analytics/next";

const seoSite = getSeoMetadata().site;

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#EDF2F8",
};

export const metadata: Metadata = {
  title: seoSite.title,
  description: seoSite.description,
  applicationName: seoSite.applicationName,
  authors: seoSite.authors,
  creator: seoSite.creator,
  publisher: seoSite.publisher,
  manifest: seoSite.manifest,
  icons: seoSite.icons,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col">
        <ActiveVisitorsProvider>
          <DogStateProvider>
            <AskChatProvider>
              {children}
              <GlobalInteractions />
              <FloatingAskChat />
            </AskChatProvider>
          </DogStateProvider>
        </ActiveVisitorsProvider>
        <Analytics />
      </body>
    </html>
  );
}
