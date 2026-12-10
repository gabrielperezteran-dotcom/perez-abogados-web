// Contenido general. Todo lo marcado como pendiente lo debe confirmar o aprobar el despacho.
export { areas } from './areas';
import { DEMO } from '../lib/pending';
import { demoWhatsapp } from './demo';

export const brand = {
  name: 'PÉREZ ABOGADOS',
  nameTitle: 'Pérez Abogados',
  descriptor: 'Estudio Jurídico',
  city: 'Guayaquil, Ecuador',
  tagline: ['El Derecho exige conocimiento.', 'La defensa, compromiso.'],
  // Denominación legal, RUC, dirección, teléfono y correo: pendientes de confirmar por el despacho
  pending: 'Dirección, teléfono y correo por confirmar',
  // WhatsApp del despacho con prefijo de país y sin espacios (p. ej. '5939XXXXXXXX').
  // Vacío = el botón de WhatsApp no se muestra. Pendiente de confirmar.
  whatsapp: DEMO ? demoWhatsapp : '',
};

// Navegación principal (enlaces absolutos para que funcione desde cualquier página)
// `sub`: desplegable (áreas o abogados). `when`: solo aparece si hay contenido publicado.
export const nav: { id: string; href: string; label: string; sub?: 'areas' | 'team'; when?: 'posts' | 'cases' }[] = [
  { id: 'despacho', href: '/#despacho', label: 'El despacho' },
  { id: 'areas', href: '/#areas', label: 'Áreas', sub: 'areas' },
  { id: 'equipo', href: '/#equipo', label: 'Abogados', sub: 'team' },
  { id: 'empresas', href: '/#empresas', label: 'Empresas' },
  { id: 'experiencia', href: '/experiencia/', label: 'Experiencia', when: 'cases' },
  { id: 'observatorio', href: '/publicaciones/', label: 'Publicaciones', when: 'posts' },
];

// THE CASE: el método de análisis y organización de un asunto
export const casePhases = [
  { n: '01', title: 'El asunto', text: 'Todo empieza por entender qué ocurrió y qué necesita usted. Esa primera conversación abre el expediente.' },
  { n: '02', title: 'La documentación', text: 'Se reúne lo que existe: documentos, comunicaciones y fechas. Lo que falta también se identifica.' },
  { n: '03', title: 'El análisis', text: 'Los hechos se ordenan y se contrastan con la norma vigente. Aparecen las conexiones y también los puntos débiles.' },
  { n: '04', title: 'La estrategia', text: 'Con el análisis completo se decide el camino: qué hacer, en qué orden y con qué riesgos.' },
  { n: '05', title: 'La actuación', text: 'El expediente queda listo para actuar ante quien corresponda, y usted sabe en qué punto está.' },
];
export const caseDocs = ['Relato de los hechos', 'Documentos aportados', 'Comunicaciones', 'Cronología', 'Norma aplicable'];

// THE DEFENSE: el método de trabajo y la estrategia de defensa
export const defenseSteps = [
  { title: 'Escuchar', text: 'Primero, su versión completa. Sin prisa: lo que ocurrió, lo que le preocupa y lo que espera.' },
  { title: 'Comprender', text: 'Los hechos se ordenan en tres preguntas: qué pasó, qué existe y qué se busca.' },
  { title: 'Investigar', text: 'Se contrastan con la norma vigente y la jurisprudencia aplicable. También se identifican los riesgos.' },
  { title: 'Diseñar la estrategia', text: 'Se comparan los caminos posibles y se elige uno con usted, conociendo sus ventajas y sus riesgos.' },
  { title: 'Actuar', text: 'Se ejecuta lo decidido, en el momento y ante la instancia que corresponda.' },
  { title: 'Acompañar', text: 'Durante todo el proceso, usted sabe en qué punto está su asunto y qué viene después.' },
];

// BUSINESS DESK. Ámbitos propuestos, pendientes de confirmación. `area` enlaza con la página que lo desarrolla.
export const businessScopes = [
  { k: 'Sociedades', d: 'Constitución, reformas estatutarias, juntas y vida societaria.', area: 'corporativo' },
  { k: 'Contratos', d: 'Redacción, revisión y negociación de los contratos de la empresa.', area: 'corporativo' },
  { k: 'Cumplimiento', d: 'Obligaciones legales de la actividad y protección de datos personales.', area: 'corporativo' },
  { k: 'Sector público', d: 'Permisos, contratación pública y relación con instituciones del Estado.', area: 'administrativo' },
  { k: 'Conflictos', d: 'Defensa de la empresa ante reclamaciones y procesos judiciales.', area: 'civil' },
  { k: 'Riesgo penal', d: 'Prevención y defensa en asuntos penales vinculados a la actividad.', area: 'penal' },
];

export const observatorio = ['Análisis jurisprudencial', 'Novedades legislativas', 'Comentarios jurídicos', 'Actualidad constitucional', 'Actualidad penal', 'Actualidad empresarial'];

// Abogados: ver src/data/team.ts
export { team, teamPhoto } from './team';

// ORIENTADOR «¿En qué podemos ayudarle?». Orientación general, nunca un diagnóstico.
// `areas`: páginas a las que lleva (la primera es la principal). Textos pendientes de aprobación.
export const guide = [
  { id: 'penal', label: 'Tengo un problema penal', areas: ['penal'],
    text: 'Una citación de la Fiscalía, la detención de un familiar, una denuncia o un proceso penal en curso. También si ha sido víctima de un delito. Lo que se hace en las primeras horas y durante la investigación puede influir en todo lo que viene después.' },
  { id: 'constitucional', label: 'Necesito defender mis derechos constitucionales', areas: ['constitucional'],
    text: 'Cuando una autoridad, y en algunos casos un particular, vulnera un derecho que reconoce la Constitución, existen garantías como la acción de protección, el hábeas corpus o el hábeas data. Cada una tiene requisitos propios y no todas proceden en cualquier caso.' },
  { id: 'administrativo', label: 'Tengo un conflicto con una institución pública', areas: ['administrativo'],
    text: 'Multas, sanciones, permisos, licencias o una resolución de una institución del Estado con la que no está de acuerdo. Se puede reclamar ante la propia administración y después ante los tribunales, con plazos que conviene no dejar pasar.' },
  { id: 'civil', label: 'Tengo un problema civil', areas: ['civil'],
    text: 'Conflictos entre particulares: deudas que no se pagan, incumplimientos, problemas con un inmueble o un arrendamiento, o daños causados por otra persona. Muchos pueden resolverse negociando o mediante mediación antes de llegar a juicio.' },
  { id: 'empresa', label: 'Necesito asesoramiento para mi empresa', areas: ['corporativo'],
    text: 'Constituir o reformar una compañía, ordenar la relación entre socios, revisar los contratos del negocio o cumplir obligaciones como la protección de datos personales. El asesoramiento preventivo suele evitar conflictos posteriores.' },
  { id: 'contrato', label: 'Tengo un conflicto contractual', areas: ['civil', 'corporativo', 'administrativo'],
    text: 'Depende de quiénes firmaron el contrato. Entre particulares se rige por el Derecho civil; si es un contrato mercantil de su empresa, por el Derecho corporativo; y si la otra parte es el Estado, por las normas de contratación pública.' },
];
