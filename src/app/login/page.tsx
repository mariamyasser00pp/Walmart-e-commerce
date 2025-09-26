"use client";
import { Form, FormControl, FormDescription, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import React from 'react';
import { useForm } from 'react-hook-form';
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { zodResolver } from '@hookform/resolvers/zod';
import { Toaster, toast } from "sonner";
import { useRouter } from 'next/navigation';
import { signIn } from "next-auth/react";
import { LoginSchema, LoginSchemaType } from '@/schema/login.schema';

export default function Login() {
  const router = useRouter();
  const form = useForm<LoginSchemaType>({
    defaultValues: {
      email: "",
      password: "",
    },
    resolver: zodResolver(LoginSchema),
  });

  async function handleLogin(values: LoginSchemaType) {
    const response = await signIn("credentials", {
      email: values.email,
      password: values.password,
      redirect: false,
      callbackUrl: "/",
    });

    console.log(response);
    if (response?.ok) {
      toast.success("You logged in successfully! 😊", { duration: 2000 });
      router.push("/"); // Use router.push for navigation
    } else {
      toast.error(response?.error || "Login failed", { duration: 2000 });
    }
  }

  return (
    <>
      <div className="w-1/2 mx-auto my-5 shadow p-5">
        <h1 className="text-4xl font-bold text-pink-700 text-center my-4">Login</h1>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(handleLogin)}>
            <FormField
              control={form.control}
              name="email"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Email:</FormLabel>
                  <FormControl>
                    <Input type="email" {...field} />
                  </FormControl>
                  <FormDescription />
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="password"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Password:</FormLabel>
                  <FormControl>
                    <Input type="password" {...field} />
                  </FormControl>
                  <FormDescription />
                  <FormMessage />
                </FormItem>
              )}
            />
            <Button className="mt-4" type="submit">
              Submit
            </Button>
            <Toaster position="top-center" />
          </form>
        </Form>
      </div>
    </>
  );
}