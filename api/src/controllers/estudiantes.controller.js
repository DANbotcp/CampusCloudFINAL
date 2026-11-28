import * as estudiantesService from '../services/estudiantes.service.js';

export const getEstudiantes = async (req, res, next) => {
    try {
        const estudiantes = await estudiantesService.listarEstudiantes();
        res.json({ ok: true, total: estudiantes.length, data: estudiantes });
    } catch (error) {
        next(error);
    }
};

export const getEstudianteById = async (req, res, next) => {
    try {
        const estudiante = await estudiantesService.buscarEstudiantePorId(req.params.id);
        res.json({ ok: true, data: estudiante });
    } catch (error) {
        next(error);
    }
};