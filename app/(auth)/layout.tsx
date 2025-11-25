

interface Props {
    children: React.ReactNode;
}

export default function AuthLayout({ children }: Props) {
    return (
        <>
            <div className="flex">
                <div className="flex-5/12 min-h-screen bg-accent">
                    <div className="container flex items-center h-full">
                        <h2 className="text-center">
                            Gestiona tus ventas, inventario y clientes en un solo lugar.
                        </h2>
                    </div>
                </div>

                <main className="flex-7/12">
                    {children}
                </main>
            </div>
        </>
    );
}