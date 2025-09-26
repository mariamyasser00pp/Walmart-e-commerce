import * as z from "zod"
 export const LoginSchema = z.object({
   
    email: z.email().nonempty("this is email cant be empty"),
    password:z.string().nonempty("this is password cant be empty").min(6, "min length is 6" ),
  
})
export type LoginSchemaType= z.infer<typeof LoginSchema >