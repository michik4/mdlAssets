const DBConfig = {
    HOST: process.env.DB_HOST || 'localhost',
    PORT: Number(process.env.DB_PORT) || 5432,
    USERNAME: process.env.DB_USERNAME || 'user',
    PASSWORD: process.env.DB_PASSWORD || 'password',
    TypeORM: {
        SYNC: Boolean(process.env.ORM_SYNC),
        LOGGING: Boolean(process.env.ORM_LOGGING)
    }
} as const;

export default DBConfig;