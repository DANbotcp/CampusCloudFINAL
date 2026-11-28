import sql from 'mssql';
import { env } from './env.js';

const sqlConfig = {
    user: env.sql.user,
    password: env.sql.password,
    server: env.sql.host,
    port: env.sql.port,
    database: env.sql.database,
    options: {
        encrypt: false,
        trustServerCertificate: true
    },
    pool: {
        max: 10,
        min: 0,
        idleTimeoutMillis: 30000
    }
};

let pool = null;

export const conectarSQLServer = async () => {
    if (!pool) {
        pool = await sql.connect(sqlConfig);
        console.log('Conexion a SQL Server exitosa');
    }
    return pool;
};

export const obtenerPoolSQL = async () => {
    if (!pool) {
        return await conectarSQLServer();
    }
    return pool;
};

export const cerrarSQLServer = async () => {
    if (pool) {
        await pool.close();
        pool = null;
    }
};

export { sql };