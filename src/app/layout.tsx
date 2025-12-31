import type { Viewport } from "next";
import "./globals.css";

// ✅ Mobile-first viewport (prevents scaled/cut layout on phones)
export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#120526",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pt-BR">
      <body className="text-white antialiased overflow-x-hidden min-h-[100svh]">
        {children}
      </body>
    </html>
  );
}

