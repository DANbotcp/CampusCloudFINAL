import {
    listarCatalogoActivo,
    buscarServicioPorId,
    registrarServicioCatalogo,
    modificarServicioCatalogo,
    borrarServicioCatalogo
} from "../services/catalogo.services.js";

// =========================================================
// MANEJO DE ERRORES
// =========================================================

const responderError = (res, error) => {

    console.error("ERROR EN CATALOGO:", error.message);

    return res.status(error.status || 500).json({

        ok: false,

        mensaje: error.status
            ? error.message
            : "Error interno del servidor"
    });
};

// =========================================================
// GET - OBTENER CATALOGO
// =========================================================

export const obtenerCatalogoController = async (
    req,
    res,
    next
) => {

    try {

        const catalogo = await listarCatalogoActivo();

        return res.status(200).json({

            mensaje: "catalogo de servicios CampusCloud",

            total: catalogo.length,

            datos: catalogo
        });

    } catch (error) {

        next(error);
    }
};

// =========================================================
// GET - OBTENER SERVICIO POR ID
// =========================================================

export const obtenerCatalogoPorIdController = async (
    req,
    res,
    next
) => {

    try {

        const id = req.params.id;

        const resultado = await buscarServicioPorId(id);

        if (resultado.estado === "id_invalido") {

            return res.status(400).json({

                mensaje: "El identificador proporcionado no es valido"
            });
        }

        if (resultado.estado === "no encontrado") {

            return res.status(404).json({

                mensaje: "El servicio solicitado no existe o no esta disponible"
            });
        }

        return res.status(200).json({

            mensaje: "Servicio encontrado",

            datos: resultado.documento
        });

    } catch (error) {

        next(error);
    }
};

// =========================================================
// POST - REGISTRAR SERVICIO
// =========================================================

export const registrarCatalogoController = async (
    req,
    res
) => {

    try {

        const nuevoServicio =
            await registrarServicioCatalogo(req.body);

        return res.status(201).json({

            ok: true,

            mensaje: "Servicio registrado correctamente en MongoDB",

            datos: nuevoServicio
        });

    } catch (error) {

        return responderError(res, error);
    }
};

// =========================================================
// PUT - ACTUALIZAR SERVICIO
// =========================================================

export const actualizarCatalogoController = async (
    req,
    res
) => {

    try {

        const id = req.params.id;

        const servicioActualizado =
            await modificarServicioCatalogo(
                id,
                req.body
            );

        return res.status(200).json({

            ok: true,

            mensaje: "Servicio actualizado correctamente en MongoDB",

            datos: servicioActualizado
        });

    } catch (error) {

        return responderError(res, error);
    }
};

// =========================================================
// DELETE - ELIMINAR SERVICIO
// =========================================================

export const eliminarCatalogoController = async (
    req,
    res
) => {

    try {

        const id = req.params.id;

        const resultado =
            await borrarServicioCatalogo(id);

        return res.status(200).json({

            ok: true,

            mensaje: "Servicio eliminado correctamente de MongoDB",

            datos: resultado
        });

    } catch (error) {

        return responderError(res, error);
    }
};