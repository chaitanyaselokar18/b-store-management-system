export default () => ({
  app: {
    port: parseInt(process.env.PORT ?? '3000', 10),
    nodeEnv: process.env.NODE_ENV ?? 'development',
  },

  jwt: {
    secret: process.env.JWT_SECRET,
  },

  database: {
    url: process.env.DATABASE_URL,
  },
});
