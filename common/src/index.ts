import z from "zod";

export const signupInput = z.object({
    email: z.email(),
    username: z.string(),
    password: z.string().min(8)
})

export type SignupInputType = z.infer<typeof signupInput>

export const signinInput = z.object({
    email: z.email(),
    password: z.string().min(8),
})

export type SigninInputType = z.infer<typeof signinInput>

export const createBlogInput = z.object({
    title: z.string(),
    content: z.string(),
})
export type CreateBlogInputType = z.infer<typeof createBlogInput>

export const updateBlogInput = z.object({
    title: z.string(),
    content: z.string(),
    id: z.string()
})
export type UpdateBlogInputType = z.infer<typeof updateBlogInput>

