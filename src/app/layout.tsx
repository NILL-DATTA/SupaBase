"use client";

import Footer from "../../component/footer/Footer";
import Header from "../../component/header/Header";
import ThemeRegistry from "../../component/ThemeRegistry";
import "./globals.css";
import React from "react";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <ThemeRegistry>
          <Header />
          <main style={{ minHeight: "80vh" }}>{children}</main>
          <Footer />
        </ThemeRegistry>
      </body>
    </html>
  );
}
