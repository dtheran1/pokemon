# Resumen del Proyecto: Pokemon Explorer

## Que es la app?
Una aplicacion full-stack que consume la PokéAPI y expone datos de Pokemon a traves de un backend propio y un frontend moderno.

---

## Stack Tecnologico

| Capa | Tecnologia |
|------|-----------|
| Backend | Go 1.26 + Gin |
| Frontend | Next.js 16 + React 19 + TypeScript |
| Estilos | Tailwind CSS 4 |
| Contenedores | Docker (multi-stage) |
| Orquestacion | Kubernetes (namespace `pokemon-local`) |

---

## Arquitectura Backend (Clean Architecture)

El backend sigue **Clean Architecture** con 4 capas:

1. **Domain** — entidades (`Pokemon`, `PokemonList`) e interfaces (`PokemonRepository`)
2. **Use Cases** — logica de negocio (`GetPokemon`, `ListPokemon` con validaciones)
3. **Infrastructure** — cliente HTTP que consume PokéAPI y normaliza la respuesta
4. **Delivery** — handlers HTTP con Gin, mapeo de errores a status codes

### Endpoints principales

| Metodo | Ruta | Descripcion |
|--------|------|-------------|
| GET | `/api/v1/health` | Health check |
| GET | `/api/v1/pokemon` | Lista paginada (`limit`, `offset`) |
| GET | `/api/v1/pokemon/:name` | Pokemon individual por nombre |

---

## Arquitectura Frontend (Next.js App Router)

El frontend demuestra **3 estrategias de rendering** en la misma app:

- **SSR** (`/ssr/pokemon/[name]`) — `force-dynamic`, datos siempre frescos del servidor
- **SSG** (`/ssg/pokemon/[name]`) — paginas pre-generadas en build time con ISR (revalida cada hora)
- **Dashboard** (`/dashboard`) — listado paginado con SSR

**Patron de datos:** El frontend intenta primero el backend propio y hace fallback directo a PokéAPI si no esta disponible. Normaliza ambos formatos de respuesta transparentemente.

---

## Infraestructura

- **Docker Compose** — levanta backend (`:8080`) y frontend (`:3000`) con un solo comando
- **Kubernetes** — backend como `ClusterIP`, frontend como `NodePort` en puerto `30080`
- **Imagenes optimizadas** — backend ~20MB (binario estatico en Alpine), frontend multi-stage

---

## Puntos fuertes para la exposicion

1. **Clean Architecture** — cada capa es testeable e intercambiable independientemente
2. **SSR vs SSG** — la app ilustra en vivo cuando usar cada estrategia
3. **Graceful degradation** — el frontend funciona aunque el backend caiga
4. **Container-ready** — funciona en Docker Compose y en Kubernetes sin cambios de codigo
5. **Type safety end-to-end** — Go en el backend, TypeScript en el frontend
