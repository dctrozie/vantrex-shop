import "./globals.css";
import type { Metadata } from "next";
export const metadata: Metadata = {
  title: "VANTREX — Digital Shop",
  description: "VANTREX premium digital products"
};
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
