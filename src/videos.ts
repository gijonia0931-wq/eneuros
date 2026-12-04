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
    slug: 'manuel-precio-vivienda',
    titulo: 'Tu piso cuesta 24.000 € más que hace un año',
    descripcion: 'El INE confirma que la vivienda subió un 11,9 % en el tercer trimestre de 2026 (usada +12,1 %, nueva +10,4 %). Con un piso de 200.000 € de hace un año: unos 7.000 € más de ahorro antes de firmar y casi 92 € más de hipoteca al mes.',
    fecha: '2026-12-04',
    segundos: 50,
    paginas: ['/actualidad/', '/actualidad/precio-vivienda-tercer-trimestre-2026/', '/actualidad/precio-vivienda-alquiler-municipios/', '/actualidad/compraventa-viviendas-septiembre-2026/', '/calculadoras/hipoteca/', '/guias/gastos-de-comprar-una-vivienda/', '/guias/como-se-calcula-la-cuota-de-la-hipoteca/'],
  },
  {
    slug: 'manuel-irpf-caseros-alquiler',
    titulo: '¿Tu casero te baja el alquiler? Hacienda le premia',
    descripcion: 'Desde el 1 de diciembre de 2026, el casero que baja la renta más de un 5 % al renovar con el mismo inquilino no paga IRPF por ese alquiler. Si la mantiene tributa por la mitad y si la sube más de un 20 %, la reducción cae al 15 %. Ejemplo en euros con un piso de 900 €.',
    fecha: '2026-12-03',
    segundos: 54,
    paginas: ['/actualidad/', '/actualidad/reduccion-irpf-caseros-bajar-alquiler/', '/actualidad/deduccion-alquiler-irpf-inquilinos/', '/actualidad/decretos-vivienda-convalidacion/', '/guias/actualizar-alquiler-ipc/', '/guias/cuanto-alquiler-puedo-pagar/', '/calculadoras/alquiler-ipc/'],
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
