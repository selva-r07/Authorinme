import type { Metadata } from "next";
import "./globals.css";
import { BookProvider } from "./context/BookContext";

export const metadata: Metadata = {
  title: "Author in Me",
  description: "Your professional writing companion",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">
        <BookProvider>
          {children}
        </BookProvider>
      </body>
    </html>
  );
}
