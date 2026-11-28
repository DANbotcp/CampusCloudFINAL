import * as serviciosService from '../services/servicios.service.js';

export const getServicios = async (req, res, next) => {
    try {
        const servicios = await serviciosService.listarServicios();
        res.json({ ok: true, total: servicios.length, data: servicios });
    } catch (error) {
        next(error);
    }
};