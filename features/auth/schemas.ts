import z from "zod";


export const loginSchema = z.object({
    email: z.email("Por favor, ingresa un correo electrónico válido."),
    password: z.string().min(6, "La contraseña debe tener al menos 6 caracteres."),
});

export type LoginSchema = z.infer<typeof loginSchema>;

export const registerSchema = z.object({
    name: z.string().min(2, "El nombre debe tener al menos 2 caracteres."),
    lastname: z.string().min(2, "El apellido debe tener al menos 2 caracteres."),
    email: z.email("Por favor, ingresa un correo electrónico válido."),
    password: z.string().min(6, "La contraseña debe tener al menos 6 caracteres."),
    confirmPassword: z.string().min(6, "La confirmación de la contraseña debe tener al menos 6 caracteres."),
}).refine((data) => data.password === data.confirmPassword, {
    message: "Las contraseñas no coinciden.",
});

export type RegisterSchema = z.infer<typeof registerSchema>;

