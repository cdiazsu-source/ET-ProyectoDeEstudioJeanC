// =====================================================================
// Datos del proyecto "Modelado de Datos - Banco de datos abiertos de
// Colombia para la docencia de la FCE" (UIFCE - UNAL, 2026-II)
// =====================================================================

export const project = {
  title: 'Modelado de Datos - Banco de datos abiertos de Colombia para la docencia de la FCE',
  short: 'Banco de Datos Abiertos FCE',
  period: '2026-II',
  institution: 'UIFCE · Unidad de Informática, Facultad de Ciencias Económicas',
  university: 'Universidad Nacional de Colombia',
  email: 'uniic_bog@unal.edu.co',
  phone: '3165000 Ext: 12301',
  progress: 55,
  purpose:
    'Construir una metodología organizada y reproducible para consultar, limpiar, modelar y analizar datos abiertos de Colombia (con fuentes internacionales complementarias cuando aportan valor), fortaleciendo la enseñanza de Power BI, Excel, Power Query y Python.',
  audience: ['Profesores', 'Estudiantes', 'Monitores'],
  tools: ['Power BI', 'Excel', 'Power Query', 'Python'],
  objectives: {
    general:
      'Desarrollar un conjunto integrado de recursos para el modelado y reporte de datos públicos colombianos, que fortalezca la enseñanza de herramientas de análisis y aporte al aprendizaje.',
    specific: [
      'Mapear y evaluar las fuentes de datos abiertos relacionadas con los temarios de la facultad.',
      'Sustentar conceptualmente el proyecto mediante una investigación de referencia sobre modelado de datos y DAX.',
      'Construir una librería funcional con las medidas DAX y los datos utilizados.',
      'Realizar las bases del microtaller donde se expliquen los resultados del proyecto.',
    ],
  },
}

export const team = [
  { name: 'Cesar Steven Diaz Suarez', role: 'Monitor Máster', initials: 'CD' },
  { name: 'Jean Carlos Baquero Garcia', role: 'Monitor Junior', initials: 'JB' },
]

export const cortes = [
  {
    id: 1,
    name: 'Corte 1',
    month: 'Agosto – Septiembre',
    progress: 100,
    status: 'Cumplido',
    asked: [
      'Mapeo de fuentes de datos abiertos de Colombia relevantes para la FCE (DANE, Banco de la República, datos.gov.co / MinCIT), con evaluación de calidad y vigencia.',
      'Investigación de referencia sobre modelado de datos y DAX (documentación y buenas prácticas) que sustentará la guía.',
      'Estructura propuesta: esquema de modelado estrella, categorías del banco de datasets, convención de nombres e índice de la guía.',
    ],
    criteria: ['Fuentes evaluadas por calidad y vigencia', 'Convención de nombres documentada', 'Índice de la guía aprobado'],
  },
  {
    id: 2,
    name: 'Corte 2',
    month: 'Septiembre – Octubre',
    progress: 100,
    status: 'Cumplido',
    asked: [
      'Guía autocontenida de modelado de datos y DAX: medidas, columnas calculadas y funciones de inteligencia de tiempo, con ejemplos reproducibles.',
      'Primeras 4–5 medidas DAX documentadas y probadas sobre un modelo de prueba.',
      '3–4 datasets curados (versión cruda + limpia + diccionario de datos + ficha de uso).',
    ],
    criteria: ['Ejemplos reproducibles', '5 medidas DAX con pruebas', 'Datasets con diccionario y ficha de uso'],
  },
  {
    id: 3,
    name: 'Corte 3',
    month: 'Octubre – Noviembre',
    progress: 60,
    status: 'En curso',
    asked: [
      '3 laboratorios prácticos: modelo estrella, seguridad a nivel de fila (RLS) y optimización de performance, cada uno con enunciado, solución y notas.',
      'Librería de 10 medidas DAX reutilizables para reportes financieros/comerciales, documentada.',
      'Banco de datasets ampliado, en camino a los 8–12 definidos en el Corte 1.',
    ],
    criteria: ['3 laboratorios con solución', '10 medidas DAX documentadas', '8–12 datasets en el banco'],
  },
  {
    id: 4,
    name: 'Corte 4',
    month: 'Noviembre – Diciembre',
    progress: 15,
    status: 'Pendiente',
    asked: [
      'Caso de estudio: dashboard ejecutivo que integre datos de ventas y finanzas.',
      'Microtaller "Dónde están los datos de Colombia y cómo usarlos" y socialización con los monitores instructores (diapositivas + guion + dictarlo).',
    ],
    criteria: ['Dashboard ejecutivo funcional', 'Diapositivas y guion del microtaller', 'Socialización realizada'],
  },
]

