import type { Metadata } from "next";
import Navbar from "../components/Navbar";
import "./globals.css";
import Footer from "../components/Footer";
import ChatWidget from "../components/ChatWidget";


export const metadata: Metadata = {
  metadataBase: new URL("https://deesparkings.netlify.app"),
  title: { default: "DeeSparklings | Home and Office Cleaning", template: "%s | DeeSparklings" },
  description: "Home and office cleaning, done with care. Request a quote in minutes.",
  openGraph: { siteName: "DeeSparklings", type: "website", images: "/hero.jpg" },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`h-full antialiased`}>
      <body>
        <Navbar />
        {children}
        <Footer />
        <ChatWidget />
      </body>
    </html>
  );
}
