import Link from "next/link";
import { LoginForm } from "@/features/auth/components/login-form";

export default function LoginPage() {
    return (
        <section className="min-h-screen flex items-center">
            <div className="container space-y-8">
                <div>
                    <h1>Bienvenido de vuelta. 😃</h1>
                    <p>
                        Comienza tu sesión para acceder a todas las funcionalidades de nuestra aplicación. 
                    </p>
                </div>

                <LoginForm/>
                
                <div>
                    ¿No tienes una cuenta? <Link  href="/register" className="text-primary hover:underline">Regístrate</Link>
                </div>
            </div>
        </section>
    );
}