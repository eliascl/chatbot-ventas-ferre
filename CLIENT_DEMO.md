# 🎯 Demo para Cliente - Chatbot Calificador Leads Ferreteria

## 📋 Información del Demo

**Nombre del Sistema:** Chatbot Calificador Leads Ferreteria  
**Versión:** 2.0.0  
**Descripción:** Sistema de AI para ventas con scoring holístico

## ✨ Características Incluidas en el Demo

### 1. Dashboard Principal
- Visualización de todos los leads en una tabla interactiva
- Estadísticas en tiempo real (Total Leads, Score Promedio, Scoring Holístico, Leads que Necesitan Atención)
- Filtros avanzados por estado, asignación, score y búsqueda de texto
- Ordenamiento por cualquier columna (click en el encabezado)
- Exportación a Excel de los leads filtrados
- Diseño futurista con animaciones y efectos visuales

### 2. Sistema de Scoring Holístico
- **Score Dinámico**: Se calcula automáticamente basado en palabras clave en los mensajes
- **Scoring Holístico**: Cuando hay poca conversación, el sistema muestra un score potencial más alto (más incertidumbre = más potencial)
- **Indicadores Visuales**: Barras de progreso con colores (rojo/amarillo/verde) según el score
- **Estados Automáticos**: A (70+), B (40-69), C (5-39)

### 3. Chat Estilo WhatsApp
- Interfaz familiar tipo WhatsApp
- Mensajes del lead a la izquierda (burbuja gris/blanca)
- Nuestros mensajes a la derecha (burbuja verde)
- Bot automático que responde según la intención detectada
- Actualización del score en tiempo real con cada mensaje
- Historial completo de conversación

### 4. Transferencias Humano/Chatbot
- Toggle para cambiar entre modo automático (chatbot) y manual (humano)
- Indicadores visuales claros del modo activo
- Cambio instantáneo con un solo click

### 5. Reglas de Negocio
- Configuración de días sin respuesta antes de recordatorios
- Panel de recordatorios para agentes
- Mensajes sugeridos automáticos para seguimiento
- Priorización de leads que necesitan atención

### 6. Sistema de Reentrenamiento
- Selección de conversaciones exitosas para entrenar el bot
- Generación de ejemplos few-shot learning
- Exportación de datos de entrenamiento

### 7. Sales Trainer
- Análisis de conversaciones exitosas de agentes humanos
- Identificación de mejores prácticas
- Sugerencias para mejorar el desempeño

### 8. Diseño Responsive
- Optimizado para móvil y desktop
- Navegación adaptativa
- Chat fullscreen en móvil
- Tabla convertida a cards en móvil

## 🎮 Cómo Usar el Demo

### Ver Leads
1. Abre el dashboard principal
2. Usa los filtros para encontrar leads específicos
3. Ordena por cualquier columna haciendo click en el encabezado
4. Descarga los resultados en Excel si lo necesitas

### Chatear con un Lead
1. Click en "Ver Chat" en cualquier lead
2. Escribe un mensaje en el input inferior
3. El bot responderá automáticamente
4. Observa cómo cambia el score con cada mensaje

### Transferir Conversación
1. En la página de chat, usa el toggle "Chatbot/Humano"
2. Selecciona el modo deseado
3. El sistema guardará la asignación

### Configurar Reglas de Negocio
1. Ve a "Reglas de Negocio" en el menú lateral
2. Configura los días sin respuesta
3. Revisa los recordatorios generados automáticamente

## 🔮 Próximos Pasos Sugeridos

### Integraciones Recomendadas
1. **Twilio (WhatsApp Real)**
   - Conectar con WhatsApp Business API
   - Enviar y recibir mensajes reales
   - Archivo stub ya preparado en `lib/twilio.js`

2. **OpenAI / Gemini (IA Avanzada)**
   - Reemplazar bot simple con IA real
   - Respuestas más inteligentes y contextuales
   - Archivo stub ya preparado en `lib/openai.js`

3. **Base de Datos Real**
   - Migrar de JSON local a PostgreSQL/MongoDB
   - Mejor rendimiento y escalabilidad
   - Backup y sincronización automática

### Mejoras Adicionales
- Autenticación de usuarios
- Múltiples agentes con asignación automática
- Analytics y reportes avanzados
- Integración con CRM existente
- Notificaciones push
- Dashboard de métricas en tiempo real

## 📊 Datos del Demo

El demo incluye **12 leads de ejemplo** con diferentes estados y niveles de conversación para demostrar todas las funcionalidades.

## 🛠️ Soporte Técnico

### Requisitos del Sistema
- Navegador moderno (Chrome, Firefox, Safari, Edge)
- Conexión a internet (para el deployment)
- Node.js 18+ (solo si se ejecuta localmente)

### Preguntas Frecuentes

**P: ¿Los datos se guardan permanentemente?**  
R: En el demo, los datos se guardan en un archivo JSON local. En producción, se recomienda usar una base de datos real.

**P: ¿Puedo agregar más leads?**  
R: Sí, puedes agregar leads manualmente editando `data/leads.json` o implementando una interfaz de creación.

**P: ¿El bot aprende de las conversaciones?**  
R: El sistema incluye una sección de reentrenamiento que permite seleccionar conversaciones exitosas para mejorar el bot.

**P: ¿Funciona en móvil?**  
R: Sí, el diseño es completamente responsive y optimizado para móvil.

## 📞 Contacto

Para preguntas sobre el demo o implementación de mejoras, contacta al equipo de desarrollo.

---

**Versión del Demo:** 2.0.0  
**Fecha:** Enero 2026  
**Estado:** ✅ Listo para demostración
