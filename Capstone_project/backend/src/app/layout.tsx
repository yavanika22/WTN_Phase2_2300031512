import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "EduLearn LMS | Learn without limits",
  description: "A modern learning management platform for students and instructors."
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}