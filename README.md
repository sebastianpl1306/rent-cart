# AutoRentUSA
 
Aplicación web para búsqueda y reserva de autos en renta en Estados Unidos. Construida con Next.js, Tailwind CSS y Redux.
 
---
 
## Cómo ejecutar el proyecto
 
**Requisitos:** Node.js 18+
 
```bash
# 1. Instalar dependencias
npm install
 
# 2. Correr en desarrollo
npm run dev
 
# 3. Abrir en el navegador
http://localhost:3000
```
 
Para construir para producción:
 
```bash
npm run build
npm start
```
 
---
 
## Decisiones técnicas
 
**Next.js App Router** Se usó el App Router para aprovechar los React Server Components. Las páginas /search y /summary/[id] son SSR puro: los datos se buscan en el servidor antes de renderizar, lo que mejora el SEO y el tiempo de carga inicial.
 
**Redux + Thunk** El estado global maneja los resultados de búsqueda, el vehículo seleccionado, el estado de carga y los errores. Los thunks encapsulan la lógica async del llamado al servicio, separándola de los componentes.
 
**Arquitectura por capas** El código se divide en tres capas bien definidas:
- `lib/services/` → acceso a datos (mock API, fácil de reemplazar por una real)
- `lib/store/` → lógica de negocio y estado global
- `components/` → UI pura, sin lógica de negocio directa
 
**Componentes reutilizables** `Button` y `VehicleBadge` son piezas independientes que pueden usarse en cualquier parte de la app.
 
**TypeScript estricto** Todos los tipos están centralizados en `lib/types/index.ts`, lo que facilita el mantenimiento y evita errores en tiempo de ejecución.
 
---
 
## Integración con pasarela de pago
 
Para integrar un servicio como Stripe, el flujo sería el siguiente:
 
1. **Instalar el SDK:** `npm install stripe @stripe/stripe-js`
 
2. **Crear un endpoint en el servidor** (`app/api/checkout/route.ts`) que reciba el vehículo y las fechas, calcule el monto final y cree una sesión de pago con Stripe.
 
3. **En el cliente**, al presionar "Confirmar Reserva", se llama al endpoint y se redirige al usuario a la URL de pago de Stripe.
 
4. **Webhook** — Stripe notifica al servidor cuando el pago se completa. Ahí se confirma la reserva y se persiste en la base de datos.

El servicio `vehicleService.ts` ya está aislado como capa de datos, por lo que agregar la lógica de reserva confirmada ahí sería directo sin tocar los componentes de UI.