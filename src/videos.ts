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
    slug: 'manuel-bono-social-luz',
    titulo: '¿Te toca el bono social de la luz? Hasta un 57,5 % de descuento',
    descripcion: 'El bono social eléctrico descuenta un 42,5 % de la factura a los consumidores vulnerables y un 57,5 % a los vulnerables severos, al menos hasta el 31 de enero de 2027. Lo pueden pedir las familias numerosas, quien cobra el Ingreso Mínimo Vital, los pensionistas con la pensión mínima y los hogares con poca renta (hasta 12.600 € una persona sola o 23.520 € una pareja con dos hijos). Con 60 € al mes de factura con descuento, te ahorras 25,50 € al mes, unos 300 € al año. Solo con PVPC y una comercializadora de referencia.',
    fecha: '2026-12-23',
    segundos: 57,
    paginas: ['/guias/', '/guias/bono-social-electrico/', '/guias/pvpc-o-mercado-libre/', '/guias/como-leer-la-factura-de-la-luz/', '/actualidad/prorroga-rebaja-carburantes-enero-2027/', '/calculadoras/factura-luz/'],
  },
  {
    slug: 'manuel-prorroga-rebaja-gasolina',
    titulo: '¿Sube la gasolina el 1 de enero? La rebaja se prorroga, pero baja a 15 céntimos',
    descripcion: 'El Gobierno prorroga hasta el 31 de enero de 2027 la rebaja del impuesto de los carburantes: 15 céntimos por litro en la gasolina (antes 20) y 20 en el diésel. Con el IVA, la gasolina sube unos 6 céntimos el litro, unos 3 € más por depósito de 50 litros; el diésel no cambia. Sin la prórroga habría sido 9 € y 12 € más por depósito. El bono social eléctrico sigue en el 42,5 % y el 57,5 % y no se puede cortar la luz a hogares vulnerables.',
    fecha: '2026-12-22',
    segundos: 53,
    paginas: ['/actualidad/', '/actualidad/prorroga-rebaja-carburantes-enero-2027/', '/actualidad/fin-rebaja-carburantes-enero-2027/', '/actualidad/precio-carburantes-noviembre-2026/', '/guias/pvpc-o-mercado-libre/', '/datos/'],
  },
  {
    slug: 'manuel-plan-de-pensiones',
    titulo: '¿Cuánto te ahorra un plan de pensiones?',
    descripcion: 'Puedes aportar hasta 1.500 € al año (hasta 10.000 € si tu empresa aporta a un plan de empleo) y se resta de tu base del IRPF: con un tipo marginal del 30 %, 1.500 € te ahorran 450 € en la renta. Pero al sacarlo tributa como un sueldo, el dinero queda bloqueado hasta la jubilación (o 10 años, paro de larga duración o enfermedad grave) y compensa si lo sacas poco a poco y con comisiones bajas.',
    fecha: '2026-12-21',
    segundos: 56,
    paginas: ['/guias/', '/guias/plan-de-pensiones/', '/actualidad/pagar-menos-irpf-antes-31-diciembre-2026/', '/guias/tramos-irpf/', '/guias/interes-compuesto/', '/calculadoras/interes-compuesto/'],
  },
  {
    slug: 'manuel-loteria-navidad-hacienda',
    titulo: '¿Cuánto te quita Hacienda del Gordo de Navidad?',
    descripcion: 'Hacienda deja libres los primeros 40.000 € de cada décimo y se queda el 20 % del resto. Del Gordo (400.000 € al décimo) se lleva 72.000 € y te llegan 328.000 €; del segundo, 108.000 €, y del tercero, 48.000 €. Del cuarto premio para abajo no pagas nada. Un décimo compartido entre cuatro: 82.000 € para cada uno, identificando a todos al cobrar.',
    fecha: '2026-12-20',
    segundos: 51,
    paginas: ['/actualidad/', '/actualidad/loteria-navidad-2026-cuanto-se-queda-hacienda/', '/actualidad/pagar-menos-irpf-antes-31-diciembre-2026/', '/guias/tramos-irpf/', '/guias/depositos-y-cuentas-remuneradas/', '/calculadoras/interes-compuesto/'],
  },
  {
    slug: 'manuel-fin-rebaja-gasolina',
    titulo: '¿Sube la gasolina el 1 de enero? Se acaba la rebaja de 20 céntimos',
    descripcion: 'La rebaja de 20 céntimos por litro en el Impuesto sobre Hidrocarburos termina el 31 de diciembre de 2026. Si no se prorroga, con el IVA el litro sube unos 24 céntimos: la gasolina pasaría de 1,44 € a casi 1,69 €, un depósito de 50 litros costaría 12 € más y quien llena dos al mes pagaría unos 290 € más al año. El Gobierno en funciones prevé alargarla en enero, pero aún no hay nada en el BOE.',
    fecha: '2026-12-19',
    segundos: 53,
    paginas: ['/actualidad/', '/actualidad/fin-rebaja-carburantes-enero-2027/', '/actualidad/rebajas-fiscales-energia-coste-2026/', '/actualidad/precio-carburantes-noviembre-2026/', '/datos/'],
  },
  {
    slug: 'manuel-duracion-alquiler',
    titulo: '¿Te pueden echar del piso al año? Cuánto dura un alquiler',
    descripcion: 'Si es tu vivienda habitual, el contrato de alquiler se renueva solo cada año hasta los 5 años (7 si el casero es una empresa) y, si nadie avisa, hasta 3 años más: el casero tiene que avisar con 4 meses y tú con 2. Puedes irte desde el sexto mes avisando con 30 días; solo pagas indemnización si el contrato la pacta (con 850 € y año y medio por delante, 1.275 €).',
    fecha: '2026-12-18',
    segundos: 54,
    paginas: ['/guias/', '/guias/duracion-contrato-alquiler/', '/guias/fianza-del-alquiler/', '/guias/actualizar-alquiler-ipc/', '/guias/cuanto-alquiler-puedo-pagar/', '/actualidad/decretos-vivienda-convalidacion/', '/actualidad/indemnizacion-no-renovar-alquiler/', '/calculadoras/alquiler-ipc/'],
  },
  {
    slug: 'manuel-bce-sube-tipos',
    titulo: 'El BCE sube los tipos al 2,75 %: qué pasa con tu hipoteca',
    descripcion: 'El Banco Central Europeo sube los tipos 0,25 puntos el 17 de diciembre de 2026, la tercera subida del año, por la inflación de la energía. El euríbor ya lo esperaba y está en el 3,3 %: con 150.000 € a 25 años, la cuota es unos 90 € más alta que hace un año, y cada cuarto de punto más son otros 21 € al mes. A cambio, depósitos y letras del Tesoro deberían pagar algo más.',
    fecha: '2026-12-17',
    segundos: 51,
    paginas: ['/actualidad/', '/actualidad/bce-tipos-diciembre-2026/', '/actualidad/euribor-noviembre-2026/', '/actualidad/bce-tipos-octubre-2026/', '/guias/que-es-el-euribor/', '/guias/como-se-calcula-la-cuota-de-la-hipoteca/', '/guias/hipoteca-fija-variable-o-mixta/', '/guias/depositos-y-cuentas-remuneradas/', '/calculadoras/hipoteca/'],
  },
  {
    slug: 'manuel-cuanto-se-cobra-paro',
    titulo: '¿Cuánto se cobra de paro? El cálculo en un minuto',
    descripcion: 'El SEPE hace la media de tu base de cotización de los últimos 6 meses y paga el 70 % el primer medio año y el 60 % después, con topes de 2026: máximo 1.225 € sin hijos, 1.400 € con uno y 1.575 € con dos o más, y mínimo 560 €. Con una base de 1.800 €, 1.225 € seis meses y luego 1.080 €. Dura de 4 meses a 2 años y hay que pedirlo en 15 días hábiles.',
    fecha: '2026-12-16',
    segundos: 55,
    paginas: ['/guias/', '/guias/cuanto-se-cobra-de-paro/', '/actualidad/paro-noviembre-2026/', '/guias/sueldo-bruto-a-neto/', '/guias/fondo-de-emergencia/', '/guias/pagas-extra-prorrateadas/', '/calculadoras/sueldo-neto/'],
  },
  {
    slug: 'manuel-irav-noviembre',
    titulo: '¿Cuánto te pueden subir el alquiler? Máximo un 2 %',
    descripcion: 'El INE rebaja el IPC de noviembre de 2026 al 4 % y el índice de alquileres (IRAV) baja al 2,32 %, pero manda el tope del 2 % hasta finales de 2027: sin tu acuerdo, el casero no puede subirte más, aunque tu contrato diga IPC. En un alquiler de 900 €, 18 € más al mes (con el IPC serían 36). Y las pensiones suben un 3,5 % en enero.',
    fecha: '2026-12-15',
    segundos: 52,
    paginas: ['/actualidad/', '/actualidad/irav-noviembre-2026/', '/actualidad/irav-octubre-2026/', '/actualidad/ipc-noviembre-2026/', '/actualidad/decretos-vivienda-convalidacion/', '/guias/actualizar-alquiler-ipc/', '/guias/que-es-el-ipc/', '/calculadoras/alquiler-ipc/'],
  },
  {
    slug: 'manuel-renta-antes-31-diciembre',
    titulo: 'Paga menos en la renta: 3 trucos antes del 31 de diciembre',
    descripcion: 'Lo que hagas antes del 31 de diciembre de 2026 cuenta en la renta que presentarás en 2027. Plan de pensiones (hasta 1.500 €, unos 450 € de ahorro con base de 20.000 a 35.000 €), donativos (donar 250 € cuesta 50 €) y coche eléctrico, placas solares u obras de eficiencia (del 10 al 40 %). Y por qué no conviene comprar nada solo por la deducción.',
    fecha: '2026-12-14',
    segundos: 55,
    paginas: ['/actualidad/', '/actualidad/pagar-menos-irpf-antes-31-diciembre-2026/', '/actualidad/deduccion-alquiler-irpf-inquilinos/', '/guias/tramos-irpf/', '/guias/retenciones-irpf-nomina/', '/guias/amortizar-hipoteca-cuota-o-plazo/', '/calculadoras/sueldo-neto/'],
  },
  {
    slug: 'manuel-ciberestafas-bancos',
    titulo: '¿Te roban con un SMS falso? El banco debe devolvértelo al día siguiente',
    descripcion: 'La justicia europea (TJUE, asunto C-70/25) obliga al banco a devolver el dinero de una operación no autorizada como tarde al final del día hábil siguiente, aunque alegue negligencia grave. Asufin denuncia que siete bancos no lo cumplen. Ejemplo con 3.000 € y los pasos para reclamar: banco, denuncia, reclamación por escrito y Banco de España.',
    fecha: '2026-12-11',
    segundos: 57,
    paginas: ['/actualidad/', '/actualidad/ciberestafas-bancos-devolver-dinero/', '/guias/fondo-de-emergencia/', '/guias/depositos-y-cuentas-remuneradas/'],
  },
  {
    slug: 'manuel-ingreso-minimo-vital',
    titulo: '32.000 hogares pierden el ingreso mínimo vital en un mes',
    descripcion: 'En noviembre de 2026 el ingreso mínimo vital llega a 879.214 hogares (2,71 millones de personas), pero hay 32.060 hogares menos que en octubre por las revisiones de ingresos. Cuánto se cobra (733,60 € al mes una persona sola) y el complemento por hijo, que se cobra aunque no tengas el IMV.',
    fecha: '2026-12-10',
    segundos: 55,
    paginas: ['/actualidad/', '/actualidad/ingreso-minimo-vital-noviembre-2026/', '/guias/fondo-de-emergencia/', '/guias/regla-50-30-20/', '/guias/tramos-irpf/', '/calculadoras/sueldo-neto/'],
  },
  {
    slug: 'manuel-sueldos-precios',
    titulo: 'Tu sueldo sube menos que los precios',
    descripcion: 'El INE confirma que el salario por hora subió un 2,8 % en el tercer trimestre de 2026, la menor subida en un año, mientras el IPC estaba entre el 4,3 % y el 4,9 %. Con 2.000 € netos faltan unos 34 € al mes para no perder poder adquisitivo.',
    fecha: '2026-12-09',
    segundos: 44,
    paginas: ['/actualidad/', '/actualidad/coste-laboral-tercer-trimestre-2026/', '/actualidad/ipc-noviembre-2026/', '/calculadoras/sueldo-neto/', '/guias/sueldo-bruto-a-neto/', '/guias/que-es-el-ipc/', '/guias/regla-50-30-20/'],
  },
  {
    slug: 'manuel-rebaja-gasolina',
    titulo: '¿Se acaba la rebaja de la gasolina?',
    descripcion: 'Las rebajas de impuestos a la energía han costado 3.473 millones de marzo a octubre, casi tres cuartas partes en carburantes. La rebaja de 20 céntimos ahorra unos 13 € por depósito de 55 litros y está garantizada hasta el 31 de diciembre; para enero no hay nada decidido.',
    fecha: '2026-12-08',
    segundos: 42,
    paginas: ['/actualidad/', '/actualidad/rebajas-fiscales-energia-coste-2026/', '/actualidad/precio-carburantes-noviembre-2026/'],
  },
  {
    slug: 'manuel-factura-luz-noviembre',
    titulo: 'Tu luz cuesta 34 € más que hace un año',
    descripcion: 'El recibo PVPC del usuario medio llegó a 114,95 € en noviembre de 2026, según Facua: 34 € más que hace un año (+42 %) y el más caro desde 2022. Por qué sube, por qué el IVA sigue en el 21 % y cuánto ahorras llevando la lavadora a las horas valle.',
    fecha: '2026-12-07',
    segundos: 44,
    paginas: ['/actualidad/', '/actualidad/factura-luz-noviembre-2026/', '/actualidad/factura-luz-octubre-2026/', '/datos/precio-luz-hoy/', '/calculadoras/factura-luz/', '/guias/tramos-horarios-luz/', '/guias/como-leer-la-factura-de-la-luz/'],
  },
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
    paginas: ['/actualidad/ipc-noviembre-2026/', '/actualidad/revalorizacion-pensiones-2027/'],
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
