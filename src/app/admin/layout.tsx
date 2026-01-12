import type { Metadata } from "next";

export const metadata: Metadata = {
  title: {
    default: "Admin | OKB Ventures",
    template: "%s | Admin | OKB Ventures",
  },
  robots: {
    index: false,
    follow: false,
  },
};

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