export const activities = [
  { name: 'Mapeo de fuentes de datos', pct: 100, state: 'Finalizada' },
  { name: 'Guía de modelado de datos y DAX', pct: 100, state: 'Finalizada' },
  { name: 'Medidas de la librería DAX', pct: 60, state: 'En proceso' },
  { name: 'Banco de datasets', pct: 55, state: 'En proceso' },
  { name: 'Caso de estudio', pct: 15, state: 'No realizado' },
  { name: 'Microtaller', pct: 0, state: 'No realizado' },
]

// ---------------------------------------------------------------------
// MinCIT / datos.gov.co — Exportaciones 2000–2021 (USD millones)
// NOTA: valores de MUESTRA aproximados para la demostración visual.
// Sustituir por el CSV oficial curado del proyecto (ver README).
// ---------------------------------------------------------------------
const years = Array.from({ length: 22 }, (_, i) => 2000 + i)
const bienes = [13158, 12330, 11975, 13128, 16788, 21190, 24391, 29991, 37626, 32853, 39713, 56915, 60125, 58826, 54795, 35691, 31799, 37880, 42006, 39489, 31081, 41225]
const nme = [5800, 5900, 5700, 6200, 7500, 9300, 10500, 12400, 14200, 12000, 13100, 15300, 16000, 15700, 15300, 12400, 12100, 13400, 14100, 13700, 12200, 15900]
const servicios = [2300, 2300, 2200, 2300, 2600, 3100, 3600, 4300, 4900, 4500, 5000, 5800, 6600, 6900, 7100, 6100, 6000, 6600, 7200, 7700, 4600, 5900]

export const exportaciones = years.map((anio, i) => {
  const total = bienes[i] + servicios[i]
  return {
    anio,
    bienes: bienes[i],
    nme: nme[i],
    servicios: servicios[i],
    total,
    pctNmeServ: +(((nme[i] + servicios[i]) / total) * 100).toFixed(1),
  }
})

// ---------------------------------------------------------------------
// Series de muestra para otras entidades (ilustrativas)
// ---------------------------------------------------------------------
export const daneSerie = [
  { anio: 2015, desempleo: 8.9, ipc: 6.77 },
  { anio: 2016, desempleo: 9.2, ipc: 5.75 },
  { anio: 2017, desempleo: 9.4, ipc: 4.09 },
  { anio: 2018, desempleo: 9.7, ipc: 3.18 },
  { anio: 2019, desempleo: 10.5, ipc: 3.8 },
  { anio: 2020, desempleo: 15.9, ipc: 1.61 },
  { anio: 2021, desempleo: 13.7, ipc: 5.62 },
  { anio: 2022, desempleo: 11.2, ipc: 13.12 },
  { anio: 2023, desempleo: 10.2, ipc: 9.28 },
  { anio: 2024, desempleo: 10.2, ipc: 5.2 },
]

export const banrepSerie = [
  { anio: 2015, trm: 2743, tasa: 5.75 },
  { anio: 2016, trm: 3051, tasa: 7.5 },
  { anio: 2017, trm: 2951, tasa: 4.75 },
  { anio: 2018, trm: 2956, tasa: 4.25 },
  { anio: 2019, trm: 3281, tasa: 4.25 },
  { anio: 2020, trm: 3693, tasa: 1.75 },
  { anio: 2021, trm: 3743, tasa: 3.0 },
  { anio: 2022, trm: 4256, tasa: 12.0 },
  { anio: 2023, trm: 4325, tasa: 13.0 },
  { anio: 2024, trm: 4070, tasa: 9.5 },
]

