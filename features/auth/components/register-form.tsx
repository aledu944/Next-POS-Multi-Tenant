'use client';
import { useRegister } from '../hooks/use-register';
import { LockedIcon, Mail01Icon, ProfileIcon, ViewIcon, ViewOffIcon } from 'hugeicons-react';

import { Button } from '@/features/core/components/button';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/features/core/components/form';
import { InputGroup, InputGroupAddon, InputGroupButton, InputGroupInput } from '@/features/core/components/input-group';

export const RegisterForm = () => {

    const { form, onSubmit, isPasswordVisible, handleTogglePasswordVisibility } = useRegister();

    return (
        <Form {...form} >
            <form onSubmit={onSubmit} className='login__form'>
                <FormField
                    control={form.control}
                    name="name"
                    render={({ field }) => (
                        <FormItem>
                            <FormLabel>Nombre/s</FormLabel>
                            <FormControl>
                                <InputGroup>
                                    <InputGroupInput placeholder='Ingresa tu nombre' {...field} />
                                    <InputGroupAddon align="inline-start">
                                        <ProfileIcon />
                                    </InputGroupAddon>
                                </InputGroup>
                            </FormControl>
                            <FormMessage />
                        </FormItem>
                    )}
                />

                <FormField
                    control={form.control}
                    name="lastname"
                    render={({ field }) => (
                        <FormItem>
                            <FormLabel>Apellidos</FormLabel>
                            <FormControl>
                                <InputGroup>
                                    <InputGroupInput placeholder='Ingresa tus apellidos' {...field} />
                                    <InputGroupAddon align="inline-start">
                                        <ProfileIcon />
                                    </InputGroupAddon>
                                </InputGroup>
                            </FormControl>
                            <FormMessage />
                        </FormItem>
                    )}
                />


                <FormField
                    control={form.control}
                    name="email"
                    render={({ field }) => (
                        <FormItem>
                            <FormLabel>Correo electrónico</FormLabel>
                            <FormControl>
                                <InputGroup>
                                    <InputGroupInput placeholder="email@example.com" {...field} />
                                    <InputGroupAddon align="inline-start">
                                        <Mail01Icon />
                                    </InputGroupAddon>
                                </InputGroup>
                            </FormControl>
                            <FormMessage />
                        </FormItem>
                    )}
                />

                <FormField
                    control={form.control}
                    name="password"
                    render={({ field }) => (
                        <FormItem>
                            <FormLabel>Contraseña</FormLabel>
                            <FormControl>
                                <InputGroup>
                                    <InputGroupInput type={isPasswordVisible ? 'text' : 'password'} placeholder="******" {...field} />
                                    <InputGroupAddon align="inline-start">
                                        <LockedIcon />
                                    </InputGroupAddon>
                                    <InputGroupAddon align="inline-end">
                                        <InputGroupButton
                                            aria-label="Toggle password visibility"
                                            title="Toggle password visibility"
                                            size="icon-xs"
                                            onClick={handleTogglePasswordVisibility}
                                        >
                                            {isPasswordVisible ? (
                                                <ViewIcon onClick={handleTogglePasswordVisibility} />
                                            ) : (
                                                <ViewOffIcon onClick={handleTogglePasswordVisibility} />
                                            )}
                                        </InputGroupButton>
                                    </InputGroupAddon>
                                </InputGroup>
                            </FormControl>
                            <FormMessage />
                        </FormItem>
                    )}
                />

                <FormField
                    control={form.control}
                    name="confirmPassword"
                    render={({ field }) => (
                        <FormItem>
                            <FormLabel>Confirmar Contraseña</FormLabel>
                            <FormControl>
                                <InputGroup>
                                    <InputGroupInput type={isPasswordVisible ? 'text' : 'password'} placeholder="******" {...field} />
                                    <InputGroupAddon align="inline-start">
                                        <LockedIcon />
                                    </InputGroupAddon>
                                    <InputGroupAddon align="inline-end">
                                        <InputGroupButton
                                            aria-label="Toggle password visibility"
                                            title="Toggle password visibility"
                                            size="icon-xs"
                                            onClick={handleTogglePasswordVisibility}
                                        >
                                            {isPasswordVisible ? (
                                                <ViewIcon onClick={handleTogglePasswordVisibility} />
                                            ) : (
                                                <ViewOffIcon onClick={handleTogglePasswordVisibility} />
                                            )}
                                        </InputGroupButton>
                                    </InputGroupAddon>
                                </InputGroup>
                            </FormControl>
                            <FormMessage />
                        </FormItem>
                    )}
                />

                <Button type="submit" size={'lg'} className="w-full">
                    Registrarse
                </Button>
            </form>
        </Form>
    )
}
