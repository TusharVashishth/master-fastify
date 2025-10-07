import type { FastifyInstance, FastifyPluginOptions, FastifyRequest, FastifyReply } from "fastify"

const userRoutes = async (fastify: FastifyInstance, opts: FastifyPluginOptions) => {

    fastify.get("/user", async (req: FastifyRequest, reply: FastifyReply) => {
        reply.send({ user: req.user })
    })
}

export default userRoutes