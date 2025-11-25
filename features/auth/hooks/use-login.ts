'use client';
import { useState } from "react";
import { useForm } from "react-hook-form";

import z from "zod";
import { zodResolver } from "@hookform/resolvers/zod";

import { loginSchema } from "../schemas";

export const useLogin = () => {

    const [isPasswordVisible, setIsPasswordVisible] = useState(false);

    const handleTogglePasswordVisibility = () => {
        setIsPasswordVisible((prev) => !prev);
    }

    const form = useForm<z.infer<typeof loginSchema>>({
        resolver: zodResolver(loginSchema),
        defaultValues: {
            email: "",
            password: "",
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