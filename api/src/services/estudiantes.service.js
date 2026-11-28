import * as estudiantesRepo from '../repositories/estudiantes.repository.js';

export const listarEstudiantes = async () => {
    return await estudiantesRepo.obtenerTodosEstudiantes();
};

export const buscarEstudiantePorId = async (id) => {
    const idNumero = Number(id);
    if (!Number.isInteger(idNumero) || idNumero <= 0 || idNumero > 2147483647) {
        const error = new Error('El id del estudiante debe ser un entero positivo');
        error.status = 400;
        throw error;
    }

    const estudiante = await estudiantesRepo.obtenerEstudiantePorId(idNumero);
    if (!estudiante) {
        const error = new Error(`No existe un estudiante con id ${idNumero}`);
        error.status = 404;
        throw error;
    }

    return estudiante;
};