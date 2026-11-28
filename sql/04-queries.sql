USE CampusCloud;
GO
SELECT * FROM dbo.Estudiantes;
SELECT * FROM dbo.Servicios;
SELECT s.*, e.nombre AS estudiante, v.nombre AS servicio
FROM dbo.Solicitudes s JOIN dbo.Estudiantes e ON e.id_estudiante=s.id_estudiante
JOIN dbo.Servicios v ON v.id_servicio=s.id_servicio;
GO
