# ModelTransformerWeb

Un proyecto web desarrollado con React, TypeScript y Vite.

## Requisitos Previos

- Node.js (versión recomendada)
- npm o yarn

## Instalación

1. Clona el repositorio:
   ```bash
   git clone <url-del-repositorio>
   ```
2. Instala las dependencias:
   ```bash
   npm install
   ```
   *o si usas yarn:*
   ```bash
   yarn install
   ```

## Scripts Disponibles

En el directorio del proyecto, puedes ejecutar:

### `npm run dev`

Inicia la aplicación en modo de desarrollo.\
Abre [http://localhost:5173](http://localhost:5173) para verla en tu navegador.

La página se recargará si realizas ediciones.\
También verás cualquier error de linting en la consola.

### `npm run build`

Construye la aplicación para producción en la carpeta `dist`.\
Empaqueta React de forma optimizada para obtener el mejor rendimiento.

El build es minificado y los nombres de archivo incluyen los hashes.\
¡Tu aplicación está lista para ser desplegada!

## Configuración de servicios

Copia `.env.example` a `.env.local` para desarrollo. `VITE_BACKEND_API_URL`
apunta a la API de Revit2Etabs y `VITE_LOCAL_CONNECTOR_URL` apunta al agente
que corre en el equipo del usuario. En Vercel configura
`VITE_BACKEND_API_URL` para Production y Preview antes de construir el sitio.

El conector permanece en `http://127.0.0.1:18290`; no se despliega en Vercel
porque usa las APIs COM de Revit y ETABS instaladas en Windows.

### `npm run lint`

Ejecuta ESLint para analizar el código en busca de problemas.
