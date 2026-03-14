import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "InkAgent — Your Tattoo Studio Runs 24/7, Even While You Ink",
  description:
    "AI booking agent for tattoo studios. Answers calls, WhatsApp & Instagram DMs. Clients book, reschedule or cancel anytime. You focus on tattooing.",
  openGraph: {
    title: "InkAgent — 24/7 AI Booking Agent for Tattoo Studios",
    description:
      "AI agent that manages appointments, answers WhatsApp & Instagram, reduces no-shows and grows your revenue. From $59/mo.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}
