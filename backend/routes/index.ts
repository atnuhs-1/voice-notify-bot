import type { FastifyPluginAsync } from 'fastify'

const root: FastifyPluginAsync = async (fastify) => {
  fastify.get('/', async () => ({ status: 'ok' }))

  fastify.get('/api/bot-info', async (_request, reply) => {
    if (!fastify.discord?.isReady()) {
      return reply.code(503).send({ status: 'offline' })
    }
    return { status: 'online' }
  })
}

export default root
