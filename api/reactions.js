const TYPES = ['heart', 'music'];

module.exports = async function reactions(req, res) {
  res.setHeader('Cache-Control', 'no-store');
  if (!['GET', 'POST'].includes(req.method)) return res.status(405).json({ error: 'Método inválido' });
  const url = process.env.UPSTASH_REDIS_REST_URL || process.env.KV_REST_API_URL;
  const token = process.env.UPSTASH_REDIS_REST_TOKEN || process.env.KV_REST_API_TOKEN;
  if (!url || !token) return res.status(503).json({ error: 'Reações indisponíveis' });
  const key = 'cyndi:reactions:totals';
  async function pipeline(commands) {
    const response = await fetch(`${url.replace(/\/$/, '')}/pipeline`, {
      method: 'POST',
      headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json', 'User-Agent': 'codex' },
      body: JSON.stringify(commands),
      signal: AbortSignal.timeout(5000),
    });
    if (!response.ok) throw new Error('Falha na conexão');
    const data = await response.json();
    if (data.some(item => item.error)) throw new Error('Falha na consulta');
    return data;
  }
  try {
    if (req.method === 'POST') {
      const { id, type } = req.body || {};
      if (!TYPES.includes(type) || typeof id !== 'string' || !/^[a-f0-9-]{36}$/i.test(id)) {
        return res.status(400).json({ error: 'Reação inválida' });
      }
      const cooldown = await pipeline([['SET', `cyndi:reaction:interval:${id}`, '1', 'NX', 'EX', 8]]);
      if (!cooldown[0].result) return res.status(429).json({ error: 'Aguarde alguns segundos' });
      await pipeline([['HINCRBY', key, type, 1]]);
      return res.status(200).json({ ok: true });
    }
    const data = await pipeline([['HMGET', key, ...TYPES]]);
    return res.status(200).json({ counts: {
      heart: Number(data[0].result?.[0] || 0),
      music: Number(data[0].result?.[1] || 0),
    } });
  } catch {
    return res.status(503).json({ error: 'Reações indisponíveis' });
  }
};
