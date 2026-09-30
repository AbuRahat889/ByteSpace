import { Navbar } from "@/components/sheard/Navbar";
import dynamic from "next/dynamic";

const Footer = dynamic(() => import("@/components/sheard/Footer"));

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <main className="">
      <Navbar />
      <div className="">{children}</div>
      <Footer />
    </main>
  );
}
