import { RegisterForm } from "@/features/auth/components/register-form";
import Link from "next/link";

export default function RegisterPage() {
    return (
        <section className="min-h-screen flex items-center">
            <div className="container space-y-8">
                <div>
                    <h1>Registra tus credenciales</h1>
                    <p>
                        Crea una cuenta para comenzar a utilizar todas las funcionalidades de nuestra aplicación.
                    </p>
                </div>

                <RegisterForm />

                <div>
                    ¿Ya tienes una cuenta? <Link href="/login" className="text-primary hover:underline">Iniciar Sesion</Link>
                </div>
            </div>
        </section>
    );
}