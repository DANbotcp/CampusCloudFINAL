import { Router } from 'express';
import { getEstudiantes, getEstudianteById } from '../controllers/estudiantes.controller.js';

const router = Router();

router.get('/estudiantes', getEstudiantes);
router.get('/estudiantes/:id', getEstudianteById);

export default router;