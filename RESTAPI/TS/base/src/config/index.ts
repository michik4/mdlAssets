import DBConfig from './db'

const Config = {
    HOST: process.env.HOST || 'localhost',
    PORT: Number(process.env.PORT) || 3000,
    DB: DBConfig
} as const

export default Config;