import type { Metadata, Viewport } from "next";
import { Montserrat, Open_Sans } from "next/font/google";
import { AuthProvider } from "@/components/auth/AuthProvider";
import { ToastProvider } from "@/components/ui/Toast";
import "./globals.css";

const openSans = Open_Sans({
  variable: "--font-open-sans",
  subsets: ["latin"],
  display: "swap",
  style: ["normal", "italic"],
});

const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin"],
  display: "swap",
  style: ["normal", "italic"],
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://leafc.co";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "LEAF-C | Law Enforcement Against Financial Crimes",
    template: "%s | LEAF-C",
  },
  description:
    "LEAF-C, Law Enforcement Against Financial Crimes. Multidisciplinary investigative, compliance, and training services for public and private sector clients.",
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "32x32", type: "image/x-icon" },
      { url: "/favicon.svg", type: "image/svg+xml" },
    ],
    apple: [{ url: "/apple-icon.png", sizes: "180x180" }],
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "/",
    siteName: "LEAF-C",
    title: "LEAF-C | Law Enforcement Against Financial Crimes",
    description:
      "LEAF-C, Law Enforcement Against Financial Crimes. Multidisciplinary investigative, compliance, and training services for public and private sector clients.",
  },
  twitter: {
    card: "summary_large_image",
    title: "LEAF-C | Law Enforcement Against Financial Crimes",
    description:
      "LEAF-C, Law Enforcement Against Financial Crimes. Multidisciplinary investigative, compliance, and training services for public and private sector clients.",
  },
};

export const viewport: Viewport = {
  themeColor: "#0d2a4a",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${openSans.variable} ${montserrat.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col bg-background text-foreground">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[100] focus:rounded-lg focus:bg-brand-navy focus:px-4 focus:py-2 focus:font-sans focus:text-sm focus:font-semibold focus:text-white"
        >
          Skip to main content
        </a>
        <AuthProvider>
          <ToastProvider>{children}</ToastProvider>
        </AuthProvider>
      </body>
    </html>
  );
}
