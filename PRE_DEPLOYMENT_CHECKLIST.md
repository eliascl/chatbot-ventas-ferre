# ✅ Checklist Pre-Deployment

Usa esta lista para asegurarte de que todo esté listo antes de desplegar el demo para tu cliente.

## 🔍 Verificación de Código

- [ ] Ejecutar `npm run verify` - Debe pasar sin errores
- [ ] Ejecutar `npm run build` - Debe compilar sin errores
- [ ] Ejecutar `npm start` - Debe iniciar correctamente
- [ ] Verificar que no haya errores en la consola del navegador

## 🌐 Verificación de Funcionalidades

### Dashboard
- [ ] La página carga correctamente
- [ ] Los leads se muestran en la tabla
- [ ] Las estadísticas se calculan correctamente
- [ ] Los filtros funcionan (estado, asignación, score, búsqueda)
- [ ] El ordenamiento funciona (click en columnas)
- [ ] La descarga de Excel funciona
- [ ] El sidebar está visible y funcional

### Chat
- [ ] Se puede abrir el chat de un lead
- [ ] Se pueden enviar mensajes
- [ ] El bot responde correctamente
- [ ] El score se actualiza en tiempo real
- [ ] El historial de mensajes se muestra correctamente
- [ ] La transferencia humano/chatbot funciona
- [ ] El diseño es responsive (móvil y desktop)

### Navegación
- [ ] El sidebar está presente en todas las páginas
- [ ] Los enlaces del sidebar funcionan
- [ ] La navegación móvil funciona correctamente
- [ ] El botón "Volver" funciona en todas las páginas

### Páginas Adicionales
- [ ] Página de Reentrenamiento carga correctamente
- [ ] Página de Sales Trainer carga correctamente
- [ ] Página de Reglas de Negocio carga correctamente
- [ ] Los recordatorios se generan correctamente

## 📱 Verificación Responsive

- [ ] Dashboard se ve bien en móvil
- [ ] Dashboard se ve bien en tablet
- [ ] Dashboard se ve bien en desktop
- [ ] Chat funciona correctamente en móvil (fullscreen)
- [ ] Chat funciona correctamente en desktop
- [ ] Los filtros son accesibles en móvil
- [ ] El sidebar es funcional en móvil (colapsable)

## 🎨 Verificación Visual

- [ ] Los colores y gradientes se ven correctamente
- [ ] Las animaciones funcionan suavemente
- [ ] Los iconos se muestran correctamente
- [ ] Los textos son legibles
- [ ] No hay elementos superpuestos
- [ ] Los botones son clickeables y tienen feedback visual

## 📄 Verificación de Archivos

- [ ] `package.json` tiene todas las dependencias necesarias
- [ ] `data/leads.json` existe y tiene datos válidos
- [ ] `README.md` está actualizado
- [ ] `DEPLOYMENT.md` tiene instrucciones claras
- [ ] `QUICK_START.md` está disponible
- [ ] `CLIENT_DEMO.md` está disponible para el cliente

## 🔐 Verificación de Seguridad

- [ ] No hay credenciales hardcodeadas
- [ ] Los archivos `.env` están en `.gitignore`
- [ ] No hay información sensible en el código
- [ ] Las rutas de API tienen validación básica

## 📊 Verificación de Datos

- [ ] Los leads de ejemplo son variados y realistas
- [ ] Los mensajes de ejemplo muestran diferentes escenarios
- [ ] Los scores son variados (A, B, C)
- [ ] Hay leads asignados a chatbot y humano

## 🚀 Pre-Deployment

- [ ] Leer `DEPLOYMENT.md` completamente
- [ ] Elegir plataforma de deployment (Vercel recomendado)
- [ ] Tener cuenta creada en la plataforma elegida
- [ ] Tener acceso al repositorio (si se usa Git)
- [ ] Preparar URL de producción
- [ ] Preparar documentación para el cliente

## 📝 Post-Deployment

- [ ] Verificar que la URL de producción funciona
- [ ] Probar todas las funcionalidades en producción
- [ ] Verificar que los datos se guardan correctamente
- [ ] Probar en diferentes navegadores
- [ ] Probar en diferentes dispositivos
- [ ] Compartir URL y credenciales con el cliente
- [ ] Preparar presentación del demo

## 🎯 Listo para Cliente

- [ ] Todo funciona correctamente en producción
- [ ] La documentación está completa
- [ ] El cliente tiene acceso al demo
- [ ] El cliente tiene instrucciones de uso
- [ ] Se ha preparado una demo guiada (opcional)

---

**✅ Si todos los items están marcados, ¡estás listo para desplegar!**

**📞 Si encuentras problemas, revisa:**
- `DEPLOYMENT.md` para guía de deployment
- `QUICK_START.md` para inicio rápido
- `README.md` para documentación completa
