import { obtenerPoolSQL, sql } from '../config/sqlserver.js';

export const obtenerTodosEstudiantes = async () => {
    const pool = await obtenerPoolSQL();
    const resultado = await pool.request().query(`
        SELECT IdEstudiante AS id_estudiante, Matricula AS matricula, Nombre AS nombre, Correo AS correo
        FROM dbo.Estudiantes
    `);
    return resultado.recordset;
};

export const obtenerEstudiantePorId = async (id) => {
    const pool = await obtenerPoolSQL();
    const resultado = await pool.request()
        .input('id_estudiante', sql.Int, id)
        .query(`
            SELECT IdEstudiante AS id_estudiante, Matricula AS matricula, Nombre AS nombre, Correo AS correo
            FROM dbo.Estudiantes
            WHERE IdEstudiante = @id_estudiante
        `);
    return resultado.recordset[0] || null;
};