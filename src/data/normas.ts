// Registro de normas citadas en la web, con enlace a su ficha en el catálogo oficial de normativa
// del Gobierno del Ecuador (gob.ec/regulaciones). Enlaces comprobados uno a uno el 10/12/2026.
// El texto con fuerza legal es el publicado en el Registro Oficial, con sus reformas posteriores.
// Si una norma no tiene enlace comprobado, se cita sin enlace (nunca se inventa una dirección).
export const NORMS_CHECKED = '10 de diciembre de 2026';
export const REGISTRO_OFICIAL = 'https://www.registroficial.gob.ec/';

export const norms: { match: RegExp; name: string; url: string }[] = [
  { match: /^Constituci[oó]n/i, name: 'Constitución de la República del Ecuador', url: 'https://www.gob.ec/regulaciones/constitucion-republica-ecuador' },
  { match: /\(COIP\)|Integral Penal/i, name: 'Código Orgánico Integral Penal', url: 'https://www.gob.ec/regulaciones/codigo-organico-integral-penal' },
  { match: /LOGJCC|Garant[ií]as Jurisdiccionales/i, name: 'Ley Orgánica de Garantías Jurisdiccionales y Control Constitucional', url: 'https://www.gob.ec/regulaciones/ley-organica-garantias-jurisdiccionales-control-constitucional' },
  { match: /\(COA\)|Org[aá]nico Administrativo/i, name: 'Código Orgánico Administrativo', url: 'https://www.gob.ec/regulaciones/codigo-organico-administrativo' },
  { match: /\(COGEP\)|General de Procesos/i, name: 'Código Orgánico General de Procesos', url: 'https://www.gob.ec/regulaciones/codigo-organico-general-procesos-0' },
  { match: /^C[oó]digo Civil/i, name: 'Código Civil', url: 'https://www.gob.ec/regulaciones/codigo-civil' },
  { match: /Arbitraje y Mediaci[oó]n/i, name: 'Ley de Arbitraje y Mediación', url: 'https://www.gob.ec/regulaciones/ley-arbitraje-mediacion' },
  { match: /Inquilinato/i, name: 'Ley de Inquilinato', url: 'https://www.gob.ec/regulaciones/ley-inquilinato' },
  { match: /^Ley de Compa[ñn][ií]as/i, name: 'Ley de Compañías', url: 'https://www.gob.ec/regulaciones/ley-companias' },
  { match: /^C[oó]digo de Comercio/i, name: 'Código de Comercio', url: 'https://www.gob.ec/regulaciones/codigo-comercio-0' },
  { match: /Emprendimiento e Innovaci[oó]n/i, name: 'Ley Orgánica de Emprendimiento e Innovación', url: 'https://www.gob.ec/regulaciones/ley-organica-emprendimiento-innovacion' },
  { match: /LOPDP|Protecci[oó]n de Datos Personales/i, name: 'Ley Orgánica de Protección de Datos Personales', url: 'https://www.gob.ec/regulaciones/ley-organica-proteccion-datos-personales-0' },
  // Sin enlace comprobado: LOSNCP y normativa de la Superintendencia de Compañías, Valores y Seguros.
];

export const normUrl = (text: string) => norms.find((n) => n.match.test(text))?.url;
