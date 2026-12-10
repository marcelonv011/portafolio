# Marcelo Nicolás Luján Villalba · Ingeniero de Software

Portafolio personal con proyectos de desarrollo full-stack, inteligencia artificial, infraestructura cloud y análisis de datos.

**Sitio web** · [mnicolaspersonal.netlify.app](https://mnicolaspersonal.netlify.app/)

## Proyectos

| Proyecto | Tecnologías principales |
| --- | --- |
| ConectCity | React, Firebase, Node.js, Express y Mercado Pago |
| [LinkNix API](https://github.com/marcelonv011/linknix_api) y [dashboard](https://linknix.vercel.app/), desarrollados con Lilian Castanha | Java 21, Spring Boot, Maven, PostgreSQL y modelos de lenguaje |
| [Copa Kenia](https://github.com/marcelonv011/copakenianew) | React, Vite, Firebase, React Router, Tailwind CSS, TanStack Query y Framer Motion |
| [ToDo en Azure](https://github.com/marcelonv011/todo-app) | Terraform, Ansible, Docker y GitHub Actions |
| [Consumidor.gov.br](https://github.com/marcelonv011/dashboardtratamento) | Python, Streamlit, pandas, Matplotlib, Seaborn y ETL |
| [Fightclub](https://github.com/Sono-backdoend/fightclub) | AWS EC2, Amazon ECR, IAM, grupos de seguridad, GitHub Actions, Kubernetes, Minikube, Docker, PostgreSQL y Prisma |
| [StagEase API](https://github.com/StagEase/stagease_api) | Java 17, Spring Boot 3, Spring Security, Keycloak, Spring Data JPA, PostgreSQL, Maven y JUnit |
| [Aksor](https://github.com/marcelonv011/aksorlanding) | Registro de asistencia con QR dinámico, prototipado y pruebas de usabilidad |

Proyecto de tratamiento y visualización de datos. Desarrollamos indicadores a partir de 307.117 reclamos de marzo de 2026 con filtros por estado y segmento de mercado. [Explorar el tablero en Streamlit](https://marcelonv011-dashboardtratamento-app-suv5rv.streamlit.app/)

## Infraestructura de Fightclub

Preparamos las instancias EC2 con acceso SSH y configuramos los grupos de seguridad para exponer el frontend por HTTP. Publicamos imágenes Docker en un registro privado de Amazon ECR y automatizamos la actualización del frontend en EC2 con GitHub Actions, un usuario IAM y credenciales guardadas en GitHub Secrets. [Pipeline de despliegue](https://github.com/Sono-backdoend/frontend/issues/39) · [Registro de la imagen del backend](https://github.com/Sono-backdoend/backend/issues/12)

En la etapa local con Minikube, el frontend de Next.js distribuía las llamadas entre tres réplicas de la API mediante un Service. PostgreSQL conservaba los datos en un volumen persistente y Prisma aplicaba las migraciones antes de iniciar la API. [Arquitectura y evidencias](https://github.com/Sono-backdoend/fightclub)

## Publicaciones

**Aksor: Sistema inteligente de marcação de presença**. Trabajo en coautoría publicado en los anales de la XIII Mostra de UniAmérica, pág. 95. [Leer el trabajo](https://uniamerica.br/doc-anais/anais-da-xiii-mostra.pdf#page=98)


[Leer el artículo en la Revista Pleiade de UniAmérica](https://pleiade.uniamerica.br/index.php/pleiade/article/view/1271)

## Desarrollo local

El sitio utiliza React, Vite y CSS responsive. Desde la raíz del repositorio, ejecutá lo siguiente.

```sh
npm ci
npm run dev
```

Abrí la dirección local que muestra Vite. Para validar el código, ejecutá `npm run lint`. El comando `npm run build` genera el sitio estático en `dist/`, y `npm run preview` permite revisarlo localmente.
