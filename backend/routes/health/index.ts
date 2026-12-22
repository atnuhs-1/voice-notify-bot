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

  // データベース統計情報
  fastify.get('/stats', async (request, reply) => {
    try {
      if (!fastify.db) {
        reply.code(503);
        return { error: 'Database not available' };
      }

      // 通知設定の統計
      const notificationsCount = await fastify.db.execute(
        'SELECT COUNT(*) as count FROM notifications'
      );
      
      const notificationsByGuild = await fastify.db.execute(`
        SELECT guildId, COUNT(*) as count 
        FROM notifications 
        GROUP BY guildId
      `);

      // ボイスセッションの統計
      const activeSessionsCount = await fastify.db.execute(
        'SELECT COUNT(*) as count FROM voice_sessions WHERE isActive = true'
      );
      
      const totalSessionsCount = await fastify.db.execute(
        'SELECT COUNT(*) as count FROM voice_sessions'
      );

      // 今日のセッション数
      const todaySessionsCount = await fastify.db.execute(`
        SELECT COUNT(*) as count 
        FROM voice_sessions 
        WHERE date(startTime) = date('now')
      `);

      return {
        timestamp: new Date().toISOString(),
        notifications: {
          total: notificationsCount.rows[0]?.count || 0,
          byGuild: notificationsByGuild.rows.map(row => ({
            guildId: row.guildId,
            count: row.count,
          })),
        },
        voiceSessions: {
          active: activeSessionsCount.rows[0]?.count || 0,
          total: totalSessionsCount.rows[0]?.count || 0,
          today: todaySessionsCount.rows[0]?.count || 0,
        },
      };
    } catch (error) {
      fastify.log.error('Error fetching stats:', error);
      reply.code(500);
      return { 
        error: 'Failed to fetch stats',
        message: error instanceof Error ? error.message : 'Unknown error'
      };
    }
  });
};

export default healthRoutes;