"use client";
import { Form, FormControl, FormDescription, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import React from 'react';
import { useForm } from 'react-hook-form';
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { zodResolver } from '@hookform/resolvers/zod';
import { Toaster } from "sonner"; // ✅ شلنا toast لأنه مش مستخدم
import { useParams } from 'next/navigation'; // ✅ شلنا useRouter لأنه مش مستخدم
import { CheckoutSchema, CheckoutSchemaType } from '@/schema/Chekout.schema';
import onlinePayment from '@/checkoutAction/onlineCheckout.action';

export default function Checkout() {
  const { id }: { id: string } = useParams(); // ✅ خليتها const

  const form = useForm<CheckoutSchemaType>({
    defaultValues: {
      details: "",
      phone: "",
      city: "",
    },
    resolver: zodResolver(CheckoutSchema),
  });

  async function handleCheckout(values: CheckoutSchemaType) {
    console.log(values);
    const res = await onlinePayment(id, "http://localhost:3000/", values); // ✅ خليتها const
    if (res.status === "success") {
      window.location.href = res.session.url;
    }
  }

  return (
    <>
      <div className="w-1/2 mx-auto my-5 shadow p-5">
        <h1 className="text-4xl font-bold text-pink-700 text-center my-4">Checkout Now</h1>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(handleCheckout)}>
            <FormField
              control={form.control}
              name="details"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Details:</FormLabel>
                  <FormControl>
                    <Input type="text" {...field} />
                  </FormControl>
                  <FormDescription />
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="phone"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Phone:</FormLabel>
                  <FormControl>
                    <Input type="tel" {...field} />
                  </FormControl>
                  <FormDescription />
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="city"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>City:</FormLabel>
                  <FormControl>
                    <Input type="text" {...field} />
                  </FormControl>
                  <FormDescription />
                  <FormMessage />
                </FormItem>
              )}
            />
            <Button className="mt-4" type="submit">
              Pay Now
            </Button>
            <Toaster position="top-center" />
          </form>
        </Form>
      </div>
    </>
  );
}
