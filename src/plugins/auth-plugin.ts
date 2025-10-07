import type { FastifyInstance, FastifyPluginOptions, FastifyRequest, FastifyReply, FastifyPluginAsync } from "fastify"
import fastifyPlugin from "fastify-plugin"

const publicRoutes = ["/api/auth/login", "/api/auth/register"]

const authPlugin: FastifyPluginAsync = async (fastify: FastifyInstance, opts: FastifyPluginOptions) => {

    fastify.addHook("onRequest", async (req: FastifyRequest, reply: FastifyReply) => {
        if (!publicRoutes.includes(req.url)) {
            // Check for JWT token in headers
            const token = req.headers["authorization"]?.split(" ")[1]
            if (!token) {
                return reply.status(401).send({ message: "Unauthorized" })
            }

            try {
                const user = fastify.jwt.verify(token)
                console.log("The Auth User is", user)

                req.user = user
            } catch (error) {
                return reply.status(401).send({ message: "Unauthorized" })
            }
        }
    })


}

export default fastifyPlugin(authPlugin)