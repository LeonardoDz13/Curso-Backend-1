// src/app.js

import config from './config/env.config.js';
import { ServiceManager } from './managers/ServiceManager.js';

console.log(`🚀 Servidor en modo: ${config.nodeEnv} en puerto: ${config.port}`);

const manager = new ServiceManager();

async function runTests() {
    console.log("\n--- Probando ServiceManager ---");
    console.log("Servicios iniciales:", await manager.getServices());

    // Prueba 1: Intentar agregar servicio incompleto (Atrapamos el error para que el script siga)
    console.log("\nIntentando agregar servicio incompleto:");
    try {
        await manager.addService({ name: "Turno Psiquiatra" });
    } catch (error) {
        console.error("❌ Error atrapado correctamente:", error.message);
    }

    // Prueba 2: Agregar servicio válido
    console.log("\nAgregando un servicio válido:");
    const nuevoServicio = await manager.addService({
        name: "Turno Nutricionista Lopez",
        description: "Evaluación de dieta",
        duration: 45,
        price: 2000,
        category: "Nutricion",
        available: true
    });
    console.log("✅ Servicio agregado:", nuevoServicio);

    // Prueba 3: Actualizar servicio (usamos el ID numérico que se generó)
    console.log("\nActualizando el precio del servicio nuevo:");
    const actualizado = await manager.updateService(nuevoServicio.id, { 
        price: 2500, 
        id: 999 // Este ID tramposo debería ser ignorado por tu lógica
    });
    console.log("🔄 Servicio actualizado:", actualizado);

    // Prueba 4: Eliminar el servicio
    console.log("\nEliminando el servicio recién creado:");
    await manager.deleteService(nuevoServicio.id);
    
    console.log("\nServicios finales:", await manager.getServices());
}

runTests();