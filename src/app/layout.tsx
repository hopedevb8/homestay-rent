import { NextIntlClientProvider } from "next-intl";
import { QueryProvider } from "@/components/providers/query-provider";
import { plumSans, plumSerif } from "./fonts";
import "./globals.css";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html className={`${plumSans.variable} ${plumSerif.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col">
        <QueryProvider>
          <NextIntlClientProvider>{children}</NextIntlClientProvider>
        </QueryProvider>
      </body>
    </html>
  );
}
