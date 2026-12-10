// Contenido de las cinco áreas. Los servicios son una PROPUESTA de estructura: no se publican como
// servicios confirmados hasta que el despacho los apruebe. Normas citadas: ver docs/verificacion-juridica.md.

export type Item = { t: string; d: string };
export type Guarantee = Item & { req: string; when: string; basis: string };
export type Area = {
  id: string; roman: string; short: string; name: string; diagram: string;
  form: string; formText: string;
  lead: string; summary: string;
  about: string[]; norms: string[];
  services: (Item | Guarantee)[]; servicesNote?: string;
  situations: string[];
  approach: Item[];
  stagesTitle: string; stages: Item[]; stagesNote: string;
  faq: { q: string; a: string }[];
};

export const areas: Area[] = [
  {
    id: 'penal', roman: 'I', short: 'Penal', name: 'Derecho penal', diagram: 'penal',
    form: 'La columna', formText: 'Un proceso que avanza por etapas, en un solo sentido.',
    lead: 'Defensa y acompañamiento en procesos penales, tanto para la persona investigada o procesada como para la víctima.',
    summary: 'Defensa penal, asistencia en detenciones y flagrancia, investigación previa, audiencias, recursos y representación de víctimas.',
    about: [
      'El Derecho penal determina qué conductas son delitos, qué penas les corresponden y cómo se investigan y se juzgan. En Ecuador, sus reglas principales están en el Código Orgánico Integral Penal (COIP), junto con las garantías del debido proceso que reconoce la Constitución.',
      'Un proceso penal avanza por etapas, y cada una tiene sus propios plazos y oportunidades. Por eso conviene contar con asesoramiento desde el primer momento: lo que se hace, o se deja de hacer, en las primeras horas o durante la investigación puede influir en todo lo que viene después.',
    ],
    norms: ['Constitución de la República (arts. 76 y 77: debido proceso y garantías de la persona privada de libertad)', 'Código Orgánico Integral Penal (COIP)'],
    services: [
      { t: 'Defensa y representación penal', d: 'Patrocinio de la persona investigada o procesada durante todo el proceso, con una estrategia de defensa adaptada a cada etapa.' },
      { t: 'Asistencia en detenciones y flagrancia', d: 'Asistencia desde la aprehensión: comprobación de que se respetan sus derechos, intervención en la audiencia de calificación de flagrancia y análisis de las medidas cautelares que se soliciten.' },
      { t: 'Asesoramiento en la investigación previa', d: 'Acompañamiento cuando la Fiscalía investiga unos hechos antes de formular cargos: citaciones, versiones y aportación de elementos a favor de la persona investigada.' },
      { t: 'Asistencia en la instrucción fiscal', d: 'Intervención desde la audiencia de formulación de cargos: diligencias, pericias, revisión de las medidas cautelares y preparación de la defensa.' },
      { t: 'Preparación y representación en audiencias', d: 'Preparación de cada audiencia, como la de formulación de cargos, la de evaluación y preparatoria de juicio o la de juicio, y defensa oral ante el juez o el tribunal.' },
      { t: 'Defensa en procedimientos penales', d: 'Defensa en el procedimiento ordinario y en los procedimientos especiales que prevé el COIP, como el abreviado, el directo o el expedito, según corresponda a cada caso.' },
      { t: 'Recursos e impugnaciones', d: 'Análisis y presentación de los recursos que la ley prevé contra las decisiones judiciales, como la apelación, la casación o la revisión, cuando proceden.' },
      { t: 'Representación de víctimas', d: 'Asesoramiento a la persona afectada por un delito: denuncia, ejercicio de sus derechos dentro del proceso y reparación integral.' },
      { t: 'Acusación particular', d: 'Cuando corresponde, la víctima puede intervenir en el proceso como acusadora particular. El despacho valora con ella si le conviene y la representa.' },
      { t: 'Asuntos penales en la empresa', d: 'Asesoramiento a empresas y directivos en asuntos penales vinculados a su actividad: prevención de riesgos, denuncias y defensa.' },
    ],
    situations: [
      'Ha recibido una citación de la Fiscalía para rendir su versión.',
      'Un familiar ha sido aprehendido y tendrá una audiencia en las próximas horas.',
      'Ha sido víctima de un delito y quiere saber cómo denunciar o participar en el proceso.',
      'Se ha dictado una medida cautelar en su contra y quiere saber si puede revisarse.',
      'Ha recibido una sentencia y quiere valorar si cabe un recurso.',
      'Su empresa ha detectado una posible irregularidad interna con relevancia penal.',
    ],
    approach: [
      { t: 'Atención inmediata', d: 'En situaciones urgentes, como una aprehensión, lo primero es conocer los hechos y asistir a la persona.' },
      { t: 'Revisión de lo actuado', d: 'Se estudia el expediente fiscal: partes policiales, versiones, pericias y la imputación que se plantea.' },
      { t: 'Estrategia', d: 'Se definen las diligencias que conviene solicitar, la posición en cada audiencia y los riesgos de cada opción.' },
      { t: 'Representación y seguimiento', d: 'Intervención en cada audiencia e información continua sobre el estado del proceso.' },
    ],
    stagesTitle: 'Etapas del procedimiento penal ordinario',
    stages: [
      { t: 'Investigación previa', d: 'Fase anterior al proceso. La Fiscalía reúne elementos para decidir si formula cargos o archiva la investigación.' },
      { t: 'Instrucción fiscal', d: 'Comienza con la audiencia de formulación de cargos. Fiscalía y defensa practican las diligencias que sustentarán sus posiciones.' },
      { t: 'Evaluación y preparatoria de juicio', d: 'Se revisan la validez del proceso, la acusación y las pruebas que podrán presentarse en el juicio.' },
      { t: 'Juicio', d: 'El tribunal escucha las pruebas y los alegatos de las partes y dicta sentencia.' },
      { t: 'Impugnación', d: 'Las decisiones pueden recurrirse por las vías y en los plazos que establece la ley.' },
    ],
    stagesNote: 'Los plazos de cada etapa dependen del delito y del procedimiento, y han sido objeto de reformas recientes. Se explican al estudiar cada asunto.',
    faq: [
      { q: '¿Debo acudir con abogado a rendir mi versión en la Fiscalía?', a: 'Es muy recomendable. La versión forma parte de la investigación y lo que se declare puede tener efectos más adelante. La Constitución reconoce el derecho a contar con un abogado y a no declarar contra uno mismo.' },
      { q: '¿Qué es la audiencia de calificación de flagrancia?', a: 'Cuando una persona es aprehendida en delito flagrante, debe ser llevada ante un juez dentro de las veinticuatro horas siguientes. En esa audiencia se examina la legalidad de la aprehensión y pueden discutirse la formulación de cargos y las medidas cautelares.' },
      { q: '¿Puede la víctima participar en el proceso?', a: 'Sí. El COIP reconoce derechos a la víctima, entre ellos ser informada, intervenir en el proceso y recibir reparación integral. Además, puede presentar acusación particular cuando lo considere conveniente.' },
      { q: '¿La prisión preventiva es la única medida cautelar?', a: 'No. El COIP prevé otras medidas, como la prohibición de salir del país o la presentación periódica ante una autoridad. La prisión preventiva es excepcional y debe estar justificada.' },
      { q: '¿Cuánto dura un proceso penal?', a: 'Depende del delito, del procedimiento aplicable y de la complejidad del caso. La ley fija plazos máximos para algunas etapas; se explican al estudiar cada asunto concreto.' },
    ],
  },
  {
    id: 'constitucional', roman: 'II', short: 'Constitucional', name: 'Derecho constitucional', diagram: 'constitucional',
    form: 'La base', formText: 'La Constitución sostiene todo el ordenamiento.',
    lead: 'Protección de los derechos que reconoce la Constitución mediante las garantías jurisdiccionales que establece la ley.',
    summary: 'Acción de protección, hábeas corpus, hábeas data, acceso a la información pública, medidas cautelares y acción extraordinaria de protección.',
    about: [
      'La Constitución del Ecuador reconoce derechos y crea vías judiciales para protegerlos: las garantías jurisdiccionales. Están reguladas en la propia Constitución (artículos 86 a 94) y en la Ley Orgánica de Garantías Jurisdiccionales y Control Constitucional (LOGJCC).',
      'Cada garantía tiene una finalidad concreta y unos requisitos propios. No todas sirven para cualquier problema: elegir la vía adecuada, y saber cuándo no procede ninguna, forma parte del trabajo del despacho.',
    ],
    norms: ['Constitución de la República (arts. 86 a 94)', 'Ley Orgánica de Garantías Jurisdiccionales y Control Constitucional (LOGJCC)'],
    services: [
      { t: 'Acción de protección', d: 'Busca amparar de forma directa y eficaz los derechos constitucionales frente a actos u omisiones de una autoridad pública no judicial y, en ciertos casos, de particulares.', req: 'Debe existir una vulneración de derechos constitucionales y no debe haber otro mecanismo judicial adecuado y eficaz para protegerlos.', when: 'Por ejemplo, ante una actuación de una autoridad que vulnera directamente un derecho. En general no procede para discutir la legalidad de un acto que tiene su propia vía judicial.', basis: 'Constitución, art. 88 · LOGJCC, arts. 39 a 42' },
      { t: 'Hábeas corpus', d: 'Busca recuperar la libertad de quien está privado de ella de forma ilegal, arbitraria o ilegítima, y proteger la vida y la integridad física de las personas privadas de libertad.', req: 'Puede presentarla la persona afectada o cualquier otra persona en su nombre. La Constitución prevé una audiencia dentro de las veinticuatro horas siguientes a su presentación.', when: 'Ante una detención sin orden legal, la permanencia en prisión más allá de lo debido o condiciones que ponen en riesgo la vida o la integridad.', basis: 'Constitución, art. 89 · LOGJCC, arts. 43 a 46' },
      { t: 'Hábeas data', d: 'Permite conocer los datos personales que constan en archivos o bancos de datos públicos o privados, y pedir su actualización, rectificación, eliminación o anulación.', req: 'Por lo general, antes debe haberse pedido la información o la corrección a quien tiene los datos.', when: 'Cuando una entidad se niega a mostrar los datos que tiene sobre usted o mantiene información errónea que le perjudica.', basis: 'Constitución, art. 92 · LOGJCC, arts. 49 a 51' },
      { t: 'Acción de acceso a la información pública', d: 'Garantiza el acceso a la información pública cuando ha sido negada de forma expresa o tácita, o se ha entregado incompleta o alterada.', req: 'Haber solicitado antes la información a la entidad que la tiene.', when: 'Cuando una institución no entrega, sin justificación válida, información pública que se le ha pedido.', basis: 'Constitución, art. 91 · LOGJCC, arts. 47 y 48' },
      { t: 'Medidas cautelares constitucionales', d: 'Buscan evitar o hacer cesar la amenaza o la violación de un derecho constitucional.', req: 'La amenaza o la violación deben ser graves e inminentes. Pueden pedirse de forma autónoma o junto con una garantía.', when: 'Cuando es necesario actuar de inmediato para impedir un daño a un derecho mientras se resuelve el fondo.', basis: 'Constitución, art. 87 · LOGJCC, arts. 26 a 38' },
      { t: 'Acción extraordinaria de protección', d: 'Se presenta ante la Corte Constitucional contra sentencias, autos definitivos y resoluciones con fuerza de sentencia en los que se hayan vulnerado derechos constitucionales, en especial el debido proceso.', req: 'Deben haberse agotado los recursos ordinarios y extraordinarios, salvo excepciones, y presentarse dentro del término que fija la ley.', when: 'Cuando una decisión judicial definitiva se dictó vulnerando derechos como la defensa o la motivación.', basis: 'Constitución, art. 94 · LOGJCC, arts. 58 a 64' },
      { t: 'Acción por incumplimiento', d: 'Busca que se apliquen normas del sistema jurídico o se cumplan sentencias o informes de organismos internacionales de derechos humanos que contienen una obligación clara, expresa y exigible.', req: 'Antes debe haberse reclamado el cumplimiento a la autoridad o persona obligada.', when: 'Cuando una autoridad no cumple una obligación concreta que una norma le impone.', basis: 'Constitución, art. 93 · LOGJCC, arts. 52 a 57' },
    ],
    servicesNote: 'La procedencia de cada garantía depende de los hechos concretos. Que una vía exista no significa que sea aplicable a cualquier situación.',
    situations: [
      'Una autoridad pública ha tomado una decisión que vulnera directamente uno de sus derechos.',
      'Una persona está detenida sin orden legal o en condiciones que ponen en riesgo su vida o su integridad.',
      'Una institución se niega a entregarle información pública que usted solicitó.',
      'Una base de datos contiene información suya errónea y no la corrigen.',
      'Una sentencia definitiva se dictó vulnerando el debido proceso.',
    ],
    approach: [
      { t: 'Identificar el derecho', d: 'Se determina qué derecho constitucional está afectado y por qué acto u omisión.' },
      { t: 'Elegir la vía', d: 'Se valora qué garantía procede. Si existe una vía ordinaria más adecuada, se lo diremos.' },
      { t: 'Preparar la acción', d: 'Se redacta la demanda y se reúnen las pruebas que sustentan los hechos.' },
      { t: 'Audiencia y cumplimiento', d: 'Intervención en la audiencia y seguimiento hasta que la decisión se cumpla.' },
    ],
    stagesTitle: 'Recorrido habitual de una garantía jurisdiccional',
    stages: [
      { t: 'Demanda', d: 'Se presenta ante el juez competente, por escrito o de forma oral, sin formalidades especiales.' },
      { t: 'Calificación', d: 'El juez revisa la demanda y convoca a una audiencia pública.' },
      { t: 'Audiencia', d: 'Las partes exponen sus argumentos y se practican las pruebas.' },
      { t: 'Sentencia', d: 'Si se declara la vulneración, el juez ordena la reparación integral.' },
      { t: 'Apelación', d: 'La sentencia puede apelarse ante la Corte Provincial.' },
      { t: 'Corte Constitucional', d: 'Cuando procede, la acción extraordinaria de protección contra la decisión definitiva.' },
    ],
    stagesNote: 'El hábeas corpus y las medidas cautelares tienen un trámite más rápido, adaptado a su urgencia.',
    faq: [
      { q: '¿La acción de protección sirve para cualquier conflicto con el Estado?', a: 'No. Procede cuando hay una vulneración de derechos constitucionales y no existe otra vía judicial adecuada y eficaz. Muchos conflictos con la administración tienen su propia vía ante la justicia contencioso administrativa.' },
      { q: '¿Necesito abogado para presentar una garantía?', a: 'No es obligatorio: la Constitución permite presentarlas sin patrocinio de un abogado. Aun así, el asesoramiento ayuda a elegir la vía adecuada, probar los hechos y evitar que la acción sea rechazada.' },
      { q: '¿Hay plazo para presentar una acción extraordinaria de protección?', a: 'Sí. La LOGJCC fija un término breve, contado desde la notificación de la decisión judicial. Conviene consultar en cuanto se conoce la sentencia.' },
      { q: '¿Qué es la reparación integral?', a: 'Cuando un juez declara que se vulneró un derecho, ordena medidas para repararlo, como la restitución, la compensación o garantías de no repetición, según el caso.' },
    ],
  },
  {
    id: 'administrativo', roman: 'III', short: 'Administrativo', name: 'Derecho administrativo', diagram: 'administrativo',
    form: 'El pórtico', formText: 'El paso entre la persona y la institución.',
    lead: 'Asesoramiento y defensa en la relación con las instituciones públicas: trámites, recursos, sanciones y contratación pública.',
    summary: 'Procedimientos y recursos administrativos, impugnación de actos, procedimientos sancionadores, responsabilidad del Estado y contratación pública.',
    about: [
      'El Derecho administrativo regula cómo actúan las instituciones del Estado y qué garantías tienen las personas y las empresas frente a ellas. El procedimiento administrativo general está en el Código Orgánico Administrativo (COA), y el control judicial de la administración se tramita ante los tribunales de lo contencioso administrativo, conforme al Código Orgánico General de Procesos (COGEP).',
      'Muchas controversias se resuelven, o se complican, en la vía administrativa: presentar a tiempo un escrito, una prueba o un recurso puede marcar la diferencia antes de llegar a un juez.',
    ],
    norms: ['Código Orgánico Administrativo (COA)', 'Código Orgánico General de Procesos (COGEP)', 'Ley Orgánica del Sistema Nacional de Contratación Pública (LOSNCP)', 'Constitución de la República (art. 11.9: responsabilidad del Estado)'],
    services: [
      { t: 'Procedimientos administrativos', d: 'Preparación de solicitudes, escritos y pruebas, y seguimiento de trámites ante instituciones públicas.' },
      { t: 'Recursos administrativos', d: 'Presentación de los recursos que prevé el COA contra actos que afectan a sus derechos, como el de apelación o el extraordinario de revisión, cuando proceden.' },
      { t: 'Impugnación de actos administrativos', d: 'Demandas ante los tribunales de lo contencioso administrativo para que revisen la legalidad de un acto, un contrato o una omisión de la administración.' },
      { t: 'Defensa en procedimientos sancionadores', d: 'Respuesta al inicio del procedimiento, alegaciones, pruebas y recursos frente a la sanción.' },
      { t: 'Controversias con entidades públicas', d: 'Reclamaciones por pagos pendientes, permisos o licencias denegados, o decisiones que afectan a su actividad.' },
      { t: 'Responsabilidad del Estado', d: 'Reclamación de la reparación de daños causados por la actuación o la omisión de instituciones públicas, por la vía que corresponda.' },
      { t: 'Contratación pública', d: 'Asesoramiento a proveedores del Estado: participación en procedimientos de contratación, ejecución de contratos y controversias, conforme a la LOSNCP y la normativa del SERCOP.' },
      { t: 'Relación con la administración', d: 'Asesoramiento preventivo a personas y empresas cuya actividad depende de permisos, autorizaciones o controles públicos.' },
    ],
    situations: [
      'Ha recibido la notificación del inicio de un procedimiento sancionador.',
      'Una institución no responde a una petición que usted presentó.',
      'Le han denegado un permiso, una licencia o una autorización.',
      'Su empresa participa en un procedimiento de contratación pública o tiene un contrato con el Estado en curso.',
      'Una obra o una actuación pública le ha causado un daño.',
    ],
    approach: [
      { t: 'Revisar el acto y los plazos', d: 'Cada notificación abre plazos, a menudo breves. Lo primero es identificarlos.' },
      { t: 'Actuar en vía administrativa', d: 'Alegaciones, pruebas o recursos ante la propia institución, cuando conviene.' },
      { t: 'Valorar la vía judicial', d: 'Si la vía administrativa no basta, se analiza la demanda ante el tribunal competente.' },
      { t: 'Representación y seguimiento', d: 'Intervención en cada fase e información sobre el estado del asunto.' },
    ],
    stagesTitle: 'De la vía administrativa a la judicial',
    stages: [
      { t: 'Petición o inicio', d: 'El procedimiento empieza a solicitud de la persona o por decisión de la institución.' },
      { t: 'Trámite y prueba', d: 'Se presentan alegaciones y pruebas ante la administración.' },
      { t: 'Resolución', d: 'La institución dicta un acto administrativo.' },
      { t: 'Recursos administrativos', d: 'Cuando proceden o convienen, se impugna el acto ante la propia administración.' },
      { t: 'Contencioso administrativo', d: 'Demanda ante el tribunal para que revise la legalidad de la actuación pública.' },
      { t: 'Sentencia y recursos', d: 'La sentencia puede impugnarse por las vías que prevé la ley.' },
    ],
    stagesNote: 'Elegir entre la vía administrativa y la judicial tiene consecuencias. Los plazos se revisan en cada caso.',
    faq: [
      { q: '¿Qué pasa si la institución no responde a mi petición?', a: 'El COA regula el silencio administrativo: en determinados casos, la falta de respuesta dentro del plazo legal se entiende como aceptación de lo solicitado. Tiene requisitos y excepciones que conviene revisar en cada caso.' },
      { q: '¿Debo presentar un recurso administrativo antes de ir a juicio?', a: 'En general no es obligatorio agotar la vía administrativa para acudir a los tribunales. Pero la elección entre una vía y otra tiene consecuencias estratégicas y de plazos, por eso conviene decidirla con asesoramiento.' },
      { q: '¿Hay plazo para demandar a una institución pública?', a: 'Sí. El COGEP fija plazos para presentar la demanda contencioso administrativa, que varían según el tipo de acción. Si se dejan pasar, la acción puede caducar.' },
      { q: '¿Qué garantías tengo en un procedimiento sancionador?', a: 'Entre otras, conocer los hechos que se le atribuyen, ser escuchado, presentar pruebas y recurrir la sanción. Son garantías del debido proceso que la institución debe respetar.' },
    ],
  },
  {
    id: 'civil', roman: 'IV', short: 'Civil', name: 'Derecho civil', diagram: 'civil',
    form: 'Dos volúmenes', formText: 'Acuerdos y relaciones entre particulares.',
    lead: 'Contratos, obligaciones, bienes, daños y conflictos entre particulares, por la vía negociada o la judicial.',
    summary: 'Contratos, incumplimientos, obligaciones y deudas, responsabilidad civil, litigios, propiedad, arrendamientos y sucesiones.',
    about: [
      'El Derecho civil regula las relaciones entre particulares: los contratos, las obligaciones, la propiedad, la responsabilidad por daños y las sucesiones. Su base es el Código Civil, y los procesos judiciales se tramitan conforme al Código Orgánico General de Procesos (COGEP).',
      'Muchos conflictos civiles pueden evitarse con un buen contrato o resolverse con una negociación o una mediación. Cuando no es posible, el despacho prepara el proceso judicial que corresponda.',
    ],
    norms: ['Código Civil', 'Código Orgánico General de Procesos (COGEP)', 'Ley de Arbitraje y Mediación', 'Ley de Inquilinato'],
    services: [
      { t: 'Redacción y revisión de contratos', d: 'Compraventas, promesas, arrendamientos, prestación de servicios y otros contratos entre particulares.' },
      { t: 'Incumplimientos contractuales', d: 'Análisis del contrato, requerimientos y reclamaciones de cumplimiento, resolución o indemnización.' },
      { t: 'Obligaciones y deudas', d: 'Cobro de deudas y defensa frente a reclamaciones, incluidos los procedimientos ejecutivo y monitorio cuando proceden.' },
      { t: 'Responsabilidad civil', d: 'Análisis de la responsabilidad por daños derivados de un contrato o de un hecho ajeno a él.' },
      { t: 'Reclamaciones de daños y perjuicios', d: 'Reclamación o defensa frente a la indemnización de los daños sufridos.' },
      { t: 'Litigios civiles', d: 'Representación en procesos ordinarios y sumarios, desde la demanda hasta la ejecución de la sentencia.' },
      { t: 'Propiedad y posesión', d: 'Conflictos sobre dominio, posesión, linderos y servidumbres, y acciones para proteger un inmueble.' },
      { t: 'Arrendamientos', d: 'Contratos de arrendamiento, cobro de cánones, terminación del contrato y desocupación del inmueble.' },
      { t: 'Asuntos sucesorios', d: 'Testamentos, posesión efectiva, partición de herencias y conflictos entre herederos.' },
    ],
    servicesNote: 'Los asuntos sucesorios se incluirán solo si el despacho confirma que forman parte de sus servicios.',
    situations: [
      'La otra parte no ha cumplido un contrato que firmó con usted.',
      'Le deben dinero y no consigue cobrarlo.',
      'Va a firmar un contrato importante y quiere revisarlo antes.',
      'Tiene un conflicto con un vecino por linderos o por el uso de un inmueble.',
      'Su inquilino no paga o no desocupa el inmueble.',
      'Ha fallecido un familiar y deben repartirse sus bienes.',
    ],
    approach: [
      { t: 'Analizar documentos y pruebas', d: 'Contratos, pagos, comunicaciones: se ordena lo que existe y lo que falta.' },
      { t: 'Buscar el acuerdo', d: 'Requerimiento, negociación o mediación, cuando pueden resolver el conflicto.' },
      { t: 'Proceso judicial', d: 'Si no hay acuerdo, se prepara la demanda o la defensa por la vía procesal adecuada.' },
      { t: 'Ejecución', d: 'Seguimiento hasta que lo decidido o lo acordado se cumpla.' },
    ],
    stagesTitle: 'Recorrido habitual de un conflicto civil',
    stages: [
      { t: 'Revisión y requerimiento', d: 'Se estudian los documentos y se reclama formalmente a la otra parte.' },
      { t: 'Negociación o mediación', d: 'Se intenta un acuerdo con valor jurídico.' },
      { t: 'Demanda y contestación', d: 'Si no hay acuerdo, se presenta la demanda o se contesta la recibida.' },
      { t: 'Audiencias', d: 'En el procedimiento ordinario, audiencia preliminar y audiencia de juicio; en el sumario, audiencia única.' },
      { t: 'Sentencia y recursos', d: 'La sentencia puede impugnarse por las vías que prevé la ley.' },
      { t: 'Ejecución', d: 'Se exige el cumplimiento de lo resuelto.' },
    ],
    stagesNote: 'El COGEP prevé distintos procedimientos (ordinario, sumario, ejecutivo y monitorio, entre otros). El adecuado depende del asunto.',
    faq: [
      { q: '¿Puede resolverse un conflicto sin juicio?', a: 'Sí, en muchos casos. La negociación directa y la mediación permiten llegar a acuerdos. El acta de mediación con acuerdo tiene efectos de sentencia ejecutoriada.' },
      { q: '¿Prescriben las deudas?', a: 'Sí. El Código Civil fija plazos de prescripción para las acciones, que varían según el tipo de obligación y de documento. Por eso conviene no dejar pasar el tiempo.' },
      { q: '¿Qué documentos conviene conservar?', a: 'Contratos, facturas, recibos, comunicaciones, incluidos correos y mensajes, y cualquier prueba de pagos o entregas.' },
      { q: '¿Cuánto dura un juicio civil?', a: 'Depende del procedimiento aplicable, de la complejidad del caso y de la carga del juzgado. Se estima al estudiar cada asunto.' },
    ],
  },
  {
    id: 'corporativo', roman: 'V', short: 'Corporativo', name: 'Derecho corporativo y empresarial', diagram: 'corporativo',
    form: 'El módulo', formText: 'Estructuras que crecen pieza a pieza.',
    lead: 'Asesoramiento jurídico a empresas y emprendedores: sociedades, contratos mercantiles, gobierno corporativo y cumplimiento.',
    summary: 'Constitución y reformas de sociedades, contratos mercantiles, conflictos entre socios, gobierno corporativo y cumplimiento normativo.',
    about: [
      'El Derecho corporativo y empresarial acompaña a la empresa durante toda su vida: su constitución, sus reformas, sus contratos, la relación entre socios y el cumplimiento de sus obligaciones legales. En Ecuador, las compañías se rigen principalmente por la Ley de Compañías y están sometidas al control de la Superintendencia de Compañías, Valores y Seguros.',
      'Un asesoramiento preventivo y constante suele ser más eficaz, y más económico, que resolver los conflictos cuando ya han surgido.',
    ],
    norms: ['Ley de Compañías', 'Código de Comercio', 'Ley Orgánica de Emprendimiento e Innovación', 'Ley Orgánica de Protección de Datos Personales (LOPDP)', 'Normativa de la Superintendencia de Compañías, Valores y Seguros'],
    services: [
      { t: 'Constitución de sociedades', d: 'Elección del tipo societario, como la compañía limitada, la sociedad anónima o la sociedad por acciones simplificada, redacción de estatutos y trámite de constitución.' },
      { t: 'Reformas estatutarias', d: 'Aumentos o disminuciones de capital y cambios de objeto, domicilio o denominación.' },
      { t: 'Modificaciones societarias', d: 'Transformación, fusión, escisión, disolución y liquidación de compañías.' },
      { t: 'Contratos mercantiles', d: 'Distribución, suministro, prestación de servicios, confidencialidad y otros contratos de la actividad empresarial.' },
      { t: 'Asesoramiento societario', d: 'Juntas generales, actas, nombramientos, libros sociales y obligaciones ante la Superintendencia.' },
      { t: 'Conflictos entre socios', d: 'Prevención mediante acuerdos entre socios y gestión de desacuerdos, impugnaciones y salidas de la sociedad.' },
      { t: 'Gobierno corporativo', d: 'Reglas de administración, órganos de decisión y responsabilidad de los administradores.' },
      { t: 'Operaciones empresariales', d: 'Compraventa de acciones o participaciones, revisión legal previa e incorporación de inversores.' },
      { t: 'Cumplimiento normativo', d: 'Obligaciones legales de la actividad, incluida la protección de datos personales.' },
      { t: 'Asesoramiento jurídico recurrente', d: 'Acompañamiento continuo, con condiciones adaptadas a cada empresa.' },
    ],
    situations: [
      'Va a emprender y no sabe qué tipo de sociedad le conviene.',
      'Su empresa necesita aumentar el capital o incorporar a un nuevo socio.',
      'Hay un desacuerdo entre socios sobre la gestión de la compañía.',
      'Debe firmar un contrato relevante con un cliente o un proveedor.',
      'Su empresa trata datos personales de clientes o empleados.',
      'Busca un asesor jurídico estable para las decisiones del día a día.',
    ],
    approach: [
      { t: 'Diagnóstico', d: 'Se conoce la empresa, su actividad, sus socios y sus objetivos.' },
      { t: 'Estructura y documentos', d: 'Se propone la forma jurídica, los estatutos o los contratos adecuados.' },
      { t: 'Trámite', d: 'Se gestionan las inscripciones y los trámites ante las entidades competentes.' },
      { t: 'Acompañamiento', d: 'Seguimiento de las obligaciones y de las decisiones de la empresa.' },
    ],
    stagesTitle: 'Constitución de una compañía, paso a paso',
    stages: [
      { t: 'Proyecto y tipo societario', d: 'Se define la actividad, los socios, el capital y la forma jurídica.' },
      { t: 'Denominación', d: 'Se reserva el nombre de la compañía ante la Superintendencia.' },
      { t: 'Estatutos y aportes', d: 'Se redactan los estatutos y se definen las aportaciones de los socios.' },
      { t: 'Constitución e inscripción', d: 'Se otorga la constitución por la vía que corresponda y se inscribe.' },
      { t: 'RUC y obligaciones iniciales', d: 'Registro tributario y primeras obligaciones de la compañía.' },
      { t: 'Vida societaria', d: 'Juntas, informes y cumplimiento anual.' },
    ],
    stagesNote: 'Los requisitos y la vía de constitución varían según el tipo de compañía.',
    faq: [
      { q: '¿Qué tipo de sociedad me conviene?', a: 'Depende del número de socios, del capital, de los planes de inversión y de cómo quieran organizarse. Entre las formas más habituales están la compañía de responsabilidad limitada, la sociedad anónima y la sociedad por acciones simplificada (SAS).' },
      { q: '¿Se puede constituir una compañía por medios electrónicos?', a: 'Sí. La Superintendencia de Compañías, Valores y Seguros ofrece procesos de constitución electrónica para varios tipos de compañía. Los requisitos dependen de cada caso.' },
      { q: '¿Qué obligaciones anuales tiene una compañía?', a: 'Entre otras, celebrar la junta general ordinaria y presentar a la Superintendencia la información anual exigida. El despacho puede llevar un calendario de cumplimiento.' },
      { q: '¿Mi empresa debe cumplir la Ley de Protección de Datos Personales?', a: 'Si trata datos de clientes, empleados o proveedores, por lo general sí. La LOPDP establece obligaciones de información, seguridad y respeto de los derechos de los titulares de los datos.' },
    ],
  },
];

export const areaById = (id: string) => areas.find((a) => a.id === id)!;
export const isGuarantee = (s: Item | Guarantee): s is Guarantee => 'req' in s;
