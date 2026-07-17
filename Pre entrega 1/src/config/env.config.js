import dotenv from 'dotenv';

// Cargar variables de entorno del archivo .env al inicio del proceso
// dotenv.config() inserta las variables en process.env para acceso global
dotenv.config();

// Validación de variables críticas - Patrón Fail-Fast
// Detener la aplicación si faltan variables obligatorias para evitar estados corruptos
if (!process.env.PORT) {
  console.error('ERROR: Variable de entorno PORT no definida en archivo .env');
  process.exit(1); 
}

if (!process.env.NODE_ENV) {
  console.error('ERROR: Variable de entorno NODE_ENV no definida en archivo .env');
  process.exit(1);
}

// Exportación centralizada de configuración
// Variables de process.env son tipo String - conversión explícita necesaria para números
const config = {
  port: parseInt(process.env.PORT, 10),     // Conversión a tipo entero base 10
  nodeEnv: process.env.NODE_ENV,            // development, production, test
  mongoUri: process.env.MONGO_URI || null   // Preparado para futura integración con bases de datos
};

export default config;
