import avatar from "../assets/avatar.png";
import "./portfolio.css";

const projects = [
  ["ConectCity", "Desarrollo full-stack", "Un portal de Iguazú donde los vecinos encuentran empleos, alquileres y comercios. Integré suscripciones con Mercado Pago y pedidos para restaurantes.", "React · Firebase · Node.js · Express · Mercado Pago", "https://iguapp.vercel.app/", "Visitar el portal"],
  ["LinkNix", "Inteligencia artificial", "Con mi compañera Lilian Castanha desarrollamos la API y el dashboard de LinkNix. La API recibe tickets de soporte, compara la clasificación de hasta tres modelos de lenguaje y combina sus votos. Evaluamos los resultados con exactitud, recall y F1.", "Java 21 · Spring Boot · Maven · PostgreSQL · API REST", "https://github.com/marcelonv011/linknix_api", "Ver repositorio"],
  ["Copa Kenia", "Tecnología y deporte", "Sitio para seguir el torneo de básquet. Reúne el fixture, los resultados y las posiciones por grupo, con reglas de desempate y cruces de playoffs.", "React · Vite · Firebase · React Router · Tailwind CSS · TanStack Query · Framer Motion", "https://github.com/marcelonv011/copakenianew", "Ver repositorio"],
  ["ToDo en Azure", "Infraestructura como código", "Proyecto académico para crear, actualizar y destruir la infraestructura de una aplicación. El pipeline configura las máquinas y automatiza los respaldos de MongoDB.", "Azure · Terraform · Ansible · Docker Compose · GitHub Actions · MongoDB", "https://github.com/marcelonv011/todo-app", "Ver repositorio"],
  ["Consumidor.gov.br", "Inteligencia de negocios", "Analizamos reclamos de consumidores y construimos tableros para explorar el volumen de casos, la tasa de resolución, la satisfacción y el tiempo de respuesta, con filtros por estado y segmento de mercado.", "Python · Streamlit · pandas · Matplotlib · Seaborn · ETL", "https://github.com/marcelonv011/dashboardtratamento", "Ver repositorio"],
  ["Fightclub", "Orquestación", "Desplegamos una aplicación con réplicas de frontend y backend, configuración con ConfigMaps y Secrets y una base PostgreSQL.", "Kubernetes · Minikube · Docker · PostgreSQL · Prisma", "https://github.com/Sono-backdoend/fightclub", "Ver repositorio"],
  ["StagEase API", "Backend y autenticación", "Implementé el inicio de sesión con Keycloak y trabajé en los servicios y las pruebas de instituciones educativas y supervisores.", "Java 17 · Spring Boot 3 · Spring Security · Keycloak · Spring Data JPA · PostgreSQL · Maven · JUnit", "https://github.com/StagEase/stagease_api", "Ver API"],
  ["Aksor", "Educación e investigación", "Con mi equipo diseñamos un sistema de asistencia para clases y eventos con códigos QR dinámicos. Validamos el prototipo con docentes y coordinadores. Nuestro trabajo se publicó en los anales de la XIII Mostra de UniAmérica.", "QR dinámico · Prototipado · Pruebas de usabilidad", "https://uniamerica.br/doc-anais/anais-da-xiii-mostra.pdf#page=98", "Leer publicación"]
];
const skills = [
  ["Interfaces web y móviles","HTML, CSS, JavaScript, TypeScript, React, React Native, Angular, fundamentos de Vue, Tailwind CSS y prototipado en Figma."],
  ["Backend e integración","Java, Spring Boot, Spring Security, Maven, Lombok, Node.js, Express, APIs REST, webhooks y fundamentos de C++."],
  ["Datos e IA","PostgreSQL, MySQL, MongoDB, Firebase, migraciones con Flyway, ETL, Python, pandas, Matplotlib, Seaborn, Streamlit y evaluación de clasificadores."],
  ["Cloud y DevOps","Azure, AWS Lambda, API Gateway, EC2, Linux, Docker, Kubernetes, Terraform, Ansible y CI/CD con GitHub Actions."],
  ["Calidad de software","Pruebas unitarias y de integración con JUnit y Mockito, pruebas de frontend con Jasmine y Karma, Postman y SonarQube."],
  ["Trabajo en equipo","Control de versiones con Git y GitHub, revisión de código, planificación con Scrum y seguimiento de tareas en Kanban."]
];
export default function App() {
  return <>
    <a className="skip" href="#about">Saltar al contenido</a>
    <header><div className="wrap bar"><a className="brand" href="#about">MV<span>.</span></a><nav aria-label="Principal"><a href="#proyectos">Proyectos</a><a href="#tecnologias">Tecnologías</a><a href="#contact">Contacto</a></nav></div></header>
    <main>
      <div className="hero-stage"><section id="about" className="wrap hero"><div><p className="label">Ingeniero de Software</p><h1>Marcelo Nicolás<br/><em>Villalba.</em></h1><p className="intro">Desarrollo aplicaciones web y móviles, integro modelos de IA y automatizo infraestructura en la nube.</p><a className="button" href="#proyectos">Explorar proyectos ↓</a></div><div className="portrait"><img src={avatar} alt="Avatar de Marcelo Nicolás Villalba"/></div></section></div>
      <section className="wrap section" id="proyectos"><h2>Proyectos seleccionados</h2><div className="grid">{projects.map(([name,area,description,stack,url,action], index)=><article key={name}><div className={"cover cover-"+index} aria-hidden="true"><span>{["Cc", "Ln", "CK", "✓", "Σ", "Fc", "Se", "Ak"][index]}</span></div><p className="label">{area}</p><h3>{name}</h3><p>{description}</p><ul className="tags">{stack.split(" · ").map(tool=><li key={tool}>{tool}</li>)}</ul><div className="actions">{name === "LinkNix" && <a className="link" href="https://linknix.vercel.app/">Abrir dashboard ↗</a>}{name === "StagEase API" && <a className="link" href="https://github.com/StagEase/stagease_api/graphs/contributors?all=1">Contribuciones ↗</a>}{name === "Aksor" && <a className="link" href="https://github.com/marcelonv011/aksorlanding">Ver presentación ↗</a>}{url && <a className="link" href={url} aria-label={action+" de "+name}>{action} ↗</a>}</div></article>)}</div></section>
      <aside className="paper wrap"><div><p className="label">Publicación científica</p><h2>Revista Pleiade</h2><p>Participé como autor en una publicación científica de UniAmérica.</p></div><a className="button" href="https://pleiade.uniamerica.br/index.php/pleiade/article/view/1271">Leer el artículo ↗</a></aside>
      <section className="wrap section" id="tecnologias"><h2>Conocimientos técnicos</h2><dl>{skills.map(([area,items])=><div key={area}><dt>{area}</dt><dd>{items}</dd></div>)}</dl></section>
    </main>
    <footer id="contact"><div className="wrap"><h2>Hablemos.</h2><a className="mail" href="mailto:marcelonv011@gmail.com">marcelonv011@gmail.com ↗</a><div className="social"><a href="https://www.linkedin.com/in/marcelo-nicolas-villalba-83bb16269/">LinkedIn ↗</a><a href="https://github.com/marcelonv011">GitHub ↗</a></div></div></footer>
  </>;
}
