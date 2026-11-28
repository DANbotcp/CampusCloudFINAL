export const manejarErrores = (error, req, res, next) => {
    if (res.headersSent) return next(error);
    const status = Number.isInteger(error.status) && error.status >= 400 && error.status < 600 ? error.status : 500;
    if (status >= 500) console.error('Error interno de CampusCloud', error);
    return res.status(status).json({ ok: false, mensaje: status >= 500 ? 'Error interno de CampusCloud' : error.message });
};
