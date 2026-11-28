const database = db.getSiblingDB("campuscloud_nosql");
const username = "campuscloud_api";
if (!database.getUser(username)) { database.createUser({user: username, pwd: "passwordPrompt()", roles:[{role:"read",db:database.getName()}]}); }
database.catalogo_servicios.updateOne({nombre:"Biblioteca"}, {$setOnInsert:{nombre:"Biblioteca",descripcion:"Prestamo de libros",categoria:"Servicios escolares",activo:true}}, {upsert:true});
print("Catalogo preparado");
