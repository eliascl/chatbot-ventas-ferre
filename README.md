# Chatbot Calificador Leads Ferreteria 🤖

Sistema de AI para ventas con scoring holístico. Demo completamente funcional con diseño futurista, scoring dinámico, chat estilo WhatsApp y reglas de negocio automatizadas.

> **🚀 ¿Listo para desplegar?** Ver [QUICK_START.md](./QUICK_START.md) para inicio rápido o [DEPLOYMENT.md](./DEPLOYMENT.md) para guía completa.

## 🚀 Características Principales

### ✨ Dashboard Futurista
- **Interfaz Moderna**: Diseño futurista con gradientes, glassmorphism y animaciones
- **Tarjetas de Estadísticas**: Visualización en tiempo real de métricas clave
- **Tabla Interactiva**: Leads con información detallada y acciones rápidas
- **Tema Oscuro**: Interfaz optimizada para productividad

### 🔮 Scoring Holístico - Sistema de Potencial
- **Scoring Inteligente**: Cuando hay poca conversación, el sistema muestra un **score potencial** más alto
- **Lógica de Potencial**: 
  - 0-2 mensajes: +25 puntos de potencial (90% incertidumbre)
  - 3-5 mensajes: +8 puntos de potencial (40% incertidumbre)
  - 6+ mensajes: Score definitivo (10% incertidumbre)
- **Visualización Clara**: Indicadores visuales que muestran el potencial vs score actual

### 💬 Chat Avanzado
- **Interfaz Estilo WhatsApp**: Diseño familiar y moderno
- **Toggle Humano/Chatbot**: Cambia entre modo automático y manual
- **Respuestas Inteligentes**: Bot que detecta intenciones y responde contextualmente
- **Actualización en Tiempo Real**: Score se actualiza automáticamente con cada mensaje

### ⚙️ Reglas de Negocio Automatizadas
- **Recordatorios Inteligentes**: Sistema que identifica leads que necesitan seguimiento
- **Configuración Flexible**: Ajusta los días sin respuesta antes de recordatorios
- **Mensajes Sugeridos**: Genera automáticamente mensajes de seguimiento
- **Priorización**: Ordena recordatorios por prioridad y score

### 📊 Sistema de Scoring Dinámico
- **Score Base**: 30 puntos iniciales
- **Palabras Positivas** (+10 puntos): presupuesto, urgente, comprar, necesito, etc.
- **Palabras Negativas** (-10 puntos): solo viendo, más adelante, no sé, etc.
- **Rango**: 5-95 puntos
- **Estados Visuales**: A (70+), B (40-69), C (5-39) con colores dinámicos

## 📋 Requisitos Previos

- Node.js 18+ 
- npm o yarn

## 🛠️ Instalación y Deployment

### Desarrollo Local

1. **Instalar dependencias:**
```bash
npm install
```

2. **Ejecutar en modo desarrollo:**
```bash
npm run dev
```

3. **Abrir en el navegador:**
```
http://localhost:3000
```

### Deployment para Producción

**Opción Rápida - Vercel (Recomendado):**
```bash
npm i -g vercel
vercel
```

**Otras opciones:**
- Netlify: Conecta tu repositorio en netlify.com
- Railway: Conecta tu repositorio en railway.app
- Servidor propio: `npm run build && npm start`

**📖 Ver [DEPLOYMENT.md](./DEPLOYMENT.md) para instrucciones detalladas**

## 📁 Estructura del Proyecto

```
├── app/
│   ├── api/              # API Routes de Next.js
│   │   ├── leads/        # Endpoints de leads
│   │   ├── chat/         # Endpoint de chat
│   │   └── score/        # Endpoint de scoring
│   ├── dashboard/        # Página del dashboard
│   ├── lead/[id]/        # Página de chat individual
│   ├── layout.js         # Layout principal
│   ├── page.js           # Página de inicio (redirige a dashboard)
│   └── globals.css       # Estilos globales
├── components/           # Componentes React
│   ├── ChatWindow.js     # Componente principal del chat
│   ├── ChatMessage.js    # Componente de mensaje individual
│   ├── LeadsTable.js     # Tabla de leads
│   └── ScoreBadge.js     # Badge de score con colores
├── lib/                  # Utilidades y lógica de negocio
│   ├── data.js           # Manejo de datos (JSON local)
│   ├── score.js          # Lógica de scoring
│   ├── chatBot.js        # Generador de respuestas del bot
│   ├── twilio.js         # Stub de integración Twilio
│   └── openai.js         # Stub de integración OpenAI/Gemini
├── data/                 # Datos persistentes
│   └── leads.json        # Archivo JSON con los leads
└── package.json          # Dependencias del proyecto
```

## 🎯 Funcionalidades Detalladas

### Scoring Holístico - ¿Por qué es importante?

