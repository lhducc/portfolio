export const notes = {
  Java: 'A typed foundation for service code, from the first HTTP handler to a transaction in PostgreSQL.',
  JavaScript:
    'The browser side of my experiments, where a scroll position or a pointer movement becomes an input.',
  TypeScript: 'Types connect the shape of an API response to the components that render it.',
  Gin: 'In Bookmark Management, Gin connects incoming requests to Go handlers. Swagger describes the routes for anyone calling them.',
  'Spring Boot':
    'In SkillForge, the web layer handles requests, Spring Security checks access and JPA talks to PostgreSQL.',
  'RESTful API':
    'A good endpoint tells you what it represents, how to change it and what went wrong when a request fails.',
  'Authentication & Authorization':
    'Who is making this request, and what are they allowed to do? Those questions belong at every protected endpoint.',
  Swagger: 'Interactive API documentation lets someone try a route before writing a client for it.',
  'API Specification':
    'I start with an example request, a successful response and the errors a client needs to handle.',
  FastAPI:
    'The Python service in MiMi connects a voice interface to speech and language processing.',
  WebSocket:
    'A persistent connection lets the client send audio and receive updates as a voice session unfolds.',
  JWT: 'Signed tokens carry claims between services. The receiving service still needs to check who issued them and when they expire.',
  SQL: 'A query can turn a business question into a result you can check against the original records.',
  PostgreSQL:
    'In SkillForge, PostgreSQL stores relational data while Flyway tracks how the schema changes.',
  'SQL Server':
    'Relational tables, constraints and joins form the data layer behind Java applications.',
  MongoDB:
    'Document storage lets related fields travel together when the application reads or writes a record.',
  GORM: 'Go structs describe records, while the generated SQL shows what actually reaches the database.',
  Ent: 'A schema written in Go generates typed queries and relationships between entities.',
  Atlas:
    'A schema diff makes database changes visible before a migration reaches a running application.',
  'Database Design':
    'I start with the relationships between records and the rules that should hold even if a client makes a mistake.',
  SQLite:
    'A local database keeps structured data close to the application without a separate database service.',
  Qdrant:
    'In RAG Chunking, a vector search retrieves passages with meanings close to the question.',
  SQLAlchemy: 'Python models and queries connect the book API to its relational data.',
  Flyway:
    'Versioned migrations let a new database follow the same steps as the one used during development.',
  PyQt6: 'Signals and slots connect a desktop interface to the Python code behind each action.',
  'Next.js': 'In the quiz project, React pages and server code share one TypeScript application.',
  'Tailwind CSS':
    'Utility classes keep spacing, type and responsive states close to the React components that use them.',
  Vite: 'Fast feedback matters when a tiny change to a curve changes the entire feel of a scene.',
  WebGL:
    'The GPU draws the particles you see here, from the portrait to the moving folds around each skill.',
  GLSL: 'Each point runs the same small program. Its position, depth and brightness depend on time, scroll and the skill you choose.',
  Remotion:
    'React components become video sequences when the frame number drives each change on screen.',
  Docker:
    'A container packages an application with its runtime so the same build can move between environments.',
  'CI/CD': 'A commit can trigger a build, run tests and prepare an artifact for deployment.',
  'AWS EC2': 'An EC2 instance gives a backend service a home beyond the development machine.',
  'GitHub Actions':
    'The Mental Model First build workflow packages the skill from its source files.',
  MinIO:
    'Object storage keeps source documents separate from the database records and embeddings that describe them.',
  Cloudinary:
    'Image delivery can adapt to the size of the screen that actually displays the asset.',
  Git: 'Small commits make it easier to trace a change back to the decision behind it.',
  GitHub: 'My projects live here, alongside the issues, workflows and revisions that shaped them.',
  GitLab: 'Merge requests bring code review and pipeline results into one place.',
  'Docker Compose':
    'A single configuration connects services, databases and storage for local development.',
  'Cloudflare Pages':
    'Cognia runs as a static site where visitors can practice reasoning questions without signing in.',
  Vercel: 'Preview deployments make it possible to try a frontend change before merging it.',
  Postman: 'A request collection turns an API flow into something a teammate can repeat.',
  JMeter: 'A load scenario asks how response time changes as more users make requests at once.',
  Playwright:
    'I use browser tests to check this portfolio at different screen sizes and verify that scrolling stays under your control.',
  JUnit: 'A small Java test captures the expected result of a method, including the edge cases.',
  Mockito: 'Test doubles isolate service behavior from external dependencies.',
  TestNG: 'Parameterized tests can exercise a Java method against several sets of inputs.',
  Pytest: 'Fixtures and assertions make Python service behavior reproducible.',
  'Requirement Analysis':
    'I turn a broad request into actors, goals and concrete cases that can be tested.',
  ERD: 'Drawing the links between entities often reveals a missing constraint before the first table exists.',
  'MVC Architecture':
    'Separating input, data and presentation gives each change a smaller surface to touch.',
  UML: 'A shared visual vocabulary for discussing structure and behavior before writing code.',
  'Process Diagram':
    'Following a task from start to finish makes handoffs and alternate paths visible.',
  'Sequence Diagram':
    'A timeline of messages shows which service waits, which responds and where a failure can travel.',
  'Draw.io': 'A canvas for mapping services, business flows and database relationships.',
  PlantUML: 'Text-based diagrams keep architecture changes reviewable alongside code.',
  Mermaid: 'A short block of text can explain a request flow inside a project README.',
  RAG: 'A question becomes a search for relevant passages before the model drafts an answer.',
  Embeddings:
    'Text is mapped to vectors so a search can find related ideas even when the wording changes.',
  STT: 'Speech recognition turns a spoken question into text for the next step of the MiMi voice pipeline.',
  TTS: 'Speech synthesis gives MiMi a voice by turning the generated reply into audio.',
  'LLM Integration':
    'In MiMi, a language model sits between speech recognition and voice synthesis.',
  PyTorch: 'A runtime for working with the neural models behind text embeddings.',
}
