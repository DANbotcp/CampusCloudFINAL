-- Configurado con el usuario y la clave de api/.env. No publicar este archivo.
USE master;
GO
IF SUSER_ID('campuscloud_api_sql') IS NULL
    CREATE LOGIN campuscloud_api_sql WITH PASSWORD='P@sswordApiSql123!', CHECK_POLICY=ON;
GO
USE CampusCloud;
GO
IF USER_ID('campuscloud_api_sql') IS NULL
    CREATE USER campuscloud_api_sql FOR LOGIN campuscloud_api_sql;
GRANT SELECT ON dbo.Estudiantes TO campuscloud_api_sql;
GRANT SELECT ON dbo.Servicios TO campuscloud_api_sql;
GRANT SELECT, INSERT ON dbo.Solicitudes TO campuscloud_api_sql;
GO