El sistema de scoring holístico reconoce que **poca conversación no significa bajo interés**. Cuando un lead tiene pocos mensajes, hay más incertidumbre sobre su verdadero potencial. Por eso:

- **Leads nuevos** (0-2 mensajes) muestran un score potencial más alto
- Esto ayuda a identificar oportunidades que aún no han expresado completamente su interés
- Los agentes pueden priorizar leads con alto potencial pero poca conversación

### Toggle Humano/Chatbot

- **Modo Chatbot**: Respuestas automáticas del bot
- **Modo Humano**: El agente toma control de la conversación
- Cambio instantáneo con un solo clic
- Indicadores visuales claros del modo activo

### Reglas de Negocio

El sistema monitorea automáticamente:
- Días sin respuesta desde el último mensaje
- Leads que necesitan seguimiento
- Generación de mensajes sugeridos para seguimiento
- Recordatorios para agentes ordenados por prioridad

## 🔌 API Endpoints

### GET `/api/leads`
Obtiene todos los leads.

**Query params opcionales:**
- `id`: Obtiene un lead específico

**Respuesta:**
```json
[
  {
    "id": "1",
    "name": "Juan Pérez",
    "score": 45,
    "status": "B",
    "lastMessage": "Hola...",
    "messages": [...]
  }
]
```

### GET `/api/leads/[id]`
Obtiene un lead específico por ID.

### POST `/api/chat`
Envía un mensaje y recibe respuesta del bot.

**Body:**
```json
{
  "leadId": "1",
  "message": "Hola, necesito un presupuesto"
}
```

**Respuesta:**
```json
{
  "success": true,
  "lead": {...},
  "messages": [...]
}
```

### POST `/api/score`
Recalcula el score de un lead.

**Body:**
```json
{
  "leadId": "1"
}
```

## 🔧 Integraciones Futuras

### Twilio (WhatsApp)

El archivo `lib/twilio.js` contiene stubs listos para implementar:

1. Instalar: `npm install twilio`
2. Configurar variables de entorno:
   - `TWILIO_ACCOUNT_SID`
   - `TWILIO_AUTH_TOKEN`
   - `TWILIO_WHATSAPP_NUMBER`
3. Implementar las funciones en `lib/twilio.js`

### OpenAI / Gemini

El archivo `lib/openai.js` contiene stubs para IA:

**OpenAI:**
1. Instalar: `npm install openai`
2. Configurar: `OPENAI_API_KEY`
3. Usar `generateLLMResponse()`

**Gemini:**
1. Instalar: `npm install @google/generative-ai`
2. Configurar: `GEMINI_API_KEY`
3. Usar `generateGeminiResponse()`

## 🎨 Personalización

### Modificar palabras clave de scoring

Edita `lib/score.js`:
```javascript
const POSITIVE_KEYWORDS = ['tu', 'palabra', 'aquí'];
const NEGATIVE_KEYWORDS = ['otras', 'palabras'];
```

### Modificar respuestas del bot

Edita `lib/chatBot.js` y agrega más respuestas en los objetos `responses`.

### Cambiar colores y estilos

Modifica los componentes en `components/` usando clases de TailwindCSS.

## 📝 Scripts Disponibles

- `npm run dev` - Inicia el servidor de desarrollo
- `npm run build` - Construye la aplicación para producción
- `npm start` - Inicia el servidor de producción
- `npm run lint` - Ejecuta el linter
- `npm run verify` - Verifica que el proyecto esté listo para deployment

## 🐛 Solución de Problemas

### El score no se actualiza
- Verifica que el archivo `data/leads.json` tenga permisos de escritura
- Revisa la consola del navegador para errores

### Los mensajes no aparecen
- Verifica que la API esté funcionando en `http://localhost:3000/api/leads`
- Revisa la consola del servidor para errores

### Estilos no se aplican
- Asegúrate de que TailwindCSS esté configurado correctamente
- Ejecuta `npm run dev` nuevamente

## 📚 Documentación Adicional

- **[QUICK_START.md](./QUICK_START.md)** - Inicio rápido para deployment
- **[DEPLOYMENT.md](./DEPLOYMENT.md)** - Guía completa de deployment
- **[CLIENT_DEMO.md](./CLIENT_DEMO.md)** - Documentación para el cliente
- **[PRE_DEPLOYMENT_CHECKLIST.md](./PRE_DEPLOYMENT_CHECKLIST.md)** - Checklist antes de desplegar
- **[CHANGELOG.md](./CHANGELOG.md)** - Historial de cambios

## 📄 Licencia

Este es un proyecto de demostración. Úsalo libremente para tus proyectos.

## 🤝 Contribuciones

Este es un demo educativo. Siéntete libre de modificarlo según tus necesidades.

---

**Desarrollado con Next.js 14, React y TailwindCSS**

**Versión:** 2.0.0  
**Estado:** ✅ Listo para deployment