// Datos sintéticos de control (generador determinista, como generar_datos.py)
function mulberry32(a) {
  return function () {
    a |= 0; a = (a + 0x6d2b79f5) | 0
    let t = Math.imul(a ^ (a >>> 15), 1 | a)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}
const rnd = mulberry32(2026)
const rubros = [
  { id: 1, nombre: 'Impuestos directos', tipo: 'Ingreso' },
  { id: 2, nombre: 'Impuestos indirectos', tipo: 'Ingreso' },
  { id: 3, nombre: 'Transferencias', tipo: 'Ingreso' },
  { id: 4, nombre: 'Funcionamiento', tipo: 'Gasto' },
  { id: 5, nombre: 'Inversión', tipo: 'Gasto' },
]
export const dimRubro = rubros
export const factFinanzas = []
for (let anio = 2022; anio <= 2025; anio++) {
  for (let mes = 1; mes <= 12; mes++) {
    for (const r of rubros) {
      const base = r.tipo === 'Ingreso' ? 900 : 700
      const growth = 1 + (anio - 2022) * 0.07
      const seasonal = 1 + 0.15 * Math.sin((mes / 12) * Math.PI * 2)
      factFinanzas.push({
        fecha: `${anio}-${String(mes).padStart(2, '0')}-01`,
        anio,
        mes,
        anio_mes: `${anio}-${String(mes).padStart(2, '0')}`,
        id_rubro: r.id,
        rubro: r.nombre,
        tipo_rubro: r.tipo,
        valor_millones_cop: Math.round(base * growth * seasonal * (0.9 + rnd() * 0.2)),
      })
    }
  }
}

export const entities = [
  {
    id: 'mincit',
    name: 'MinCIT / datos.gov.co',
    tag: 'Dataset real activo',
    color: '#1D63ED',
    icon: 'Ship',
    tagline: 'Exportaciones totales de bienes, NME y servicios 2000–2021',
    description:
      'Ministerio de Comercio, Industria y Turismo, publicado en el portal de datos abiertos de Colombia. Dataset activo del proyecto, base de las fichas DAX-R01 a DAX-R05.',
    vigencia: '2000 – 2021',
    calidad: 'Alta · fuente oficial, serie completa sin vacíos',
    frecuencia: 'Anual / trimestral',
    fuente: 'https://www.datos.gov.co',
    model: {
      fact: 'fact_exportaciones',
      factCols: ['id_fecha', 'id_tipo_exportacion', 'valor_usd_millones'],
      dims: [
        { name: 'dim_calendario', cols: ['id_fecha', 'fecha', 'anio', 'trimestre', 'anio_mes'] },
        { name: 'dim_tipo_exportacion', cols: ['id_tipo_exportacion', 'tipo', 'es_nme'] },
      ],
    },
  },
  {
    id: 'dane',
    name: 'DANE',
    tag: 'Fuente priorizada',
    color: '#0F3D91',
    icon: 'Users',
    tagline: 'Mercado laboral, IPC, demografía y códigos departamentales',
    description:
      'Departamento Administrativo Nacional de Estadística. Series para análisis laboral, inflación y demografía; los códigos DIVIPOLA permiten unir datos por departamento.',
    vigencia: '2015 – 2024 (muestra)',
    calidad: 'Alta · requiere homologar códigos geográficos',
    frecuencia: 'Mensual / anual',
    fuente: 'https://www.dane.gov.co',
    model: {
      fact: 'fact_indicadores_dane',
      factCols: ['id_fecha', 'id_departamento', 'id_indicador', 'valor'],
      dims: [
        { name: 'dim_calendario', cols: ['id_fecha', 'fecha', 'anio', 'mes'] },
        { name: 'dim_departamento', cols: ['id_departamento', 'cod_divipola', 'nombre'] },
        { name: 'dim_indicador', cols: ['id_indicador', 'nombre', 'unidad'] },
      ],
    },
  },
  {
    id: 'banrep',
    name: 'Banco de la República',
    tag: 'Fuente priorizada',
    color: '#0891B2',
    icon: 'Landmark',
    tagline: 'Series macroeconómicas, tasas e indicadores financieros',
    description:
      'Banco central de Colombia. TRM, tasa de política monetaria, agregados monetarios y balanza de pagos, útiles para cursos de macroeconomía y finanzas.',
    vigencia: '2015 – 2024 (muestra)',
    calidad: 'Alta · series diarias que requieren agregación',
    frecuencia: 'Diaria / mensual',
    fuente: 'https://www.banrep.gov.co',
    model: {
      fact: 'fact_series_banrep',
      factCols: ['id_fecha', 'id_serie', 'valor'],
      dims: [
        { name: 'dim_calendario', cols: ['id_fecha', 'fecha', 'anio', 'mes'] },
        { name: 'dim_serie', cols: ['id_serie', 'nombre', 'unidad', 'categoria'] },
      ],
    },
  },
  {
    id: 'sintetico',
    name: 'Datos sintéticos · Finanzas Públicas FCE',
    tag: 'Control',
    color: '#F59E0B',
    icon: 'FlaskConical',
    tagline: 'Script generar_datos.py: validación matemática Python vs. Power BI',
    description:
      'Conjunto sintético y reproducible (semilla fija) usado para validar que las medidas DAX coinciden con el cálculo en Python. Es el modelo de prueba de las medidas de Ingresos.',
    vigencia: '2022 – 2025',
    calidad: 'Controlada · generada con semilla determinista',
    frecuencia: 'Mensual',
    fuente: 'generar_datos.py',
    model: {
      fact: 'fact_finanzas_publicas',
      factCols: ['id_fecha', 'id_rubro', 'valor_millones_cop'],
      dims: [
        { name: 'dim_calendario', cols: ['id_fecha', 'fecha', 'anio', 'mes', 'anio_mes'] },
        { name: 'dim_rubro', cols: ['id_rubro', 'nombre', 'tipo_rubro'] },
      ],
    },
  },
]

// ---------------------------------------------------------------------
// Librería DAX
// ---------------------------------------------------------------------
export const daxMeasures = [
  {
    id: 'ingresos',
    name: 'Ingresos',
    sim: 'ingresos',
    type: 'Verificado en Microsoft Learn',
    desc: 'Suma el valor en millones de COP de la tabla de hechos filtrando únicamente los rubros de tipo "Ingreso". Es la medida base de la que dependen las demás.',
    tables: ['fact_finanzas_publicas[valor_millones_cop]', 'dim_rubro[tipo_rubro]'],
    code: `Ingresos =
CALCULATE (
    SUM ( fact_finanzas_publicas[valor_millones_cop] ),
    dim_rubro[tipo_rubro] = "Ingreso"
)`,
  },
  {
    id: 'promedio',
    name: 'Ingreso promedio mensual',
    sim: 'promedio',
    type: 'Propuesta metodológica',
    desc: 'Promedia los ingresos de cada mes del contexto de filtro. AVERAGEX itera sobre los valores únicos de anio_mes y evalúa [Ingresos] en cada uno.',
    tables: ['dim_calendario[anio_mes]', '[Ingresos]'],
    code: `Ingreso promedio mensual =
AVERAGEX (
    VALUES ( dim_calendario[anio_mes] ),
    [Ingresos]
)`,
  },
  {
    id: 'var',
    name: 'Variación anual ingresos',
    sim: 'var',
    type: 'Verificado en Microsoft Learn',
    desc: 'Diferencia absoluta contra el mismo periodo del año anterior usando SAMEPERIODLASTYEAR. Devuelve BLANK si no existe año previo.',
    tables: ['dim_calendario[fecha]', '[Ingresos]'],
    code: `Variación anual ingresos =
VAR ingresosActual = [Ingresos]
VAR ingresosAnterior =
    CALCULATE ( [Ingresos], SAMEPERIODLASTYEAR ( dim_calendario[fecha] ) )
RETURN
    IF ( NOT ISBLANK ( ingresosAnterior ), ingresosActual - ingresosAnterior )`,
  },
  {
    id: 'varpct',
    name: 'Variación anual ingresos (%)',
    sim: 'varpct',
    type: 'Verificado en Microsoft Learn',
    desc: 'Variación porcentual interanual. DIVIDE evita el error de división por cero y las variables VAR hacen la medida legible y eficiente.',
    tables: ['dim_calendario[fecha]', '[Ingresos]'],
    code: `Variación anual ingresos (%) =
VAR ingresosActual = [Ingresos]
VAR ingresosAnterior =
    CALCULATE ( [Ingresos], SAMEPERIODLASTYEAR ( dim_calendario[fecha] ) )
RETURN
    IF (
        NOT ISBLANK ( ingresosAnterior ),
        DIVIDE ( ingresosActual - ingresosAnterior, ingresosAnterior )
    )`,
  },
  {
    id: 'ytd',
    name: 'Ingresos YTD',
    sim: 'ytd',
    type: 'Verificado en Microsoft Learn',
    desc: 'Acumulado del año hasta la fecha del contexto con TOTALYTD. Reinicia cada 1 de enero.',
    tables: ['dim_calendario[fecha]', '[Ingresos]'],
    code: `Ingresos YTD =
TOTALYTD ( [Ingresos], dim_calendario[fecha] )`,
  },
]

// Fichas de Exportaciones. Las fórmulas son una PROPUESTA de partida y deben
// contrastarse con las fichas finales de la guía (ver README).
export const daxExport = [
  {
    id: 'DAX-R01',
    name: 'Exportaciones totales',
    type: 'Propuesta metodológica',
    desc: 'Suma el valor exportado en USD millones en el contexto de filtro actual.',
    tables: ['fact_exportaciones[valor_usd_millones]'],
    code: `Exportaciones totales =
SUM ( fact_exportaciones[valor_usd_millones] )`,
    sim: 'total',
  },
  {
    id: 'DAX-R02',
    name: 'Exportaciones NME',
    type: 'Propuesta metodológica',
    desc: 'Exportaciones no minero-energéticas, filtrando la dimensión de tipo.',
    tables: ['fact_exportaciones[valor_usd_millones]', 'dim_tipo_exportacion[es_nme]'],
    code: `Exportaciones NME =
CALCULATE (
    [Exportaciones totales],
    dim_tipo_exportacion[es_nme] = TRUE ()
)`,
    sim: 'nme',
  },
  {
    id: 'DAX-R03',
    name: 'Exportaciones de servicios',
    type: 'Propuesta metodológica',
    desc: 'Exportaciones de servicios, separadas de las de bienes por la dimensión de tipo.',
    tables: ['dim_tipo_exportacion[tipo]'],
    code: `Exportaciones servicios =
CALCULATE (
    [Exportaciones totales],
    dim_tipo_exportacion[tipo] = "Servicios"
)`,
    sim: 'servicios',
  },
  {
    id: 'DAX-R04',
    name: '% NME + servicios sobre el total',
    type: 'Ejemplo ilustrativo',
    desc: 'Participación de la oferta exportable diversificada (NME más servicios) en el total exportado.',
    tables: ['[Exportaciones NME]', '[Exportaciones servicios]', '[Exportaciones totales]'],
    code: `% NME + servicios =
DIVIDE (
    [Exportaciones NME] + [Exportaciones servicios],
    [Exportaciones totales]
)`,
    sim: 'pct',
  },
  {
    id: 'DAX-R05',
    name: 'Variación anual exportaciones (%)',
    type: 'Ejemplo ilustrativo',
    desc: 'Crecimiento interanual de las exportaciones totales.',
    tables: ['dim_calendario[fecha]', '[Exportaciones totales]'],
    code: `Variación anual exportaciones (%) =
VAR actual = [Exportaciones totales]
VAR anterior =
    CALCULATE ( [Exportaciones totales], SAMEPERIODLASTYEAR ( dim_calendario[fecha] ) )
RETURN
    DIVIDE ( actual - anterior, anterior )`,
    sim: 'var',
  },
]

export const contentTypes = [
  { name: 'Verificado en Microsoft Learn', color: 'emerald', desc: 'Contrastado con la documentación oficial de Microsoft Learn. Sintaxis y comportamiento confirmados.' },
  { name: 'Propuesta metodológica', color: 'blue', desc: 'Criterio de modelado propuesto por el equipo del proyecto, sustentado en buenas prácticas.' },
  { name: 'Ejemplo ilustrativo', color: 'amber', desc: 'Ejemplo pedagógico con datos de muestra para ilustrar el concepto; no es un resultado oficial.' },
]

export const labs = [
  { n: 1, title: 'Modelo estrella', status: 'En curso', desc: 'Diseñar tabla de hechos y dimensiones, relaciones 1:N, cardinalidad y dirección de filtro.', skills: ['Power Query', 'Relaciones', 'dim_calendario'] },
  { n: 2, title: 'Seguridad a nivel de fila (RLS)', status: 'En curso', desc: 'Restringir datos por rol con filtros DAX y probar la vista de cada usuario.', skills: ['Roles', 'Filtros DAX', 'Pruebas'] },
  { n: 3, title: 'Optimización de performance', status: 'Pendiente', desc: 'Reducir cardinalidad, tipos de datos y medidas costosas; medir con Performance Analyzer.', skills: ['VertiPaq', 'Performance Analyzer', 'Variables'] },
]

export const microtaller = {
  title: 'Dónde están los datos de Colombia y cómo usarlos',
  status: 'Pendiente · bases en construcción',
  modules: [
    { t: 'Panorama de datos abiertos', d: 'Qué son, licencias y por qué importan en la docencia de economía.' },
    { t: 'Mapa de fuentes', d: 'DANE, Banco de la República, datos.gov.co / MinCIT y fuentes internacionales.' },
    { t: 'De la fuente al modelo', d: 'Descarga, limpieza en Power Query y modelo estrella.' },
    { t: 'Primeras medidas DAX', d: 'Ingresos, variación anual y acumulados YTD en un dashboard.' },
  ],
  difficulties: [
    'Encontrar datos en fuentes seguras y que tengan relación entre sí.',
    'Mostrar al público la idea para su implementación en espacios académicos.',
    'Lograr que la comunidad pueda sugerir fuentes y todo lo relacionado.',
  ],
}
