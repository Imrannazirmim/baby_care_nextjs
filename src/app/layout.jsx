import Footer from "@/components/Footer";
import Header from "@/components/Header";
import { Inter } from "next/font/google";
import "./globals.css";
import { AuthProvider } from "./providers";

const inter = Inter({ subsets: ["latin"] });

export const metadata = {
    title: "Care.xyz - Professional Care Services",
    description: "Find reliable and trusted care services for children, elderly, and family members in Bangladesh",
    keywords: "baby care, elderly care, caregiver, Bangladesh, care services",
};

export default function RootLayout({ children }) {
    return (
        <html lang="en">
            <body className={inter.className} suppressHydrationWarning>
                <AuthProvider>
                    <Header />
                    <main className="min-h-screen">{children}</main>
                    <Footer />
                </AuthProvider>
            </body>
        </html>
    );
}
