import { obtenerPoolSQL } from '../config/sqlserver.js';

export const obtenerTodosServicios = async () => {
    const pool = await obtenerPoolSQL();
    const resultado = await pool.request().query(`
        SELECT IdServicio AS id_servicio, NombreServicio AS nombre, Descripcion AS descripcion, Activo AS activo
        FROM dbo.Servicios
        WHERE Activo = 1
    `);
    return resultado.recordset;
};