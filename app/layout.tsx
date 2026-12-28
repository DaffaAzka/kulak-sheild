import type { Metadata } from "next";
import { Suspense } from "react";
import { JetBrains_Mono, Plus_Jakarta_Sans, Poppins } from "next/font/google";
import { MotionConfig } from "framer-motion";
import "./globals.css";
import { AppStateProvider } from "@/src/lib/store";
import { AppShell } from "@/src/components/shell/AppShell";
import { ToastProvider } from "@/src/components/ui/Toast";

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
});

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

const jetbrains = JetBrains_Mono({
  variable: "--font-jetbrains",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Kemas — Safe Supply Organizer",
  description: "Bahan baku organizer, safest sourcing, and logistics protection for Banyumas",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${jakarta.variable} ${poppins.variable} ${jetbrains.variable} h-full antialiased`}
    >
      <body className="min-h-full">
        <MotionConfig reducedMotion="user">
          <AppStateProvider>
            <ToastProvider>
              <Suspense fallback={null}>
                <AppShell>{children}</AppShell>
              </Suspense>
            </ToastProvider>
          </AppStateProvider>
        </MotionConfig>
      </body>
    </html>
  );
}
