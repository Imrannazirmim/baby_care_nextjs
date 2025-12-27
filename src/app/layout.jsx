import Footer from "@/components/Footer";
import Header from "@/components/Header";
import "./globals.css";
import { AuthProvider } from "./providers";

export const metadata = {
    title: "Care.xyz - Professional Care Services",
    description: "Find reliable and trusted care services for children, elderly, and family members in Bangladesh",
    keywords: "baby care, elderly care, caregiver, Bangladesh, care services",
};

export default function RootLayout({ children }) {
    return (
        <html lang="en">
            <body suppressHydrationWarning>
                <AuthProvider>
                    <Header />
                    <main className="min-h-screen">{children}</main>
                    <Footer />
                </AuthProvider>
            </body>
        </html>
    );
}
