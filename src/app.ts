import { fastify } from "fastify"
import dbPlugin from "./plugins/db-plugin.js"
import fastifyCors from "@fastify/cors"
import fastifyHelmet from "@fastify/helmet"
import fastifyJwt from "@fastify/jwt"
import Env from "./utils/env.js"
import type { ZodTypeProvider } from "fastify-type-provider-zod"
import { serializerCompiler, validatorCompiler } from "fastify-type-provider-zod"

import authRoute from "./routes/auth-route.js"
import userRoute from "./routes/user-routes.js"
import jwtConfig from "./utils/jwt-config.js"
import authPlugin from "./plugins/auth-plugin.js"

const app = fastify({
    logger: true
}).withTypeProvider<ZodTypeProvider>()

app.setValidatorCompiler(validatorCompiler)
app.setSerializerCompiler(serializerCompiler)

app.register(dbPlugin)
app.register(fastifyCors)
app.register(fastifyHelmet)
app.register(fastifyJwt, jwtConfig)

app.register(authRoute, { prefix: "/api/auth" })
app.register(userRoute, { prefix: "/api" })
app.register(authPlugin)

app.get("/", async (request, reply) => {
    reply.send({ hello: "world", name: Env.APP_NAME })
})


// *** Error handler 
app.setErrorHandler((error, request, reply) => {
    if ('validation' in error && Array.isArray((error as any).validation)) {
        const validationIssues = (error as any).validation;
        const errors = validationIssues.map((issue: { instancePath: string, message: string }) => ({
            field: issue.instancePath.substring(1), // Remove leading '/'
            message: issue.message,
        }));
        reply.status(422).send({
            message: 'Please pass all mandatory fields.',
            errors,
        });
    }


})



export default app