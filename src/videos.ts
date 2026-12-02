// Vídeos cortos de Manuel (Reels / TikTok / Shorts) que se muestran dentro de la web.
// Archivos en public/videos/<slug>.mp4 (comprimido a 720x1280, unos 2-3 MB) y <slug>.jpg (portada).
// `paginas`: rutas donde aparece el vídeo. Para añadir uno nuevo basta con subir los dos archivos y añadir una entrada aquí.
export interface Reel {
  slug: string;
  titulo: string;
  descripcion: string;
  fecha: string; // AAAA-MM-DD
  segundos: number;
  paginas: string[];
}

export const REELS: Reel[] = [
  {
    slug: 'manuel-factura-luz',
    titulo: '¿Por qué tu luz es tan cara?',
    descripcion: 'Manuel descubre por qué su factura de la luz cambia tanto: con la tarifa regulada (PVPC) el precio cambia cada hora, y poner la lavadora a otra hora se nota.',
    fecha: '2026-11-30',
    segundos: 50,
    paginas: ['/datos/precio-luz-hoy/', '/calculadoras/factura-luz/', '/guias/como-leer-la-factura-de-la-luz/', '/guias/tramos-horarios-luz/', '/guias/pvpc-o-mercado-libre/'],
  },
  {
    slug: 'manuel-hipoteca-euribor',
    titulo: '¿Por qué sube tu hipoteca?',
    descripcion: 'A Manuel le sube la cuota de la hipoteca variable unos 86 € al mes. La culpa es del Euríbor: qué es, cómo se revisa la cuota y la diferencia entre hipoteca fija y variable.',
    fecha: '2026-11-24',
    segundos: 57,
    paginas: ['/calculadoras/hipoteca/', '/actualidad/euribor-noviembre-2026/', '/actualidad/euribor-octubre-2026/', '/guias/que-es-el-euribor/', '/guias/hipoteca-fija-variable-o-mixta/'],
  },
  {
    slug: 'manuel-ipc-pensiones-2027',
    titulo: '¿Cuánto sube tu pensión en 2027?',
    descripcion: 'El IPC de noviembre baja al 4,1 % y deja casi cerrada la subida de las pensiones de 2027: un 3,5 %. Manuel y su padre lo echan en euros.',
    fecha: '2026-11-27',
    segundos: 58,
    paginas: ['/actualidad/ipc-noviembre-2026/', '/actualidad/revalorizacion-pensiones-2027/', '/actualidad/subida-pensiones-2027/'],
  },
  {
    slug: 'manuel-paro-noviembre',
    titulo: 'El paro baja, pero se pierden 11.035 empleos',
    descripcion: 'En noviembre el paro bajó en 4.234 personas, pero la Seguridad Social perdió 11.035 afiliados por el fin de la temporada en la hostelería. Qué revisar si se te acaba el contrato: finiquito y prestación por desempleo.',
    fecha: '2026-12-02',
    segundos: 47,
    paginas: ['/actualidad/', '/actualidad/paro-noviembre-2026/', '/actualidad/paro-octubre-2026/', '/guias/fondo-de-emergencia/', '/guias/pagas-extra-prorrateadas/'],
  },
  {
    slug: 'manuel-nuevo-gobierno',
    titulo: 'Nuevo gobierno: ¿qué pasa con tu dinero?',
    descripcion: 'Tras las elecciones del 29 de noviembre, qué puede cambiar en el IRPF, la vivienda y la luz, y por qué de momento son solo promesas: nada cambia hasta que sale en el BOE.',
    fecha: '2026-11-30',
    segundos: 49,
    paginas: ['/actualidad/'],
  },
];

export const reelsDe = (ruta: string) => REELS.filter((r) => r.paginas.includes(ruta));
