USE CampusCloud;
GO
IF OBJECT_ID('dbo.Estudiantes','U') IS NULL
CREATE TABLE dbo.Estudiantes (
 id_estudiante INT IDENTITY PRIMARY KEY,
 matricula VARCHAR(30) NOT NULL UNIQUE,
 nombre NVARCHAR(150) NOT NULL,
 correo NVARCHAR(200) NOT NULL UNIQUE
);
IF OBJECT_ID('dbo.Servicios','U') IS NULL
CREATE TABLE dbo.Servicios (
 id_servicio INT IDENTITY PRIMARY KEY,
 nombre NVARCHAR(150) NOT NULL UNIQUE,
 descripcion NVARCHAR(500) NOT NULL,
 activo BIT NOT NULL DEFAULT 1
);
IF OBJECT_ID('dbo.Solicitudes','U') IS NULL
CREATE TABLE dbo.Solicitudes (
 id_solicitud INT IDENTITY PRIMARY KEY,
 id_estudiante INT NOT NULL REFERENCES dbo.Estudiantes(id_estudiante),
 id_servicio INT NOT NULL REFERENCES dbo.Servicios(id_servicio),
 fecha_solicitud DATETIME2 NOT NULL DEFAULT SYSUTCDATETIME(),
 estado VARCHAR(30) NOT NULL DEFAULT 'Pendiente'
);
GO
