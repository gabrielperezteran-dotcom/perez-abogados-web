// DATOS FICTICIOS PARA LA VERSIÓN DEMO. Nada de esto es real ni se publica en la web del despacho.
// Sirve solo para enseñar cómo quedará la web terminada. Fotos: Pexels (licencia libre), personas
// que NO son los abogados del despacho. Al tener los datos reales, se rellenan en team.ts.
import type { Lawyer } from './team';
import type { Figure } from './trust';

export const demoFigures: Figure[] = [
  { value: 25, prefix: '+', label: 'años de ejercicio ante tribunales' },
  { value: 600, prefix: '+', label: 'asuntos dirigidos' },
  { value: 120, prefix: '+', label: 'acciones constitucionales' },
  { value: 3, label: 'posgrados en Derecho' },
];

const px = (id: number, w = 1400) => `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=${w}`;

export const demoTeam: Lawyer[] = [
  {
    slug: 'darwin-perez-coello', name: 'Darwin Rolando Pérez Coello', role: 'Socio fundador', initials: 'DP',
    photo: px(15552009),
    headline: 'Litigación penal y constitucional',
    bio: [
      'Abogado litigante con más de veinte años de ejercicio ante tribunales penales y constitucionales del Ecuador. Fundó el despacho para ofrecer una defensa técnica, cercana y explicada con claridad.',
      'Ha dirigido defensas en todas las etapas del proceso penal, desde la investigación previa hasta la casación, y acciones de protección y hábeas corpus ante jueces constitucionales y la Corte Constitucional.',
      'Combina el ejercicio profesional con la docencia en litigación oral y la publicación de análisis sobre garantías del debido proceso.',
    ],
    areas: ['penal', 'constitucional', 'administrativo'],
    degrees: [{ title: 'Abogado de los Tribunales y Juzgados de la República', institution: 'Universidad de Guayaquil', year: '1999' }],
    postgraduate: [
      { title: 'Magíster en Derecho Constitucional', institution: 'Universidad Andina Simón Bolívar, Sede Ecuador', year: '2009' },
      { title: 'Especialista en Derecho Penal', institution: 'Universidad Católica de Santiago de Guayaquil', year: '2004' },
    ],
    specializations: ['Diplomado en Litigación Oral Penal', 'Curso de Técnicas de Litigación Constitucional', 'Programa de Argumentación Jurídica'],
    career: [
      { position: 'Socio fundador', organization: 'Pérez Abogados · Guayaquil', period: '2012 — hoy' },
      { position: 'Abogado asociado', organization: 'Estudio jurídico de litigación, Guayaquil', period: '2004 — 2012' },
      { position: 'Abogado junior', organization: 'Estudio jurídico, Guayaquil', period: '1999 — 2004' },
    ],
    institutional: [{ position: 'Asesor jurídico', organization: 'Institución pública provincial', period: '2001 — 2003', note: 'Procedimientos administrativos y contratación pública.' }],
    litigation: [
      'Defensa en procesos penales por delitos contra la propiedad, la administración pública y la integridad personal.',
      'Audiencias de calificación de flagrancia y revisión de medidas cautelares.',
      'Acciones de protección y hábeas corpus ante jueces de primer nivel y cortes provinciales.',
      'Acciones extraordinarias de protección ante la Corte Constitucional.',
    ],
    publications: [
      { title: 'La motivación de la prisión preventiva tras las reformas al COIP', venue: 'Revista jurídica (ejemplo)', year: '2024' },
      { title: 'Acción de protección y residualidad: un análisis práctico', venue: 'Revista de Derecho Constitucional (ejemplo)', year: '2021' },
    ],
    academic: [
      { position: 'Docente invitado de Litigación Oral', organization: 'Programa de posgrado en Derecho Penal', period: '2018 — hoy' },
      { position: 'Ponente', organization: 'Jornadas de Derecho Procesal Penal, Guayaquil', period: '2023' },
    ],
    recognitions: [{ title: 'Reconocimiento al ejercicio profesional', organization: 'Colegio de Abogados (ejemplo)', year: '2022' }],
    languages: ['Español', 'Inglés'],
  },
  {
    slug: 'sandy', name: 'Sandy Morales', role: 'Abogada asociada', initials: 'SM',
    photo: px(8730381),
    headline: 'Derecho civil y corporativo',
    bio: [
      'Abogada especializada en Derecho civil y empresarial. Asesora a personas y empresas en contratos, sociedades y conflictos patrimoniales, con un enfoque preventivo.',
      'Coordina el área corporativa del despacho: constitución y reforma de compañías, gobierno corporativo y cumplimiento en protección de datos personales. Es mediadora certificada.',
    ],
    areas: ['civil', 'corporativo'],
    degrees: [{ title: 'Abogada de los Tribunales y Juzgados de la República', institution: 'Universidad Católica de Santiago de Guayaquil', year: '2014' }],
    postgraduate: [{ title: 'Máster en Derecho Empresarial', institution: 'Universidad de Especialidades Espíritu Santo', year: '2018' }],
    specializations: ['Mediadora certificada', 'Programa en Protección de Datos Personales', 'Curso de Contratación Mercantil'],
    career: [
      { position: 'Abogada asociada', organization: 'Pérez Abogados · Guayaquil', period: '2016 — hoy' },
      { position: 'Asesora legal', organization: 'Empresa del sector comercial, Guayaquil', period: '2014 — 2016' },
    ],
    institutional: [],
    litigation: [
      'Procesos de cobro, incumplimiento contractual e indemnización de daños.',
      'Conflictos de arrendamiento y de propiedad inmobiliaria.',
      'Mediaciones en conflictos entre socios y entre particulares.',
    ],
    publications: [{ title: 'Protección de datos personales: primeros pasos para pymes', venue: 'Observatorio jurídico de Pérez Abogados', year: '2026' }],
    academic: [{ position: 'Ponente', organization: 'Foro de empresa familiar, Guayaquil', period: '2025' }],
    recognitions: [],
    languages: ['Español', 'Inglés', 'Francés (básico)'],
  },
];

export const demoTeamPhoto = { src: px(7876040, 2000), alt: 'Imagen de demostración: dos abogados revisan documentos sobre una mesa de trabajo' };
export const demoWhatsapp = '593000000000';
