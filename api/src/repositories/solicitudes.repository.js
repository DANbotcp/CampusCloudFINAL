import { obtenerPoolSQL, sql } from '../config/sqlserver.js';

// =========================================================
// CONSULTAR TODAS LAS SOLICITUDES
// =========================================================

export const obtenerTodasSolicitudes = async () => {
    const pool = await obtenerPoolSQL();

    const resultado = await pool.request().query(`
        SELECT
            s.IdSolicitud AS id_solicitud,
            s.FechaSolicitud AS fecha_solicitud,
            s.Estado AS estado,
            e.IdEstudiante AS id_estudiante,
            e.Matricula AS matricula,
            e.Nombre AS nombre_estudiante,
            sv.IdServicio AS id_servicio,
            sv.NombreServicio AS nombre_servicio
        FROM dbo.Solicitudes s
        INNER JOIN dbo.Estudiantes e
            ON s.IdEstudiante = e.IdEstudiante
        INNER JOIN dbo.Servicios sv
            ON s.IdServicio = sv.IdServicio
        ORDER BY s.FechaSolicitud DESC
    `);

    return resultado.recordset;
};

// =========================================================
// VERIFICAR SI EXISTE EL ESTUDIANTE
// =========================================================

export const verificarEstudiante = async (id_estudiante) => {
    const pool = await obtenerPoolSQL();

    const resultado = await pool.request()
        .input('id_estudiante', sql.Int, id_estudiante)
        .query(`
            SELECT IdEstudiante
            FROM dbo.Estudiantes
            WHERE IdEstudiante = @id_estudiante
        `);

    return resultado.recordset.length > 0;
};

// =========================================================
// VERIFICAR SI EXISTE EL SERVICIO Y ESTA ACTIVO
// =========================================================

export const verificarServicio = async (id_servicio) => {
    const pool = await obtenerPoolSQL();

    const resultado = await pool.request()
        .input('id_servicio', sql.Int, id_servicio)
        .query(`
            SELECT IdServicio
            FROM dbo.Servicios
            WHERE IdServicio = @id_servicio
              AND Activo = 1
        `);

    return resultado.recordset.length > 0;
};

// =========================================================
// REGISTRAR UNA NUEVA SOLICITUD
// =========================================================

export const crearSolicitud = async ({
    id_estudiante,
    id_servicio,
    estado = 'Pendiente'
}) => {

    try {
        const pool = await obtenerPoolSQL();

        const resultado = await pool.request()
            .input('id_estudiante', sql.Int, id_estudiante)
            .input('id_servicio', sql.Int, id_servicio)
            .input('estado', sql.VarChar(30), estado)
            .query(`
                INSERT INTO dbo.Solicitudes (
                    IdEstudiante,
                    IdServicio,
                    FechaSolicitud,
                    Estado
                )
                OUTPUT
                    INSERTED.IdSolicitud AS id_solicitud,
                    INSERTED.IdEstudiante AS id_estudiante,
                    INSERTED.IdServicio AS id_servicio,
                    INSERTED.FechaSolicitud AS fecha_solicitud,
                    INSERTED.Estado AS estado
                VALUES (
                    @id_estudiante,
                    @id_servicio,
                    SYSDATETIME(),
                    @estado
                );
            `);

        console.log(
            'Solicitud registrada correctamente:',
            resultado.recordset[0]
        );

        return resultado.recordset[0];

    } catch (error) {

        console.error(
            'ERROR EN REPOSITORIO DE SOLICITUDES:',
            error.message
        );

        throw error;
    }
};