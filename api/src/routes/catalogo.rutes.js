import { Router } from "express";

import {
    obtenerCatalogoController,
    obtenerCatalogoPorIdController,
    registrarCatalogoController,
    actualizarCatalogoController,
    eliminarCatalogoController
} from "../controllers/catalogo.controller.js";

const router = Router();

// =========================================================
// GET - CONSULTAR TODOS LOS SERVICIOS
// =========================================================

router.get(
    "/catalogo",
    obtenerCatalogoController
);

// =========================================================
// GET - CONSULTAR SERVICIO POR ID
// =========================================================

router.get(
    "/catalogo/:id",
    obtenerCatalogoPorIdController
);

// =========================================================
// POST - REGISTRAR SERVICIO
// =========================================================

router.post(
    "/catalogo",
    registrarCatalogoController
);

// =========================================================
// PUT - ACTUALIZAR SERVICIO
// =========================================================

router.put(
    "/catalogo/:id",
    actualizarCatalogoController
);

// =========================================================
// DELETE - ELIMINAR SERVICIO
// =========================================================

router.delete(
    "/catalogo/:id",
    eliminarCatalogoController
);

export default router;