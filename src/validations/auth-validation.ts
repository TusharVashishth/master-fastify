import z from "zod"

export const registerBodySchema = z.object({
    name: z.string().min(3).max(100),
    email: z.email(),
    password: z.string().min(6).max(100)
})

export const loginBodySchema = z.object({
    email: z.email(),
    password: z.string().min(6).max(100)
})


export type RegisterBodySchemaType = z.infer<typeof registerBodySchema>
export type LoginBodySchemaType = z.infer<typeof loginBodySchema>