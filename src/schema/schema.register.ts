import * as z from "zod"
 export const registerSchema = z.object({
    name: z.string().nonempty("this is name cant be empty").min(2, "min length is 2").max(10 , "max length can be 10"),
    email: z.email().nonempty("this is email cant be empty"),
    password:z.string().nonempty("this is password cant be empty").min(6, "min length is 6" ),
    rePassword:z.string().nonempty("this is password cant be empty"),
    phone:z.string().regex(/^01[0215][0-9]{8}$/)
}).refine((object)=>object.password===object.rePassword,{
    path:["rePassword"],
    error:"Password $ rePassword not match !!",
}
);
export type registerSchemaType= z.infer<typeof registerSchema>