import * as serviciosRepo from '../repositories/servicios.repository.js';

export const listarServicios = async () => {
    return await serviciosRepo.obtenerTodosServicios();
};