import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Sizar Trading Bot",
  description: "শিক্ষামূলক মার্কেট পর্যবেক্ষণ ড্যাশবোর্ড",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="bn"><body>{children}</body></html>;
}
