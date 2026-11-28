import * as solicitudesRepo
    from '../repositories/solicitudes.repository.js';

// =========================================================
// GENERAR ERRORES CONTROLADOS
// =========================================================

const fail = (status, mensaje) => {
    const error = new Error(mensaje);
    error.status = status;
    throw error;
};

// =========================================================
// LISTAR SOLICITUDES
// =========================================================

export const listarSolicitudes = async () => {
    return await solicitudesRepo.obtenerTodasSolicitudes();
};

// =========================================================
// REGISTRAR SOLICITUD
// =========================================================

export const registrarSolicitud = async (datos) => {

    try {

        const {
            id_estudiante,
            id_servicio,
            estado = 'Pendiente'
        } = datos ?? {};

        // Validar identificadores

        if (
            !Number.isInteger(id_estudiante) ||
            id_estudiante <= 0 ||
            id_estudiante > 2147483647
        ) {
            fail(400, 'El ID del estudiante no es valido');
        }

        if (
            !Number.isInteger(id_servicio) ||
            id_servicio <= 0 ||
            id_servicio > 2147483647
        ) {
            fail(400, 'El ID del servicio no es valido');
        }

        // Validar estado

        const estadosValidos = [
            'Pendiente',
            'En proceso',
            'Aprobada',
            'Rechazada'
        ];

        if (
            typeof estado !== 'string' ||
            !estadosValidos.includes(estado)
        ) {
            fail(400, 'Estado de solicitud no valido');
        }

        // Verificar estudiante

        const existeEstudiante =
            await solicitudesRepo.verificarEstudiante(
                id_estudiante
            );

        if (!existeEstudiante) {
            fail(404, 'El estudiante no existe');
        }

        // Verificar servicio

        const existeServicio =
            await solicitudesRepo.verificarServicio(
                id_servicio
            );

        if (!existeServicio) {
            fail(
                404,
                'El servicio no existe o esta inactivo'
            );
        }

        // Registrar la solicitud

        return await solicitudesRepo.crearSolicitud({
            id_estudiante,
            id_servicio,
            estado
        });

    } catch (error) {

        console.error(
            'ERROR EN SERVICIO DE SOLICITUDES:',
            error.message
        );

        throw error;
    }
};