// ABOGADOS DEL DESPACHO
// Rellenar solo con datos reales y verificables. Todo lo que esté vacío NO se publica:
// la web lo oculta y muestra la sección completa en cuanto tenga contenido.
// En `npm run dev` y en la versión de revisión, cada hueco aparece marcado como [POR COMPLETAR].
//
// Fotos: vertical 4:5, mínimo 1200×1500 px, en /public/equipo/ (p. ej. '/equipo/darwin.webp').
// Nunca usar fotos de banco de imágenes ni imágenes generadas que simulen a los abogados.

export type Degree = { title: string; institution: string; year?: string; note?: string };
export type Role = { position: string; organization: string; period?: string; note?: string };
export type Publication = { title: string; venue?: string; year?: string; url?: string };
export type Recognition = { title: string; organization: string; year?: string; url?: string };

export type Lawyer = {
  slug: string;              // dirección de su página: /abogados/<slug>/
  name: string;              // nombre completo
  role: string;              // cargo dentro del despacho
  initials: string;          // para la composición neutra mientras no hay foto
  photo?: string;            // retrato individual
  photoWork?: string;        // segunda foto, trabajando (opcional)
  headline?: string;         // una frase profesional (p. ej. «Litigación penal y constitucional»)
  bio: string[];             // biografía, en párrafos
  areas: string[];           // ids de las áreas que dirige: 'penal', 'constitucional', 'administrativo', 'civil', 'corporativo'
  degrees: Degree[];         // formación universitaria (grado)
  postgraduate: Degree[];    // másteres, especialidades y doctorados
  specializations: string[]; // cursos, diplomados y certificaciones relevantes
  career: Role[];            // trayectoria profesional
  institutional: Role[];     // experiencia en instituciones públicas o privadas
  litigation: string[];      // experiencia en litigios, descrita sin datos de clientes
  publications: Publication[];
  academic: Role[];          // docencia, ponencias y participaciones académicas
  recognitions: Recognition[]; // solo reconocimientos verificables
  languages: string[];
  registration?: string;     // número de matrícula profesional, si el abogado quiere publicarlo
};

import { DEMO } from '../lib/pending';
import { demoTeam, demoTeamPhoto } from './demo';

const empty = { bio: [], areas: [], degrees: [], postgraduate: [], specializations: [], career: [], institutional: [], litigation: [], publications: [], academic: [], recognitions: [], languages: [] };

const realTeam: Lawyer[] = [
  { ...empty, slug: 'darwin-perez-coello', name: 'Darwin Rolando Pérez Coello', role: 'Abogado', initials: 'DP' },
  // Apellido de Sandy pendiente: al confirmarlo, completar `name` y cambiar `slug`.
  { ...empty, slug: 'sandy', name: 'Sandy', role: 'Abogada', initials: 'S' },
];

// Fotografía conjunta de los dos abogados (horizontal 16:9 o 3:2). Vacío = no se muestra.
const realTeamPhoto: { src: string; alt: string } | undefined = undefined;

// En la versión demo se usan los datos ficticios de demo.ts
export const team: Lawyer[] = DEMO ? demoTeam : realTeam;
export const teamPhoto = DEMO ? demoTeamPhoto : realTeamPhoto;

export const lawyerBySlug = (slug: string) => team.find((l) => l.slug === slug);
export const lawyersForArea = (areaId: string) => team.filter((l) => l.areas.includes(areaId));
