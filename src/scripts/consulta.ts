// Formulario de consulta: preselección desde la URL, validación accesible y envío a Netlify Forms.
import { initHeader, initCommon } from './site';

initHeader();
document.fonts.ready.then(initCommon);

const form = document.querySelector<HTMLFormElement>('[data-form]')!;
const error = form.querySelector<HTMLElement>('[data-form-error]')!;
const submit = form.querySelector<HTMLButtonElement>('[data-submit]')!;

// ?area=penal y ?tipo=empresa preseleccionan las opciones
const q = new URLSearchParams(location.search);
const area = q.get('area');
if (area) form.querySelector<HTMLInputElement>(`[data-area-id="${CSS.escape(area)}"]`)?.click();
if (q.get('tipo') === 'empresa') form.querySelector<HTMLInputElement>('[data-tipo="empresa"]')?.click();

const labels: Record<string, string> = {
  modalidad: 'la modalidad', area: 'el área jurídica', tipo: 'quién consulta', nombre: 'su nombre',
  telefono: 'un teléfono', correo: 'un correo válido', privacidad: 'la aceptación de la información sobre privacidad',
};

// Progreso: cada paso se marca al completarse
const done: Record<string, () => boolean> = {
  modalidad: () => !!form.querySelector('[name="modalidad"]:checked'),
  area: () => !!form.querySelector('[name="area"]:checked'),
  tipo: () => !!form.querySelector('[name="tipo"]:checked'),
  disponibilidad: () => !!form.querySelector('[name="dias"]:checked') || (form.querySelector<HTMLInputElement>('[name="franja"]:checked')?.value ?? 'Indiferente') !== 'Indiferente',
  contacto: () => ['nombre', 'telefono'].every((n) => form.querySelector<HTMLInputElement>(`[name="${n}"]`)!.value.trim() !== ''),
};
const marks = form.querySelectorAll<HTMLElement>('[data-progress-step]');
const updateProgress = () => Object.values(done).forEach((ok, i) => marks[i]?.classList.toggle('is-done', ok()));
form.addEventListener('input', updateProgress);
form.addEventListener('change', updateProgress);
updateProgress();

const showError = (msg: string) => { error.textContent = msg; error.hidden = false; };

form.addEventListener('submit', async (e) => {
  e.preventDefault();
  error.hidden = true;
  form.querySelectorAll('[aria-invalid]').forEach((el) => el.removeAttribute('aria-invalid'));
  const invalid = Array.from(form.elements).filter((el): el is HTMLInputElement => el instanceof HTMLInputElement && !el.checkValidity());
  if (invalid.length) {
    const names = [...new Set(invalid.map((el) => el.name))];
    invalid.forEach((el) => el.setAttribute('aria-invalid', 'true'));
    showError(`Falta indicar ${new Intl.ListFormat('es', { type: 'conjunction' }).format(names.map((n) => labels[n] ?? n))}.`);
    invalid[0].focus();
    return;
  }
  submit.disabled = true;
  submit.textContent = 'Enviando…';
  try {
    const body = new URLSearchParams(new FormData(form) as unknown as Record<string, string>).toString();
    const res = await fetch('/', { method: 'POST', headers: { 'Content-Type': 'application/x-www-form-urlencoded' }, body });
    if (!res.ok) throw new Error(String(res.status));
    // Resumen para la página de confirmación: solo en esta pestaña, nunca sale del navegador
    const fd = new FormData(form);
    const resumen = {
      Modalidad: fd.get('modalidad'), 'Área': fd.get('area'), Consulta: fd.get('tipo') === 'Empresa' ? 'Para una empresa' : 'Personal',
      Disponibilidad: [fd.getAll('dias').join(', ') || 'Cualquier día', fd.get('franja')].join(' · '),
      Contacto: [fd.get('medio'), fd.get('medio') === 'Correo' && fd.get('correo') ? fd.get('correo') : fd.get('telefono')].join(' · '),
    };
    try { sessionStorage.setItem('consulta-resumen', JSON.stringify(resumen)); } catch { /* sin almacenamiento: no pasa nada */ }
    location.assign(form.action);
  } catch {
    showError('No se pudo enviar la solicitud. Inténtelo de nuevo en unos minutos.');
    submit.disabled = false;
    submit.textContent = 'Enviar solicitud';
  }
});
