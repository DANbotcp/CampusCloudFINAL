USE CampusCloud;
GO
IF NOT EXISTS (SELECT 1 FROM dbo.Estudiantes WHERE matricula='DEMO001')
INSERT dbo.Estudiantes(matricula,nombre,correo) VALUES ('DEMO001',N'Ana Garcia','ana@example.test');
IF NOT EXISTS (SELECT 1 FROM dbo.Estudiantes WHERE matricula='DEMO002')
INSERT dbo.Estudiantes(matricula,nombre,correo) VALUES ('DEMO002',N'Luis Perez','luis@example.test');
IF NOT EXISTS (SELECT 1 FROM dbo.Servicios WHERE nombre=N'Biblioteca')
INSERT dbo.Servicios(nombre,descripcion) VALUES (N'Biblioteca',N'Prestamo de libros');
IF NOT EXISTS (SELECT 1 FROM dbo.Servicios WHERE nombre=N'Becas')
INSERT dbo.Servicios(nombre,descripcion) VALUES (N'Becas',N'Orientacion sobre apoyos');
GO
