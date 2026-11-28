# Administracion de Seguridad en SQLSERVER

## Fundamentos

| Concepto | Nivel | Proposito | Ejemplo |
|---|---|---|---|
|**Login**| Instancia de SQL Sever | Autenticar una identidad ante el servidor |`admin_sql` |
|**User**| Base de Datos | Representa la identidad ante el servidor |`dbo` |
|**Rol de Servidor**| Instancia | Agrupa privilegios administrados a nivel de servidor |`sysadmiin` |
|**Base de Datos Actual**| Sesion | Determina el contexto de ejecucion de una consulta |`master` |

# 1. Diagnostico de la conexion Administrativa

**Comprobar el login actual**

```sql

SELECT SUSER_NAME () AS LoginActual;

-- Verificar los privilegios sysadmin

SELECT IS_SRVROLEMEMBER('sysadmin') AS [EsSysadmin]
GO
```
| Resultado | Interpretacion |
|---|---|
| 1 | Pertenece al rol consultado
| 0 | No pertenece a ese rol
| NULL | No se pyuede determinar el resultado

SELECT 
	SUSER_NAME () AS LoginActual,
	IS_SRVROLEMEMBER('sysadmin') AS [EsSysadmin]
GO

-- Consultar el estado sa

SELECT 
	name,
	type_desc,
	is_disabled
FROM sys.server_principals
WHERE name = 'sa';

-- name -> nombre del principal
-- type_desc -> tipo de principal, para este caso el principal es SQL_LOGIN
-- is_disabled -> 0 significa habilitado y el 1 desabilitado

--Verificar la base de datos actual

SELECT 
	DB_NAME() AS BaseActual;
GO

-- Consulta completa del contexto 

SELECT 
	SUSER_NAME() AS LoginActual,
	USER_NAME() AS UsuraioBaseActual,
	DB_NAME() AS BaseActual,
	IS_SRVROLEMEMBER('sysadmin') AS EsSysadmin;


CREATE LOGIN admin_sql
WITH PASSWORD = 'Admin@cloud#12',
CHECK_POLICY = ON;

`CREATE LOGIN admin:_sql`:Crea una identidad que puede autenticarse ante la instancia
`WHITH PASSWORD`:Define una contraseña de autenticacion
`CHECK_POLICY = ON`:Solicita aplicar la politica de contraseñas cprrespondiente cuando esta disponible