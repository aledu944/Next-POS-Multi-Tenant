import "@/features/core/styles/globals.css";


interface Props {
    children: React.ReactNode;
}

export default function RootLayout({ children }: Props) {
    return (
        <html lang="es" suppressHydrationWarning>
            <body>
                {children}
            </body>
        </html>
    );
}
