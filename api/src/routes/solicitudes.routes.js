import { Router } from 'express';
import { getSolicitudes, postSolicitud } from '../controllers/solicitudes.controller.js';

const router = Router();

router.get('/solicitudes', getSolicitudes);
router.post('/solicitudes', postSolicitud);

export default router;