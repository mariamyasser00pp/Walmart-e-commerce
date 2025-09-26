"use client"
import { Form, FormControl, FormDescription, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form'
import React from 'react'
import { useForm } from 'react-hook-form'
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { registerSchema , registerSchemaType} from './../../schema/schema.register';
import { zodResolver } from '@hookform/resolvers/zod';
import axios, { AxiosError } from "axios";
import { Toaster } from "@/components/ui/sonner"
import { toast } from "sonner"
import { useRouter } from 'next/navigation'

export default function Register() {
  const router = useRouter(); // ✅ const بدل let

  const form = useForm<registerSchemaType>({
    defaultValues : {
      name: "",
      email: "",
      password: "",
      rePassword: "",
      phone: "",
    },
    resolver: zodResolver(registerSchema)
  });

  async function handleRegister(values: registerSchemaType) {
    try {
      const res = await axios.post(`https://ecommerce.routemisr.com/api/v1/auth/signup`, values); // ✅ const بدل let
      if (res.data.message === "success") {
        toast.success("You registered successfully", { position: 'top-center', duration: 4000 });
        router.push("/login");
      }
    } catch (err) {
      const error = err as AxiosError<{ message: string }>; // ✅ نوع واضح بدل any
      toast.error(error.response?.data.message || "Something went wrong", { position: 'top-center', duration: 6000 });
    }
  }

  return (
    <div className='w-1/2 mx-auto my-5 shadow p-5'>
      <h1 className='text-4xl font-bold text-pink-700 text-center my-4'>Register Now</h1>
      <Form {...form}>
        <form onSubmit={form.handleSubmit(handleRegister)}>
          {['name','email','password','rePassword','phone'].map((fieldName) => (
            <FormField
              key={fieldName}
              control={form.control}
              name={fieldName as keyof registerSchemaType}
              render={({ field }) => (
                <FormItem>
                  <FormLabel>{fieldName.charAt(0).toUpperCase() + fieldName.slice(1)}:</FormLabel>
                  <FormControl>
                    <Input type={fieldName.includes("password") ? "password" : fieldName === "email" ? "email" : fieldName === "phone" ? "tel" : "text"} {...field} />
                  </FormControl>
                  <FormDescription />
                  <FormMessage />
                </FormItem>
              )}
            />
          ))}
          <Button className='mt-4'>Submit</Button>
          <Toaster />
        </form>
      </Form>
    </div>
  )
}
