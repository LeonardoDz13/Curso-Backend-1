import fs from 'fs/promises';
import path from 'path';
import { fileURLToPath } from 'url';

// Reconstrucción de __dirname para compatibilidad con ESM (ECMAScript Modules)
// En ESM no existen las variables globales __filename ni __dirname de CommonJS
// import.meta.url proporciona la ruta del archivo en formato URL
// fileURLToPath() convierte formato URL a ruta de archivo del sistema
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const filePath = path.join(__dirname, '../data/services.json');

export class ServiceManager {
  
  // Lectura de datos desde archivo JSON
  async _readData() {
    try {
      // fs.readFile opera de forma asíncrona sin bloquear Event Loop
      // Parámetro 'utf-8' obtiene string en lugar de Buffer binario
      const data = await fs.readFile(filePath, 'utf-8');
      return JSON.parse(data);
    } catch (error) {
      // Manejo específico del error ENOENT (archivo no encontrado)
      // Retorna array vacío en inicialización previa a creación de archivo
      if (error.code === 'ENOENT') {
        return [];
      }
      throw error;
    }
  }

  // Escritura de datos modificados en archivo JSON
  async _writeData(data) {
    // JSON.stringify(data, null, 2) convierte array a string con formato legible
    // null: sin filtrado de campos; 2: indentación de 2 espacios
    await fs.writeFile(filePath, JSON.stringify(data, null, 2), 'utf-8');
  }

  // Obtención de todos los servicios
  async getServices() {
    return await this._readData();
  }

  // Búsqueda de servicio por ID numérico
  async getServiceById(id) {
    const services = await this._readData();
    
    // find() recorre array y retorna primer elemento coincidente
    // parseInt(id, 10) convierte parámetro string a número
    const service = services.find(s => s.id === parseInt(id, 10));
    
    return service || null;
  }

  // Creación de nuevo servicio con ID autoincremental
  async addService(serviceData) {
    const { name, description, duration, price, category, available } = serviceData;

    // Validación de campos requeridos
    if (
      name === undefined ||
      description === undefined ||
      duration === undefined ||
      price === undefined ||
      category === undefined ||
      available === undefined
    ) {
      throw new Error('Datos incompletos: Todos los campos (name, description, duration, price, category, available) son obligatorios.');
    }

    const services = await this._readData();

    // Generación de ID único autoincremental
    // map() extrae IDs; spread operator pasa como argumentos a Math.max
    // Si array vacío, inicia en 1
    const nextId = services.length > 0 ? Math.max(...services.map(s => s.id)) + 1 : 1;

    // Conversión explícita de tipos para sanitizar entrada
    const newService = {
      id: nextId,
      name,
      description,
      duration: Number(duration),
      price: Number(price),
      category,
      available: Boolean(available)
    };

    services.push(newService);
    await this._writeData(services);

    return newService;
  }

  // Actualización de propiedades de servicio (ID protegido)
  async updateService(id, updatedData) {
    const services = await this._readData();
    
    // findIndex() retorna índice del elemento o -1 si no existe
    const serviceIndex = services.findIndex(s => s.id === parseInt(id, 10));

    if (serviceIndex === -1) {
      return null;
    }

    // Desestructuración de seguridad para evitar modificación de ID
    // Extrae id en variable _ (ignorada); captura resto en safeData
    const { id: _, ...safeData } = updatedData;

    // Fusión de objetos: original -> propiedades nuevas -> ID original preservado
    services[serviceIndex] = {
      ...services[serviceIndex],
      ...safeData,
      id: services[serviceIndex].id
    };

    await this._writeData(services);
    return services[serviceIndex];
  }

  // Eliminación de servicio por ID
  async deleteService(id) {
    const services = await this._readData();
    const serviceIndex = services.findIndex(s => s.id === parseInt(id, 10));

    if (serviceIndex === -1) {
      return null;
    }

    // splice() modifica array original eliminando elemento en posición
    // Desestructuración captura elemento eliminado directamente
    const [deletedService] = services.splice(serviceIndex, 1);
    
    await this._writeData(services);
    return deletedService;
  }
}
