import { ObjectId } from "mongodb";
import { obtenerMongoDB } from "../config/mongodb.js";

// =========================================================
// GET - OBTENER TODOS LOS DOCUMENTOS
// =========================================================

export const obtenerCatalogo = async () => {

    const db = obtenerMongoDB();
    const coleccion = db.collection("catalogo_servicios");

    return await coleccion.find({}).toArray();
};

// =========================================================
// GET - OBTENER DOCUMENTO POR ID
// =========================================================

export const obtenerCatalogoPorId = async (id) => {

    const db = obtenerMongoDB();
    const coleccion = db.collection("catalogo_servicios");

    return await coleccion.findOne({
        _id: new ObjectId(id)
    });
};

// =========================================================
// BUSCAR SERVICIO POR CODIGO
// =========================================================

export const obtenerCatalogoPorCodigo = async (codigo) => {

    const db = obtenerMongoDB();
    const coleccion = db.collection("catalogo_servicios");

    return await coleccion.findOne({
        codigo: codigo
    });
};

// =========================================================
// POST - INSERTAR DOCUMENTO
// =========================================================

export const crearServicioCatalogo = async (datos) => {

    const db = obtenerMongoDB();
    const coleccion = db.collection("catalogo_servicios");

    const resultado = await coleccion.insertOne(datos);

    return {
        ...datos,
        _id: resultado.insertedId
    };
};

// =========================================================
// PUT - ACTUALIZAR DOCUMENTO
// =========================================================

export const actualizarServicioCatalogo = async (id, datos) => {

    const db = obtenerMongoDB();
    const coleccion = db.collection("catalogo_servicios");

    const resultado = await coleccion.updateOne(
        {
            _id: new ObjectId(id)
        },
        {
            $set: datos
        }
    );

    if (resultado.matchedCount === 0) {
        return null;
    }

    return await coleccion.findOne({
        _id: new ObjectId(id)
    });
};

// =========================================================
// DELETE - ELIMINAR DOCUMENTO
// =========================================================

export const eliminarServicioCatalogo = async (id) => {

    const db = obtenerMongoDB();
    const coleccion = db.collection("catalogo_servicios");

    const resultado = await coleccion.deleteOne({
        _id: new ObjectId(id)
    });

    return resultado.deletedCount === 1;
};