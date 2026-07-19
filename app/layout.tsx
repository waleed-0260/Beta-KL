import type { Metadata } from "next";
import { Fraunces, Inter } from "next/font/google";
import "./globals.css";

import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { Toaster } from "@/components/ui/sonner";
import script from "next/script";
const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Beta KL — Modern Malaysian Fine Dining",
  description:
    "Beta KL is a 1 MICHELIN Star modern Malaysian restaurant in Kuala Lumpur. Order online or reserve a table.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${fraunces.variable} ${inter.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col bg-background text-foreground">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
        <Toaster />
        {/* <script
  id="moody-chat-init"
  // strategy="afterInteractive"
  dangerouslySetInnerHTML={{
    __html: `
      window.MoodyChat = { slug: "de-wan" };
      (function () {
        var s = document.createElement('script');
        s.src = "https://delivery-bot-frontend.vercel.app/embed.js";
        s.async = true;
        document.body.appendChild(s);
      })();
    `,
  }}
/> */}
<script async src="https://delivery-bot-frontend.vercel.app/embed.js" data-slug="spearing"></script>
      </body>
    </html>
  );
}
