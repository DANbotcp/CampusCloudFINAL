import http from 'node:http';
import app from './app.js';
import { env } from './config/env.js';

import {
    conectarMongoDB,
    cerrarMongoDB
} from './config/mongodb.js';

import {
    conectarSQLServer,
    cerrarSQLServer
} from './config/sqlserver.js';

// =====================================================
// CONFIGURACION
// =====================================================

const PORT = Number(env.port || 3000);
const HOST = process.env.HOST || '127.0.0.1';

let server;
let cerrando = false;

// =====================================================
// CERRAR SERVIDOR
// =====================================================

const cerrarServidor = async (codigo = 0) => {

    if (cerrando) return;

    cerrando = true;

    console.log('\nCerrando CampusCloud API...');

    if (server?.listening) {

        await new Promise(resolve => {
            server.close(resolve);
        });

    }

    try {

        await cerrarMongoDB();

    } catch (error) {

        console.error(
            'Error al cerrar MongoDB:',
            error.message
        );

    }

    try {

        await cerrarSQLServer();

    } catch (error) {

        console.error(
            'Error al cerrar SQL Server:',
            error.message
        );

    }

    process.exit(codigo);
};

// =====================================================
// INICIAR SERVIDOR
// =====================================================

const iniciarServidor = async () => {

    try {

        console.log('Iniciando CampusCloud API...');

        console.log('Host configurado:', HOST);
        console.log('Puerto configurado:', PORT);

        // Conexion a MongoDB

        await conectarMongoDB();

        // Conexion a SQL Server

        await conectarSQLServer();

        // Crear servidor HTTP

        server = http.createServer(app);

        // Manejo de errores HTTP

        server.on('error', error => {

            console.error(
                'ERROR DEL SERVIDOR HTTP:',
                error
            );

            if (error.code === 'EADDRINUSE') {

                console.error(
                    `El puerto ${PORT} ya esta ocupado`
                );

            }

            void cerrarServidor(1);

        });

        // Detectar cierre inesperado

        server.on('close', () => {

            console.log(
                'El servidor HTTP se ha cerrado'
            );

            if (!cerrando) {
                void cerrarServidor(1);
            }

        });

        // Iniciar servidor

        server.listen(PORT, HOST, () => {

            const direccion = server.address();

            console.log('\n======================================');
            console.log('CAMPUSCLOUD API INICIADA CORRECTAMENTE');
            console.log('======================================');

            console.log('Direccion:', direccion.address);
            console.log('Puerto:', direccion.port);
            console.log('PID:', process.pid);
            console.log('Escuchando:', server.listening);
            console.log(`URL: http://localhost:${PORT}`);

            console.log('======================================\n');

        });

    } catch (error) {

        console.error(
            'No se pudo iniciar CampusCloud API:',
            error
        );

        await cerrarServidor(1);

    }

};

// =====================================================
// MANEJO DE EVENTOS
// =====================================================

process.on('SIGINT', () => {

    void cerrarServidor(0);

});

process.on('SIGTERM', () => {

    void cerrarServidor(0);

});

process.on('uncaughtException', error => {

    console.error(
        'ERROR NO CONTROLADO:',
        error
    );

    void cerrarServidor(1);

});

process.on('unhandledRejection', error => {

    console.error(
        'PROMESA RECHAZADA:',
        error
    );

    void cerrarServidor(1);

});

// =====================================================
// EJECUTAR API
// =====================================================

iniciarServidor();