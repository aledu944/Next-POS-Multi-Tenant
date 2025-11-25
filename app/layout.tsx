import "@/features/core/styles/globals.css";
import { Outfit } from "next/font/google";


const outfit = Outfit({
    subsets: ["latin"],
    weight: ["100", "200", "300", "400", "500", "600", "700", "800", "900"],
    variable: "--font-outfit",
});


interface Props {
    children: React.ReactNode;
}

export default function RootLayout({ children }: Props) {
    return (
        <html className="dark" lang="es" suppressHydrationWarning>
            <body className={outfit.className}>
                {children}
            </body>
        </html>
    );
}
