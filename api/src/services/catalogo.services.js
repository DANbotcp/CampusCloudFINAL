import {
    obtenerCatalogo,
    obtenerCatalogoPorId,
    obtenerCatalogoPorCodigo,
    crearServicioCatalogo,
    actualizarServicioCatalogo,
    eliminarServicioCatalogo
} from "../repositories/catalogo.repository.js";

// =========================================================
// GENERAR ERRORES CONTROLADOS
// =========================================================

const fail = (status, mensaje) => {

    const error = new Error(mensaje);
    error.status = status;

    throw error;
};

// =========================================================
// VALIDAR OBJECTID
// =========================================================

const validarId = (id) => {

    return (
        typeof id === "string" &&
        /^[a-fA-F0-9]{24}$/.test(id)
    );
};

// =========================================================
// VALIDAR DATOS DEL CATALOGO
// =========================================================

const validarDatos = (datos) => {

    const {
        codigo,
        nombre,
        categoria,
        activo = true,
        modalidades = [],
        caracteristicas = {}
    } = datos ?? {};

    // Validar codigo

    if (
        typeof codigo !== "string" ||
        codigo.trim() === ""
    ) {
        fail(400, "El codigo del servicio es obligatorio");
    }

    // Validar nombre

    if (
        typeof nombre !== "string" ||
        nombre.trim() === ""
    ) {
        fail(400, "El nombre del servicio es obligatorio");
    }

    // Validar categoria

    if (
        typeof categoria !== "string" ||
        categoria.trim() === ""
    ) {
        fail(400, "La categoria del servicio es obligatoria");
    }

    // Validar estado

    if (typeof activo !== "boolean") {
        fail(400, "El campo activo debe ser true o false");
    }

    // Validar modalidades

    if (
        !Array.isArray(modalidades) ||
        modalidades.some(
            modalidad => typeof modalidad !== "string"
        )
    ) {
        fail(400, "Las modalidades deben ser un arreglo de textos");
    }

    // Validar caracteristicas

    if (
        typeof caracteristicas !== "object" ||
        caracteristicas === null ||
        Array.isArray(caracteristicas)
    ) {
        fail(400, "Las caracteristicas deben ser un objeto");
    }

    return {

        codigo: codigo.trim().toUpperCase(),

        nombre: nombre.trim(),

        categoria: categoria.trim(),

        activo,

        modalidades,

        caracteristicas
    };
};

// =========================================================
// GET - LISTAR SERVICIOS ACTIVOS
// =========================================================

export const listarCatalogoActivo = async () => {

    const documentos = await obtenerCatalogo();

    return documentos.filter(
        servicio => servicio.activo === true
    );
};

// =========================================================
// GET - BUSCAR SERVICIO POR ID
// =========================================================

export const buscarServicioPorId = async (id) => {

    if (!validarId(id)) {

        return {
            estado: "id_invalido",
            documento: null
        };
    }

    const documento = await obtenerCatalogoPorId(id);

    if (!documento || documento.activo !== true) {

        return {
            estado: "no encontrado",
            documento: null
        };
    }

    return {
        estado: "encontrado",
        documento: documento
    };
};

// =========================================================
// POST - REGISTRAR NUEVO SERVICIO
// =========================================================

export const registrarServicioCatalogo = async (datos) => {

    const nuevoServicio = validarDatos(datos);

    const existeServicio =
        await obtenerCatalogoPorCodigo(nuevoServicio.codigo);

    if (existeServicio) {

        fail(409, "Ya existe un servicio con ese codigo");
    }

    return await crearServicioCatalogo(nuevoServicio);
};

// =========================================================
// PUT - MODIFICAR SERVICIO
// =========================================================

export const modificarServicioCatalogo = async (id, datos) => {

    // Validar identificador

    if (!validarId(id)) {

        fail(400, "El identificador proporcionado no es valido");
    }

    // Comprobar que el servicio exista

    const servicioExistente = await obtenerCatalogoPorId(id);

    if (!servicioExistente) {

        fail(404, "El servicio solicitado no existe");
    }

    // Validar los nuevos datos

    const servicioActualizado = validarDatos(datos);

    // Evitar codigos duplicados

    const codigoExistente =
        await obtenerCatalogoPorCodigo(
            servicioActualizado.codigo
        );

    if (
        codigoExistente &&
        codigoExistente._id.toString() !==
        servicioExistente._id.toString()
    ) {

        fail(409, "El codigo pertenece a otro servicio");
    }

    // Actualizar documento

    const resultado = await actualizarServicioCatalogo(
        id,
        servicioActualizado
    );

    if (!resultado) {

        fail(404, "El servicio solicitado no existe");
    }

    return resultado;
};

// =========================================================
// DELETE - ELIMINAR SERVICIO
// =========================================================

export const borrarServicioCatalogo = async (id) => {

    // Validar identificador

    if (!validarId(id)) {

        fail(400, "El identificador proporcionado no es valido");
    }

    // Eliminar documento

    const eliminado = await eliminarServicioCatalogo(id);

    if (!eliminado) {

        fail(404, "El servicio solicitado no existe");
    }

    return {
        id: id,
        eliminado: true
    };
};