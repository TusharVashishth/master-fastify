import type { FastifyInstance, FastifyRequest, FastifyReply, FastifyPluginAsync } from "fastify"
import { loginBodySchema, registerBodySchema } from "../validations/auth-validation.js"
import type { LoginBodySchemaType, RegisterBodySchemaType } from "../validations/auth-validation.js"
import { comparePassword, hashPassword } from "../utils/helper.js"

const authRoutes: FastifyPluginAsync = async (fastify: FastifyInstance) => {

    fastify.post("/register", {
        schema: {
            body: registerBodySchema
        }
    }, async (req: FastifyRequest, reply: FastifyReply) => {

        try {
            const body = req.body as RegisterBodySchemaType

            // *** Check if user already exists
            const existingUser = await fastify.prisma.user.findUnique({
                where: { email: body.email }
            })
            if (existingUser) {
                reply.status(400).send({ message: "User already exists with this email" })
                return
            }
            const hashPass = await hashPassword(body.password)
            await fastify.prisma.user.create({
                data: {
                    name: body.name,
                    email: body.email,
                    password: hashPass
                }
            })
            reply.status(201).send({ message: "User registered successfully" })
        } catch (error) {
            console.error("The register error is: ", error);
            reply.status(500).send({ message: "Internal Server Error" })
        }
    })


    // ******* Login User *******
    fastify.post("/login", {
        schema: {
            body: loginBodySchema
        }
    }, async (req: FastifyRequest, reply: FastifyReply) => {
        const body = req.body as LoginBodySchemaType

        const user = await fastify.prisma.user.findUnique({
            where: { email: body.email }
        })

        if (!user) {
            return reply.status(400).send({ message: "Invalid email or password" })
        }

        const isValidPassword = await comparePassword(body.password, user.password)
        if (!isValidPassword) {
            return reply.status(400).send({ message: "Invalid email or password" })
        }

        const payload = {
            name: user.name,
            email: user.email
        }
        const token = fastify.jwt.sign(payload)
        reply.send({
            message: "Loggedin Successfully!", user: {
                ...payload,
                token
            }
        })
    })

}

export default authRoutes