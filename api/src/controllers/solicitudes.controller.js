import * as solicitudesService
    from '../services/solicitudes.service.js';

// =========================================================
// GET /solicitudes
// =========================================================

export const getSolicitudes = async (req, res, next) => {

    try {

        const solicitudes =
            await solicitudesService.listarSolicitudes();

        return res.status(200).json({
            ok: true,
            total: solicitudes.length,
            data: solicitudes
        });

    } catch (error) {

        console.error(
            'ERROR GET /solicitudes:',
            error
        );

        next(error);
    }
};

// =========================================================
// POST /solicitudes
// =========================================================

export const postSolicitud = async (req, res, next) => {

    try {

        const nuevaSolicitud =
            await solicitudesService.registrarSolicitud(
                req.body
            );

        return res.status(201).json({
            ok: true,
            mensaje: 'Solicitud registrada correctamente',
            data: nuevaSolicitud
        });

    } catch (error) {

        console.error(
            'ERROR POST /solicitudes:',
            error
        );

        next(error);
    }
};