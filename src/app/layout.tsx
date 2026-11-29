import type { Metadata } from "next";
import { MotionProvider } from "@/components/MotionProvider";
import "./globals.css";

export const metadata: Metadata = {
  title: "HoloGaze — Experience a New Dimension of Reality",
  description:
    "Step into the future with our virtual reality headsets. High-resolution OLED/LCD screens, inside-out & eye tracking, and +100 immersive VR games.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning className="scroll-smooth antialiased">
      <head>
        <link
          rel="stylesheet"
          href="https://api.fontshare.com/v2/css?f[]=satoshi@400,500,700&display=swap"
        />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Sarpanch:wght@700&display=swap"
        />
      </head>
      <body className="min-h-screen bg-[#0E0617] text-white font-sans selection:bg-[#3DDEED] selection:text-[#182627] overflow-x-hidden">
        <MotionProvider>{children}</MotionProvider>
      </body>
    </html>
  );
}
