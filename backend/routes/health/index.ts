import type { FastifyPluginAsync } from 'fastify';

const healthRoutes: FastifyPluginAsync = async (fastify): Promise<void> => {
  // シンプルなヘルスチェック
  fastify.get('/', async (request, reply) => {
    return { status: 'ok', timestamp: new Date().toISOString() };
  });

  // Kubernetesスタイルのヘルスチェック
  fastify.get('/healthz', async (request, reply) => {
    return { status: 'ok' };
  });

  // 公開レスポンスには依存サービスの詳細を含めない
  fastify.get('/readiness', async (_request, reply) => {
    try {
      if (fastify.discord?.isReady() && fastify.db) {
        await fastify.db.execute(`
          SELECT name FROM sqlite_master
          WHERE type='table' AND name IN ('notifications', 'voice_sessions')
        `);
        return { status: 'ok' };
      }
    } catch (err) {
      fastify.log.error({ err }, 'Readiness check failed');
    }

    return reply.code(503).send({ status: 'degraded' });
  });
};

export default healthRoutes;
