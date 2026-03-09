import Fastify from 'fastify';

const app = Fastify();

app.get('/health', async () => {
  return { status: 'ok', uptime: process.uptime() };
});

app.listen({ port: 4000 }, () => {
  console.log('Server running on :4000');
});
