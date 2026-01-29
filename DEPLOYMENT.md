# 🚀 Guía de Deployment - Chatbot Calificador Leads Ferreteria

Esta guía te ayudará a desplegar el proyecto para tu cliente como demo.

## 📋 Pre-requisitos

- Node.js 18 o superior
- npm o yarn instalado
- Acceso a un servidor o plataforma de hosting (Vercel, Netlify, Railway, etc.)

## 🛠️ Preparación Local

### 1. Instalar Dependencias

```bash
npm install
```

### 2. Verificar que el Proyecto Funciona

```bash
# Modo desarrollo
npm run dev

# Verificar que compile sin errores
npm run build
```

### 3. Probar Localmente

Abre `http://localhost:3000` y verifica:
- ✅ El dashboard carga correctamente
- ✅ Los leads se muestran
- ✅ El chat funciona
- ✅ Los filtros y ordenamiento funcionan
- ✅ La descarga de Excel funciona

## 🌐 Opciones de Deployment

### Opción 1: Vercel (Recomendado - Más Fácil)

1. **Instalar Vercel CLI:**
```bash
npm i -g vercel
```

2. **Desplegar:**
```bash
vercel
```

3. **Seguir las instrucciones:**
   - Conectar con GitHub (opcional)
   - Confirmar configuración
   - Esperar a que termine el deployment

4. **Tu app estará disponible en:** `https://tu-proyecto.vercel.app`

**Nota:** Vercel detecta automáticamente Next.js y configura todo.

### Opción 2: Netlify

1. **Instalar Netlify CLI:**
```bash
npm i -g netlify-cli
```

2. **Crear archivo `netlify.toml`:**
```toml
[build]
  command = "npm run build"
  publish = ".next"

[[plugins]]
  package = "@netlify/plugin-nextjs"
```

3. **Desplegar:**
```bash
netlify deploy --prod
```

### Opción 3: Railway

1. Conectar tu repositorio en Railway
2. Railway detectará automáticamente Next.js
3. El deployment se hará automáticamente

### Opción 4: Servidor Propio (VPS)

1. **En el servidor, clonar el proyecto:**
```bash
git clone <tu-repositorio>
cd chatbot-whatsapp-kuper
```

2. **Instalar dependencias:**
```bash
npm install
```

3. **Construir para producción:**
```bash
npm run build
```

4. **Iniciar el servidor:**
```bash
npm start
```

5. **Usar PM2 para mantener el proceso activo:**
```bash
npm install -g pm2
pm2 start npm --name "chatbot-leads" -- start
pm2 save
pm2 startup
```

## ⚙️ Configuración de Producción

### Variables de Entorno (Opcional)

Si en el futuro quieres agregar integraciones, crea un archivo `.env.local`:

```env
# Para Twilio (futuro)
TWILIO_ACCOUNT_SID=tu_account_sid
TWILIO_AUTH_TOKEN=tu_auth_token
TWILIO_WHATSAPP_NUMBER=whatsapp:+1234567890

# Para OpenAI (futuro)
OPENAI_API_KEY=tu_api_key

# Para Gemini (futuro)
GEMINI_API_KEY=tu_api_key
```

**Nota:** Por ahora, el proyecto funciona sin variables de entorno.

## 📁 Archivos Importantes

- `data/leads.json` - Contiene los datos de los leads (se actualiza automáticamente)
- `.gitignore` - Asegura que archivos sensibles no se suban
- `package.json` - Define las dependencias y scripts

## ✅ Checklist Pre-Deployment

- [ ] `npm run build` ejecuta sin errores
- [ ] `npm start` inicia correctamente
- [ ] Todos los componentes se ven bien en móvil y desktop
- [ ] El chat funciona correctamente
- [ ] Los filtros y ordenamiento funcionan
- [ ] La descarga de Excel funciona
- [ ] El sidebar está presente en todas las páginas
- [ ] Los nombres están actualizados ("Chatbot Calificador Leads Ferreteria")

## 🔍 Verificación Post-Deployment

Después de desplegar, verifica:

1. **Dashboard carga correctamente**
2. **Navegación funciona** (sidebar, enlaces)
3. **Chat funciona** (enviar mensajes, ver historial)
4. **Filtros funcionan** (por estado, asignación, score)
5. **Ordenamiento funciona** (click en columnas)
6. **Descarga Excel funciona**
7. **Transferencias funcionan** (humano/chatbot)
8. **Responsive funciona** (móvil y desktop)

## 🐛 Solución de Problemas Comunes

### Error: "Module not found"
```bash
# Eliminar node_modules y reinstalar
rm -rf node_modules package-lock.json
npm install
```

### Error: "Cannot find module '@/lib/data'"
- Verifica que `jsconfig.json` existe
- Reinicia el servidor de desarrollo

### Error al escribir en `data/leads.json`
- En producción, asegúrate de que el servidor tenga permisos de escritura
- Considera usar una base de datos real para producción

### La página no carga
- Verifica que el puerto esté disponible
- Revisa los logs del servidor
- Verifica que todas las rutas estén correctas

## 📝 Notas para el Cliente

Este es un **demo funcional** que incluye:

✅ Sistema completo de gestión de leads
✅ Chat simulado estilo WhatsApp
✅ Scoring holístico dinámico
✅ Filtros y ordenamiento avanzados
✅ Exportación a Excel
✅ Reglas de negocio configurables
✅ Sistema de reentrenamiento con few-shot learning
✅ Sales trainer para agentes
✅ Transferencias entre chatbot y humano
✅ Diseño responsive (móvil y desktop)

**Próximos pasos sugeridos:**
- Integrar con Twilio para WhatsApp real
- Integrar con OpenAI/Gemini para respuestas más inteligentes
- Migrar a base de datos real (PostgreSQL, MongoDB)
- Agregar autenticación de usuarios
- Agregar más métricas y analytics

## 📞 Soporte

Si encuentras problemas durante el deployment, verifica:
1. Versión de Node.js (debe ser 18+)
2. Logs del servidor
3. Consola del navegador
4. Que todas las dependencias estén instaladas

---

**¡Listo para desplegar! 🚀**
