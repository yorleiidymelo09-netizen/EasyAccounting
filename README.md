# EasyAccounting

## Descripción del proyecto

EasyAccounting es un sistema web de gestión contable orientado a pequeñas y medianas empresas (pymes), desarrollado como proyecto formativo del programa Análisis y Desarrollo de Software (ADSO) del SENA.

Su objetivo es facilitar la organización, consulta y gestión de la información contable mediante una interfaz centralizada.

## Información académica

- Institución: Servicio Nacional de Aprendizaje (SENA).
- Programa: Análisis y Desarrollo de Software (ADSO).
- Ficha: 3186631.
- Instructor: Jorge Enrique Portella Cleves.
- Modalidad: Proyecto individual.

## Módulos del sistema

- Registro e inicio de sesión.
- Dashboard o panel principal.
- Gestión de clientes.
- Gestión de usuarios.
- Gestión de facturas.
- Movimientos contables.
- Reportes financieros.
- Configuración.

## Tecnologías utilizadas

- HTML5.
- CSS3.
- JavaScript.
- Node.js.
- Express.
- MySQL.
- Figma.
- MySQL Workbench.
- Visual Studio Code.
- Git y GitHub.
- Railway.

## Arquitectura del sistema

EasyAccounting utiliza una arquitectura cliente-servidor.

El frontend presenta las interfaces del sistema, mientras que el backend procesa las solicitudes de registro e inicio de sesión y establece la conexión con MySQL.

## Estructura del proyecto

- index.html: Inicio de sesión.
- registro.html: Registro de usuarios.
- dashboard.html: Panel principal.
- clientes.html: Gestión de clientes.
- usuarios.html: Gestión de usuarios.
- facturas.html: Gestión de facturas.
- movimientos.html: Movimientos contables.
- reportes.html: Reportes financieros.
- configuracion.html: Configuración.
- styles.css: Estilos visuales.
- script.js: Lógica del frontend.
- server.js: Servidor de la aplicación.
- db.js: Conexión con MySQL.
- pruebas_servidor.test.js: Pruebas automatizadas.
- package.json: Dependencias del proyecto.

## Instalación y ejecución local

1. Clonar el repositorio:

   git clone https://github.com/yorleiidymelo09-netizen/EasyAccounting.git

2. Ingresar a la carpeta EasyAccounting.

3. Instalar las dependencias:

   npm install

4. Configurar una base de datos MySQL compatible con el esquema requerido por el servidor.

5. Configurar las variables de entorno:

   - DB_HOST
   - DB_PORT
   - DB_USER
   - DB_PASSWORD
   - DB_NAME

6. Iniciar el servidor:

   node server.js

7. Abrir la dirección indicada por el servidor en la terminal.

Las credenciales de la base de datos deben mantenerse privadas y no publicarse en el repositorio.

## Pruebas del software

Durante el desarrollo se realizaron verificaciones funcionales relacionadas con:

- Registro de usuarios.
- Inicio de sesión.
- Navegación entre módulos.
- Visualización del perfil.
- Consulta de facturas.
- Cierre de sesión.
- Redirección al inicio de sesión.

El repositorio también incluye un archivo de pruebas automatizadas del servidor.

## Documentación del proyecto

Durante el proceso formativo se elaboraron los siguientes documentos:

- Requisitos funcionales.
- Diagramas de casos de uso.
- Modelo relacional.
- Diccionario de datos.
- Prototipos en Figma.
- Manual técnico.
- Manual de usuario.
- Evidencias de pruebas del software.

## Aplicación publicada

EasyAccounting se encuentra desplegado en Railway.

Acceso a la aplicación:

https://easyaccounting-production.up.railway.app

## Estado actual y mejoras futuras

El proyecto corresponde a una versión académica y demostrativa.

El registro y el inicio de sesión cuentan con integración a MySQL. Algunos módulos todavía utilizan datos demostrativos o mecanismos de almacenamiento del navegador.

Como mejoras futuras se contempla:

- Completar la integración de los módulos con MySQL.
- Fortalecer la autenticación y autorización desde el servidor.
- Mejorar la consistencia de los indicadores financieros.
- Ampliar las pruebas automatizadas.
- Actualizar la documentación técnica y de usuario.

## Finalidad

Proyecto desarrollado con fines académicos para demostrar las competencias adquiridas durante el programa de Análisis y Desarrollo de Software del SENA.

2026 - EasyAccounting.
