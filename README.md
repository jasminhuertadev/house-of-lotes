# 1. Configuración y Ejecución del Proyecto

Este proyecto está construido con **Vue 3 (Composition API)**, **TypeScript**, y **Tailwind CSS**, orquestado por **Vite** y probado con **Vitest**.

## 1.1. Pre-requisitos

Asegúrate de tener instalado **Node.js (versión LTS recomendada)** y **npm**.

## 1.2. Comandos

| Comando | Descripción |
|----------|--------------|
| `npm install` | Instala todas las dependencias del proyecto. |
| `npm run dev` | Inicia el servidor de desarrollo local. |
| `npm run build` | Compila la aplicación para producción en la carpeta `/dist`. (Requerido para auditoría de Lighthouse). |
| `npm run test` | Ejecuta las pruebas unitarias y funcionales (configuradas con Vitest y JSDOM). |

---

🎯  
# 2. Requisitos Clave y Dónde se Implementan

## 2.1. Arquitectura y Modularidad

| Requisito | Decisión Técnica | Ubicación |
|------------|------------------|------------|
| **Modularidad y Reutilización** | Diseño basado en componentes funcionales (Composition API). | `src/components/` |
| **Componente Reutilizable (WIP)** | Se creó el componente `WipStatus.vue` para las páginas *"En Proceso"* (TXT y EXO), eliminando la duplicación de código. | `src/components/common/WipStatus.vue` |
| **Code Splitting** | Todas las rutas de landing usan importación dinámica (lazy loading) para garantizar que el código se cargue bajo demanda, mejorando el performance inicial. | `src/router/index.ts` |

---

## 2.2. Integración de Analítica (Google Tag Manager)

La lógica de tracking se encapsula en el composable `useTracking.ts`, asegurando que el código de seguimiento esté aislado de la lógica de los componentes.

| Requisito | Implementación | Ubicación |
|------------|----------------|------------|
| **Evento 1: Conversión (Lead)** | Se dispara el evento `conversion_lead` con un `value` de ejemplo al hacer clic en el botón principal de la *Hero Section*. | `src/pages/LandingBTS.vue` (`handleJoinClick`) |
| **Evento 2: Interacción** | Se dispara el evento `calculator_used` al completar un cálculo exitoso en el modal, enviando parámetros como precio, peso y moneda. | `src/components/sections/CalculatorModal.vue` (`calculatePrice` function) |
| **GTM Base** | El hook `useTracking` verifica la existencia del `window.dataLayer` antes de enviar el evento, asegurando estabilidad en entornos sin GTM (como las pruebas unitarias). | `src/analytics/useTracking.ts` |

---

## 2.3. SEO Técnico y Accesibilidad

| Requisito | Implementación | Ubicación |
|------------|----------------|------------|
| **Metadata Única por Ruta** | Se utiliza el router guard `beforeEach` para actualizar dinámicamente el `<title>` y la `<meta name="description">` de cada ruta (`/`, `/txt`, `/exo`). | `src/router/index.ts` |
| **Sitemap Básico** | Archivo estático que lista las rutas principales. | `public/sitemap.xml` |
| **Accesibilidad (ALT Tags)** | El atributo `alt` en `ProductCard.vue` se ha enriquecido dinámicamente para mejorar la descripción de las imágenes para lectores de pantalla y SEO (ej: *Lote de Album K-Pop - Nuevo*). | `src/components/ui/ProductCard.vue` |

---

## 2.4. Pruebas Unitarias y Funcionales

| Requisito | Implementación | Ubicación |
|------------|----------------|------------|
| **Test Funcional de Lógica** | Se implementaron 3 tests funcionales usando Vitest y Vue Test Utils para validar la lógica crítica de la aplicación. | `tests/CalculatorModal.spec.ts` |
| **Validación de Lógica** | Las pruebas validan la lógica de cálculo del costo total para diferentes escenarios de peso/moneda y la correcta gestión de errores de validación (resultado 0 en caso de falla). | `tests/CalculatorModal.spec.ts` |

---

💡  
# 3. Justificación de Decisiones Técnicas

### Decisión 1: Estrategia de Carga de Módulos (Code Splitting)
Se optó por el **Code Splitting por ruta** en `router/index.ts`.  
Esto permite que el navegador solo descargue el código de la landing page visitada (`LandingTXT.js` o `LandingEXO.js`), lo cual es fundamental para obtener un alto *score* de Performance en **Lighthouse** (métrica *First Contentful Paint*).

### Decisión 2: Enfoque de la Metadata Dinámica
En lugar de usar bibliotecas externas (como `@vueuse/head`), se centralizó la lógica de SEO en el **Router Guard** (`router.beforeEach`).  
Esta solución nativa de Vue es ligera, eficiente, y garantiza que la metadata sea correcta antes de que se monte la nueva vista.

### Decisión 3: Arquitectura de Tracking Desacoplada
La lógica de **GTM** reside únicamente en el composable `useTracking.ts`.  
Esto desacopla completamente los componentes de las librerías de analítica, lo que permite reutilizar `CalculatorModal` o `HeroSection` en cualquier proyecto sin llevar consigo las dependencias de tracking.
