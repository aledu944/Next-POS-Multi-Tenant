'use client';
import { useState } from "react";
import { useForm } from "react-hook-form";

import z from "zod";
import { zodResolver } from "@hookform/resolvers/zod";

import { loginSchema, registerSchema } from "../schemas";

export const useRegister = () => {

    const [isPasswordVisible, setIsPasswordVisible] = useState(false);

    const handleTogglePasswordVisibility = () => {
        setIsPasswordVisible((prev) => !prev);
    }

    const form = useForm<z.infer<typeof registerSchema>>({
        resolver: zodResolver(registerSchema),
        defaultValues: {
            name: "",
            lastname: "",
            email: "",
            password: "",
            confirmPassword: "",
        },
    })

    
    const onSubmit = form.handleSubmit((data) => {
        
        

    });

    return {
        form,
        isPasswordVisible,

        onSubmit,
        handleTogglePasswordVisibility,
    }

};