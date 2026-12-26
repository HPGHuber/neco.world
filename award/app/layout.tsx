import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "NECO WORLD BANKNOTE DESIGN AWARD",
  description: "The international competition for the most beautiful banknote in the world. One Humanity. One Earth. One Future.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
