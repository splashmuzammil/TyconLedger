import { SiteCopy } from '../types';

export const esCopy: SiteCopy = {
  meta: {
    title: 'TyconLedger — Contabilidad Remota en QuickBooks Online y Desktop',
    description:
      'Contabilidad mensual remota en QuickBooks Online y Desktop, puesta al día contable, configuración y migraciones para empresas en EE. UU. y globales.',
  },
  languageSwitcher: {
    ariaLabel: 'Seleccionar idioma',
    label: 'Idioma',
  },
  nav: {
    services: 'Servicios',
    platforms: 'Plataformas',
    deliverables: 'Entregables',
    pricing: 'Precios',
    faq: 'Preguntas',
    cta: 'Agendar Llamada',
    openMenu: 'Abrir menú de navegación',
    closeMenu: 'Cerrar menú de navegación',
  },
  hero: {
    kickerParts: ['QuickBooks Online y Desktop', '100% Remoto', 'Empresas en EE. UU. y Globales'],
    headline: 'Contabilidad clara y lista para tu CPA en QuickBooks Online y Desktop.',
    subhead:
      'Contabilidad mensual remota, regularización de libros sin juicios y migraciones limpias de Desktop a Online, con tarifa fija mensual en USD y sin compartir contraseñas bancarias.',
    primaryCta: 'Llamada Gratuita de 20 Min',
    secondaryCta: 'Calcular Tarifa Mensual',
    ecosystemLabel: 'Ecosistema QuickBooks y herramientas conectadas',
    ecosystemItems: [
      'QuickBooks Online',
      'QuickBooks Desktop Enterprise',
      'Rightworks y Qbox',
      'Shopify y Amazon',
      'Gusto, BILL y Dext',
    ],
    imageAlt:
      'Escritorio moderno de asesoría financiera de TyconLedger con reportes contables conciliados',
    imageFallback: 'Operaciones Remotas de QuickBooks en TyconLedger',
    imageKicker: 'Claridad contable, cero caos',
    imageCaption:
      'Ya sea en QuickBooks Online o en un archivo Desktop Premier de varios años, cada partida del balance cuadra antes de llegar a tu CPA.',
    metrics: [
      { value: 'QBO y QBD', label: 'Cobertura completa en ambas versiones de QuickBooks' },
      { value: 'Desde $349/mes', label: 'Tarifa mensual fija en USD, sin contrato anual' },
      { value: '7 Días Hábiles', label: 'Alta segura de solo lectura y diagnóstico' },
      { value: 'Antes del día 10', label: 'Cierre mensual listo para CPA cada mes' },
    ],
  },
  services: {
    kicker: 'Cuatro especialidades en QuickBooks',
    heading: 'Todo lo que necesitan tus libros, con alcance claro en USD.',
    intro:
      'Sin cobros por hora impredecibles y sin juicios si te atrasaste. Comienza con una limpieza única, migra desde Desktop o delega tu cierre mensual completo.',
    fixedScopeNote: 'Alcance escrito y fijo antes de iniciar',
    inquireCta: 'Consultar Alcance',
    items: [
      {
        index: '01.',
        id: 'monthly-bookkeeping',
        title: 'Contabilidad Mensual (Online y Desktop)',
        priceAnchor: 'Desde $349',
        billingNote: 'al mes · USD fijo',
        spanClass: 'lg:col-span-7',
        description:
          'Categorización mensual constante, conciliaciones bancarias y de tarjetas, cuentas por cobrar y pagar, y estados financieros cerrados antes del día 10 en QuickBooks Online o Desktop.',
        deliverables: [
          'Conciliación mensual de bancos, tarjetas y préstamos',
          'Estado de Resultados, Balance General y Flujo de Caja',
          'Contador dedicado más revisión de un líder sénior',
          'Paquete anual listo para entregar a tu CPA en EE. UU.',
        ],
        defaultPlatform: 'QuickBooks Online',
        estimatedMonthly: 349,
        estimatedOneTime: 0,
      },
      {
        index: '02.',
        id: 'catchup-cleanup',
        title: 'Puesta al Día y Limpieza Sin Juicios',
        priceAnchor: 'Desde $599',
        billingNote: 'proyecto único',
        spanClass: 'lg:col-span-5',
        description:
          '¿Meses de atraso, gastos mezclados o saldos iniciales descuadrados? Reconstruimos tu historial contable con precisión y discreción para impuestos o financiamiento.',
        deliverables: [
          'Reconstrucción de meses y ejercicios fiscales anteriores',
          'Eliminación de duplicados y pagos sin aplicar',
          'Cuadre del balance con declaraciones fiscales previas',
        ],
        defaultPlatform: 'QuickBooks Desktop',
        estimatedMonthly: 0,
        estimatedOneTime: 599,
      },
      {
        index: '03.',
        id: 'desktop-migration',
        title: 'Migración de Desktop a Online',
        priceAnchor: 'Desde $499',
        billingNote: 'tarifa fija de migración',
        spanClass: 'lg:col-span-5',
        description:
          '¿Migras desde QuickBooks Desktop Pro, Premier o Enterprise? Depuramos listas, conservamos partidas abiertas y verificamos centavo a centavo el balance de comprobación.',
        deliverables: [
          'Auditoría previa y compactación de listas inactivas',
          'Verificación completa de Balance General y P&L',
          'Reconexión bancaria y reglas automáticas iniciales',
        ],
        defaultPlatform: 'Desktop to Online Migration',
        estimatedMonthly: 0,
        estimatedOneTime: 499,
      },
      {
        index: '04.',
        id: 'setup-training',
        title: 'Configuración, Plan de Cuentas y Capacitación',
        priceAnchor: 'Desde $350',
        billingNote: 'sesión con precio fijo',
        spanClass: 'lg:col-span-7',
        description:
          'Empieza sobre bases sólidas. Diseñamos un plan de cuentas para contratistas, agencias, clínicas o e-commerce, configuramos integraciones y grabamos una capacitación en vivo.',
        deliverables: [
          'Plan de cuentas y seguimiento por clases según industria',
          'Integración de Gusto, BILL, Dext, Stripe o Shopify',
          'Sesión grabada de 60 min por Zoom + llamada de seguimiento',
          'Guía práctica escrita para facturación y recibos diarios',
        ],
        defaultPlatform: 'QuickBooks Online',
        estimatedMonthly: 0,
        estimatedOneTime: 350,
      },
    ],
    audienceKicker: 'Con quién trabajamos',
    audienceHeading: 'Flujos diseñados para tu modelo de negocio',
    typicalStackLabel: 'Stack habitual',
    segments: [
      {
        id: 'smb',
        label: 'Pequeñas Empresas EE. UU.',
        headline: 'Empresas de servicios, contratistas, clínicas y agencias bajo $10M en ingresos',
        summary:
          'Ideal para dueños que necesitan costeo por proyecto, asientos de nómina exactos y cero sorpresas al presentar impuestos.',
        bullets: [
          'Cierre en base devengada o efectivo según tu CPA',
          'Seguimiento por clase y ubicación para medir márgenes',
          'Control anual de contratistas 1099-NEC listo para enero',
          'Soporte experto para archivos QuickBooks Desktop Premier y Enterprise',
        ],
        typicalStack: 'QuickBooks Desktop / Online · Gusto · ADP · BILL · Dext',
      },
      {
        id: 'ecommerce',
        label: 'Vendedores E-Commerce',
        headline: 'Marcas en Shopify, Amazon, Etsy y mayoreo que exigen precisión bruta',
        summary:
          'Registrar depósitos netos como ventas distorsiona tus márgenes y genera errores fiscales. Conciliamos cada liquidación separando comisiones, devoluciones y publicidad.',
        bullets: [
          'Cuentas puente de pagos para Shopify, Amazon, Stripe y PayPal',
          'Asientos mensuales de inventario y costo de ventas (COGS)',
          'Conciliación de comisiones, contracargos y envíos',
          'Seguimiento de impuestos sobre ventas por estado (nexus)',
        ],
        typicalStack: 'QuickBooks Online · Shopify · Amazon Seller Central · A2X · Stripe',
      },
      {
        id: 'non-us-llc',
        label: 'Fundadores Internacionales (LLC)',
        headline: 'Emprendedores fuera de EE. UU. con una LLC unipersonal o multipropietario',
        summary:
          'Mantén tu entidad estadounidense al día todo el año para que tu preparador fiscal tenga cada aporte, retiro y transferencia internacional documentada.',
        bullets: [
          'Contabilidad alineada a US GAAP lista para Form 5472 y 1120 pro forma',
          'Registro separado de aportes y retiros de socios extranjeros',
          'Conciliación multimoneda en Mercury, Relay, Wise y Stripe',
          'Entrega continua aprovechando zonas horarias internacionales',
        ],
        typicalStack: 'QuickBooks Online · Mercury · Relay · Wise · Stripe',
      },
    ],
  },
  platforms: {
    kicker: 'Arquitectura remota dual',
    heading: 'Cómo trabajamos de forma remota en QuickBooks Online y Desktop.',
    intro:
      'Muchas firmas remotas solo aceptan la nube y presionan a usuarios de Desktop a cambiar. Dominamos ambos entornos para que elijas lo mejor para tu operación.',
    imageAlt:
      'Especialista sénior de QuickBooks revisando conciliaciones en dos monitores en oficina remota iluminada',
    imageFallback: 'Entrega Remota en QuickBooks Online y Desktop',
    workflows: [
      {
        id: 'qbo',
        label: 'QuickBooks Online',
        headline: 'Contabilidad en la nube sin compartir contraseñas',
        lead: 'Nos invitas como Usuario Contador dentro de QuickBooks Online. Conservas el control maestro absoluto y puedes revocar el acceso en dos clics.',
        steps: [
          {
            title: 'Acceso de Usuario Contador',
            detail:
              'Conexión directa mediante QuickBooks Online Accountant con registro completo de auditoría en cada asiento.',
          },
          {
            title: 'Bancos y Recibos Automatizados',
            detail:
              'Conexiones bancarias de solo lectura junto a Dext o Hubdoc eliminan carpetas físicas y descargas manuales.',
          },
          {
            title: 'Revisión de Cierre Mensual',
            detail:
              'Conciliaciones, partidas pendientes y preguntas se resuelven en una lista compartida antes del día 10.',
          },
        ],
        caption: 'Compatible con Simple Start, Essentials, Plus y Advanced.',
      },
      {
        id: 'qbd',
        label: 'QuickBooks Desktop',
        headline: 'Acceso remoto fluido para Pro, Premier y Enterprise',
        lead: 'La mayoría de los contadores remotos rechazan Desktop. Dominamos cuatro métodos seguros sin interrumpir el trabajo de tu oficina.',
        steps: [
          {
            title: 'Hosting en la Nube (Rightworks / Ace Cloud)',
            detail:
              'Trabajo simultáneo dentro de tu entorno alojado de Desktop con autenticación multifactor y respaldos nocturnos.',
          },
          {
            title: 'Sincronización con Qbox',
            detail:
              'Ideal para archivos locales en oficina: Qbox bloquea y sincroniza tu archivo .QBW automáticamente sin conflictos.',
          },
          {
            title: 'Acceso Remoto Cifrado o Copia de Contador',
            detail:
              'Sesiones programadas por Splashtop/VPN fuera de horario o transferencias .QBX / .QBA para limpiezas periódicas.',
          },
        ],
        caption: 'Compatible con Desktop Pro, Premier, Contractor, Manufacturing y Enterprise.',
      },
      {
        id: 'ecosystem',
        label: 'Apps Conectadas',
        headline: 'Cada pago, factura y nómina conciliada al centavo',
        lead: 'Un libro mayor limpio depende de integraciones bien configuradas. Conectamos y auditamos las herramientas operativas que ya usas.',
        steps: [
          {
            title: 'Nómina y Contratistas',
            detail:
              'Asientos exactos de salarios, impuestos y beneficios desde Gusto, ADP, Paychex y QuickBooks Payroll.',
          },
          {
            title: 'Cuentas por Pagar y Gastos',
            detail:
              'BILL, Melio, Ramp, Divvy, Expensify y Dext configurados con aprobaciones y comprobantes adjuntos.',
          },
          {
            title: 'Comercio y Banca Digital',
            detail:
              'Shopify, Amazon, Stripe, PayPal, Mercury, Relay y Chase conciliados con varianza cero.',
          },
        ],
        caption: 'Todas las integraciones operan con permisos limitados o roles de solo lectura.',
      },
    ],
  },
  deliverables: {
    kicker: 'Qué recibes antes del día 10',
    heading: 'Inspecciona los entregables mensuales antes de contratarnos.',
    intro:
      'Cada cierre pasa por una revisión sénior para entregarte reportes claros y accionables en lugar de hojas de cálculo desordenadas.',
    tabs: {
      pnl: 'P&L Mensual',
      payouts: 'Pagos E-Commerce',
      cpaPack: 'Paquete CPA',
    },
    pnl: {
      title: 'Ejemplo de Estado de Resultados Mensual (Base Devengada)',
      subtitle: 'Periodo terminado el 31 de octubre · Conciliado en QuickBooks · Cifras en USD',
      status: 'Revisión Sénior Completa · 5 Cuentas Cuadradas',
      colCategory: 'Categoría Contable',
      colCurrent: 'Mes Actual',
      colPrior: 'Mes Anterior',
      colChange: 'Variación',
      rows: [
        { label: 'Ingresos Brutos por Servicios y Productos', current: '$148,420.00', prior: '$136,150.00', change: '+9.0%', bold: false },
        { label: 'Costo de Ventas y Mano de Obra Directa (COGS)', current: '($51,947.00)', prior: '($49,014.00)', change: '+6.0%', bold: false },
        { label: 'Utilidad Bruta (Margen 65.0%)', current: '$96,473.00', prior: '$87,136.00', change: '+10.7%', bold: true },
        { label: 'Nómina, Impuestos y Contratistas', current: '($41,200.00)', prior: '($40,800.00)', change: '+1.0%', bold: false },
        { label: 'Software, Hosting y Gastos Operativos', current: '($11,840.00)', prior: '($12,190.00)', change: '-2.9%', bold: false },
        { label: 'Marketing y Comisiones de Pasarelas', current: '($8,625.00)', prior: '($7,940.00)', change: '+8.6%', bold: false },
        { label: 'Utilidad Operativa Neta', current: '$34,808.00', prior: '$26,206.00', change: '+32.8%', bold: true },
      ],
      notePrefix: 'Nota del Revisor:',
      noteBody:
        'El margen bruto aumentó 1.8 puntos al estabilizarse el uso de contratistas. Todos los recibos mayores a $75 están adjuntos directamente en QuickBooks.',
    },
    payouts: {
      title: 'Conciliación Bruta a Neta de Pagos E-Commerce',
      subtitle: 'Shopify y Amazon Seller Central · Ingresos brutos registrados antes de comisiones',
      status: 'Varianza en Cuenta Puente: $0.00',
      colComponent: 'Concepto de Liquidación',
      colMapping: 'Cuenta QuickBooks',
      colAmount: 'Monto (USD)',
      rows: [
        { line: 'Ventas Brutas en Shopify y Amazon', account: '4010 · Ventas Brutas', amount: '$92,640.00' },
        { line: 'Devoluciones y Descuentos a Clientes', account: '4090 · Devoluciones', amount: '($3,418.50)' },
        { line: 'Impuesto sobre Ventas Recaudado', account: '2150 · Sales Tax por Pagar', amount: '$5,112.40' },
        { line: 'Comisiones de Marketplace y Tarifas FBA', account: '5210 · Comisiones Canal', amount: '($13,284.10)' },
        { line: 'Publicidad Patrocinada y Etiquetas de Envío', account: '6140 · Logística y Ads', amount: '($6,890.00)' },
        { line: 'Depósito Neto Recibido en Banco Operativo', account: '1010 · Chase Operativa', amount: '$74,159.80' },
        { line: 'Diferencia No Asignada en Cuenta Puente', account: '1190 · Puente de Pagos', amount: '$0.00' },
      ],
      notePrefix: 'Por qué importa:',
      noteBody:
        'Registrar solo el depósito bancario de $74,159.80 subestimaría tus ventas brutas reales en $18,480.20 y distorsionaría el impuesto sobre ventas.',
    },
    cpaPack: {
      title: 'Paquete Anual de Papeles de Trabajo para tu CPA',
      subtitle: 'Entregado en una carpeta cifrada y ordenada directamente a tu preparador fiscal',
      status: 'Sin Cargos Extra de Limpieza Fiscal',
      includedLabel: 'Incluido cada año',
      items: [
        {
          code: 'WP-01',
          title: 'Balanza de Comprobación Conciliada y Libro Mayor',
          scope: 'Cuadrada línea por línea con los estados bancarios y tarjetas al 31 de diciembre.',
        },
        {
          code: 'WP-02',
          title: 'Cédulas de Respaldo del Balance General',
          scope: 'Tablas de préstamos, verificación de pasivos laborales y activos fijos sobre $2,500.',
        },
        {
          code: 'WP-03',
          title: 'Registro 1099-NEC y Verificación W-9',
          scope: 'Proveedores elegibles en EE. UU. verificados por método de pago antes del 31 de enero.',
        },
        {
          code: 'WP-04',
          title: 'Bitácora de Aportes, Retiros y Formulario 5472',
          scope: 'Cada transferencia internacional del propietario clasificada para declaración anual.',
        },
      ],
    },
    outcomesKicker: 'Resultados medibles',
    outcomesHeading: 'Limpiezas, migraciones y cierres mensuales recientes en QuickBooks.',
    caseStudies: [
      {
        metric: '14 meses conciliados en 9 días hábiles',
        context: 'Limpieza en QuickBooks Desktop Premier',
        quote:
          'Llevábamos más de un año atrasados en nuestro archivo Desktop de contratistas y nuestro CPA iba a pedir prórroga. TyconLedger se conectó vía Qbox, limpió cada obra abierta sin frenar la oficina y entregó un cuadre aprobado a la primera.',
        author: 'Marcus Holloway',
        role: 'Socio Director',
        company: 'Ridgecrest Mechanical LLC',
        platform: 'QuickBooks Desktop Premier',
      },
      {
        metric: '$0.00 de varianza en 3 canales de venta',
        context: 'Conciliación Bruta Shopify y Amazon',
        quote:
          'Nuestro contador anterior registraba depósitos netos como ingresos, inflando el margen casi un 11%. TyconLedger reconstruyó las cuentas puente y ahora cierra antes del día 8.',
        author: 'Hannah Lindholm',
        role: 'Fundadora',
        company: 'Northcoast Goods Co.',
        platform: 'QuickBooks Online Plus',
      },
      {
        metric: '6 años de historial Desktop migrados con exactitud',
        context: 'Transición de Desktop a Online',
        quote:
          'Otras dos firmas nos dijeron que debíamos empezar un archivo desde cero. TyconLedger depuró las listas, migró seis años fiscales completos a QuickBooks Online y cuadró el balance al centavo.',
        author: 'David Okafor',
        role: 'Director de Operaciones',
        company: 'Verve Advisory Group',
        platform: 'Migración QBD a QBO',
      },
    ],
  },
  pricing: {
    kicker: 'Precios mensuales fijos en USD',
    heading: 'Planes predecibles sin contratos anuales forzosos.',
    intro:
      'Todos los planes incluyen soporte en QuickBooks Online o Desktop, revisión sénior y paquete anual para CPA. Usa el calculador debajo para estimar tu alcance.',
    perMonth: '/ mes',
    selectPlanPrefix: 'Elegir Plan',
    selectPlanSuffix: '',
    tiers: [
      {
        id: 'essential',
        name: 'Essential',
        price: 349,
        transactions: 'Hasta 125 transacciones mensuales',
        accounts: 'Hasta 3 cuentas bancarias / tarjetas',
        description: 'Contabilidad mensual ordenada para firmas de servicios, consultores y LLCs iniciales.',
        features: [
          'QuickBooks Online o QuickBooks Desktop',
          'Conciliación mensual de bancos y tarjetas',
          'Estado de Resultados y Balance mensual',
          'Contador dedicado + revisión de cierre sénior',
          'Paquete anual listo para CPA',
          'Mes a mes · cancela con 30 días de aviso',
        ],
      },
      {
        id: 'growth',
        name: 'Growth',
        price: 549,
        kicker: 'Más elegido en EE. UU.',
        transactions: 'Hasta 350 transacciones mensuales',
        accounts: 'Hasta 6 cuentas bancarias / tarjetas',
        description: 'Contabilidad devengada estructurada para empresas establecidas, agencias y marcas e-commerce.',
        features: [
          'Todo lo incluido en Essential, más:',
          '1 canal e-commerce o gestión de CxP / CxC',
          'Estado de Flujo de Caja y resumen de KPIs',
          'Asientos de nómina (Gusto, ADP, QBO)',
          'Seguimiento anual de contratistas 1099-NEC',
          'Reunión mensual por video de 30 minutos',
        ],
        highlighted: true,
      },
      {
        id: 'scale',
        name: 'Scale',
        price: 849,
        transactions: 'Hasta 750 transacciones mensuales',
        accounts: 'Hasta 12 cuentas bancarias / préstamos',
        description: 'Cierre nivel contraloría para vendedores multicanal, contratistas y equipos Desktop Enterprise.',
        features: [
          'Todo lo incluido en Growth, más:',
          'Conciliación multicanal Shopify, Amazon y mayoreo',
          'Conciliación mensual de inventario y COGS',
          'Reportes por clase, obra o sucursal',
          'Comentarios ejecutivos de variación y flujo',
          'Canal prioritario en Slack o Microsoft Teams',
        ],
      },
    ],
    estimator: {
      kicker: 'Calculador interactivo de alcance',
      heading: 'Estima tu tarifa mensual y puesta al día en segundos',
      step1: '1. Plataforma QuickBooks',
      platformLabels: {
        'QuickBooks Online': 'QuickBooks Online',
        'QuickBooks Desktop': 'QuickBooks Desktop',
        'Desktop to Online Migration': 'Migrar QBD → QBO',
      },
      step2: '2. Transacciones Mensuales de Banco y Tarjeta',
      perMonthUnit: '/ mes',
      step3: '3. Cuentas Bancarias, Tarjetas y Préstamos',
      accountSingular: 'cuenta',
      accountPlural: 'cuentas',
      step4: '4. Módulos Especializados Opcionales',
      addonEcommerce: 'Conciliación Bruta Shopify / Amazon',
      addonPayroll: 'Asientos de Nómina y Control 1099-NEC',
      addonForm5472: 'Libro de Socios Extranjeros y Form 5472',
      step5: '5. ¿Tienes Meses Atrasados? (Limpieza Única)',
      upToDate: 'Al día',
      monthBehindSingular: 'mes de atraso',
      monthBehindPlural: 'meses de atraso',
      outputKicker: 'Estimación fija en USD',
      recommendedPrefix: 'Recomendado:',
      planWord: 'Plan',
      estimatedMonthlyLabel: 'Contabilidad Mensual Estimada',
      configLabel: 'Configuración',
      volumeLabel: 'Volumen Estimado',
      txShort: 'mov.',
      acctsShort: 'ctas.',
      migrationLineLabel: 'Migración Desktop a Online',
      oneTimeSuffix: 'pago único',
      catchupLineSuffix: ' meses de puesta al día',
      noOneTimeLabel: 'Limpieza / Migración Única',
      lockCta: 'Bloquear Esta Estimación',
      disclaimer:
        'La tarifa exacta se confirma por escrito tras un diagnóstico gratuito de 20 minutos. Sin compromiso ni tarjeta.',
      customEstimateSource: 'Estimación Personalizada',
      requestedServicePrefix: 'Servicio solicitado:',
      selectedPlanPrefix: 'Plan seleccionado:',
    },
    comparison: {
      kicker: 'Cómo se compara TyconLedger',
      heading: 'Consistencia de contraloría sin el costo de nómina fija.',
      colFactor: 'Factor de Comparación',
      colTycon: 'TyconLedger',
      colInHouse: 'Empleado Interno',
      colHourlyCpa: 'Firma CPA por Hora',
      colDiy: 'Hojas de Cálculo Propias',
      rows: [
        {
          dimension: 'Costo Mensual',
          tycon: '$349 – $849 USD fijos',
          inHouse: '$4,800 – $6,500 + cargas sociales',
          hourlyCpa: '$900 – $2,200 variables',
          diy: '6–12 horas del dueño al mes',
        },
        {
          dimension: 'QuickBooks Desktop y Online',
          tycon: 'Ambos soportados en remoto',
          inHouse: 'Depende de una sola persona',
          hourlyCpa: 'Suele ser solo QBO o cobro extra',
          diy: 'Errores frecuentes de conciliación',
        },
        {
          dimension: 'Revisión Doble de Exactitud',
          tycon: 'Contador dedicado + revisión sénior',
          inHouse: 'Punto único de fallo',
          hourlyCpa: 'Usualmente solo a fin de año',
          diy: 'Ninguna hasta declarar impuestos',
        },
        {
          dimension: 'E-Commerce y Form 5472',
          tycon: 'Cuentas puente y registro de aportes',
          inHouse: 'Requiere capacitación especializada',
          hourlyCpa: 'Altos recargos de limpieza',
          diy: 'Alto riesgo de multas y auditoría',
        },
        {
          dimension: 'Compromiso Contractual',
          tycon: 'Mes a mes · sin ataduras',
          inHouse: 'Costos de contratación y rotación',
          hourlyCpa: 'Contrato anual frecuente',
          diy: 'Desgaste continuo en noches y fines de semana',
        },
      ],
    },
  },
  security: {
    onboardingKicker: 'En marcha en 7 días hábiles',
    onboardingHeading: 'Una transición ordenada sin interrumpir tu operación.',
    onboardingIntro:
      'Cambiar de contador o regularizar un archivo Desktop atrasado debe sentirse claro desde el primer día.',
    onboardingSteps: [
      {
        index: '01.',
        title: 'Llamada de Diagnóstico (20 Min)',
        timing: 'Día 1',
        detail:
          'Revisamos tu entorno QuickBooks (Online o Desktop), volumen mensual y atrasos previos sin presión comercial.',
      },
      {
        index: '02.',
        title: 'Propuesta Fija y Carta de Compromiso',
        timing: 'Día 2',
        detail:
          'Recibes alcance por escrito en USD, acuerdo mes a mes y acuerdo de confidencialidad (NDA) opcional.',
      },
      {
        index: '03.',
        title: 'Acceso de Solo Lectura y Auditoría',
        timing: 'Días 3–5',
        detail:
          'Otorgas acceso de Usuario Contador o Desktop alojado y feeds bancarios de solo lectura. Auditamos saldos iniciales.',
      },
      {
        index: '04.',
        title: 'Cierre Mensual Predecible',
        timing: 'Antes del día 10',
        detail:
          'Libros conciliados, revisados por un líder sénior y entregados con P&L, Balance y Flujo de Caja.',
      },
    ],
    securityKicker: 'Seguridad y confidencialidad',
    securityHeading: 'Cómo protegemos tus datos financieros.',
    securityIntro:
      'La contabilidad remota solo funciona cuando la seguridad gobierna cada permiso. Tú siempre mantienes el control maestro.',
    controls: [
      {
        title: 'Nunca Compartes Contraseñas Bancarias',
        detail:
          'Trabajamos con accesos bancarios de solo lectura o estados PDF en un portal cifrado. Jamás pedimos claves bancarias ni movemos fondos.',
      },
      {
        title: 'Propiedad Total de QuickBooks',
        detail:
          'Sigues siendo Administrador Maestro en QuickBooks Online o tu servidor Desktop. Cada asiento deja rastro de auditoría revocable en cualquier momento.',
      },
      {
        title: 'Portal Cifrado, Nunca Adjuntos por Correo',
        detail:
          'Declaraciones, W-9, resúmenes de nómina y respaldos Desktop viajan únicamente mediante portales protegidos con MFA.',
      },
      {
        title: 'Carta de Compromiso y NDA Firmado',
        detail:
          'Cada cuenta incluye cláusulas estrictas de confidencialidad, protocolos escritos de manejo de datos y NDA dedicado si lo requieres.',
      },
    ],
    leadershipKicker: 'Supervisión sénior remota',
    leadershipHeading:
      'Tus libros nunca deberían quitarte el sueño ni dejarte dudando de quién tocó tu contabilidad.',
    leadershipParagraphs: [
      'Fundé TyconLedger tras dieciséis años en contabilidad corporativa en EE. UU. y asesoría en QuickBooks, al ver demasiadas empresas atrapadas entre firmas costosas por hora y servicios masivos que fallan apenas aparece QuickBooks Desktop o ventas multicanal.',
      'Cada cliente cuenta con un especialista asignado y un revisor sénior. Nuestro equipo remoto concilia a diario entre husos horarios para que tus reportes estén listos cada mañana, tras superar una estricta revisión en dos niveles.',
      '¿Tienes seis meses de atraso o heredaste un archivo Desktop desordenado? Aquí no hay juicios: nuestro trabajo es devolver orden verificable a tus cifras.',
    ],
    principalName: 'Elena Vance',
    principalRole: 'Socia Directora · Especialista Avanzada en QuickBooks Online y Desktop',
    principalAlt: 'Elena Vance, Socia Directora de TyconLedger, junto a ventanales iluminados',
    principalCta: 'Agendar Llamada de 20 Min',
  },
  faq: {
    kicker: 'Preguntas frecuentes',
    heading: 'Respuestas directas antes de pedir acceso a tus archivos.',
    intro:
      '¿Tienes una consulta específica sobre QuickBooks Desktop Enterprise o múltiples entidades? Tráela a una llamada de 20 minutos.',
    items: [
      {
        question: '¿Cómo trabajan en mi archivo QuickBooks Desktop de forma remota sin interrumpir a mi oficina?',
        answer:
          'Soportamos cuatro flujos probados: hosting en la nube con Rightworks o Ace Cloud Hosting, sincronización con bloqueo de archivo vía Qbox, sesiones cifradas de Splashtop/VPN fuera de horario o Copias de Contador (.QBX/.QBA). Elegimos la mejor opción en la llamada inicial.',
      },
      {
        question: '¿Debo entregar mis contraseñas bancarias o de tarjetas?',
        answer:
          'No, nunca. Bancos como Chase, Bank of America, Mercury, Relay, Amex y Wells Fargo permiten usuarios de solo lectura o conexión directa con QuickBooks. Si tu banco no lo ofrece, subes los estados mensuales en PDF a tu carpeta cifrada.',
      },
      {
        question: 'Llevamos entre 6 y 18 meses de atraso. ¿Pueden ponernos al día?',
        answer:
          'Sí, y sin ningún juicio. Tras un diagnóstico rápido del archivo QuickBooks, cotizamos un precio fijo por proyecto según los meses y cuentas pendientes, conciliamos cada periodo y cuadramos los saldos con tu última declaración fiscal.',
      },
      {
        question: '¿Nos atan a un contrato anual?',
        answer:
          'No. Todos nuestros planes mensuales operan mes a mes en USD fijo. Puedes pausar, escalar o cancelar con 30 días de aviso, conservando siempre el 100% de propiedad de tus archivos QuickBooks.',
      },
      {
        question: '¿Presentan impuestos en EE. UU. o trabajan con nuestro CPA actual?',
        answer:
          'Colaboramos directamente con tu CPA entregando un paquete anual completo y conciliado. Si no tienes preparador fiscal—o eres fundador extranjero y requieres Form 5472 y 1120 pro forma—coordinamos con nuestros socios fiscales registrados con PTIN en EE. UU.',
      },
      {
        question: '¿Pueden migrar nuestro historial de QuickBooks Desktop a QuickBooks Online?',
        answer:
          'Sí. Nuestra migración de tarifa fija incluye limpieza previa de listas, revisión de inventario y nómina, conversión completa y auditoría posterior para confirmar que tu Balance General y P&L coincidan al centavo.',
      },
      {
        question: '¿Cómo contabilizan liquidaciones de Shopify, Amazon y Stripe?',
        answer:
          'En lugar de registrar depósitos netos como ingresos, conciliamos cada canal mediante cuentas puente separando ventas brutas, devoluciones, comisiones y publicidad, dejando $0.00 sin asignar cada mes.',
      },
    ],
  },
  finalCta: {
    kicker: 'Diagnóstico gratuito de 20 minutos en QuickBooks',
    heading: '¿Listo para libros limpios en los que realmente puedes confiar?',
    body: 'Cuéntanos cómo usas QuickBooks Online o Desktop, recibe una propuesta fija en USD en 24 horas y decide a tu propio ritmo.',
    button: 'Llamada Gratuita de 20 Min',
    emailPrompt: 'O escribe directamente a hello@tyconledger.com',
  },
  footer: {
    summary:
      'Contabilidad remota en QuickBooks Online y Desktop, puestas al día y migraciones para pequeñas empresas en EE. UU., e-commerce y fundadores internacionales de LLC.',
    navTitle: 'Navegación',
    practicesTitle: 'Servicios Principales',
    practices: [
      'Contabilidad Mensual QuickBooks',
      'Limpieza y Puesta al Día Histórica',
      'Migración Desktop a Online',
      'Conciliación Shopify y Amazon',
      'Libros Form 5472 y Paquete CPA',
    ],
    contactTitle: 'Contacto',
    hours: 'Lun–Vie · 8 AM–6 PM EST',
    remoteTag: '100% Remoto · EE. UU. y Global',
    copyright: 'TyconLedger LLC. Todos los derechos reservados.',
    legalNotice:
      'TyconLedger es una firma independiente de contabilidad operativa remota y no es una firma de CPA que preste servicios de auditoría o atestiguamiento. QuickBooks, QuickBooks Online y QuickBooks Desktop son marcas registradas de Intuit Inc., usadas únicamente para indicar compatibilidad.',
  },
  booking: {
    titleForm: 'Agenda tu Llamada Gratuita de 20 Minutos',
    titleSubmitted: 'Solicitud de Llamada Recibida',
    subtitleForm: 'Sin guiones de venta · Propuesta fija en USD en 24 horas',
    subtitleSubmitted: 'Enviaremos la invitación de calendario y lista previa dentro de un día hábil.',
    closeAria: 'Cerrar ventana de reserva',
    attachedScopeLabel: 'Alcance Adjunto',
    selectWindowLabel: 'Elige tu Horario Preferido',
    fieldName: 'Nombre Completo',
    placeholderName: 'Carlos Mendoza',
    fieldEmail: 'Correo Corporativo',
    placeholderEmail: 'carlos@northstarco.com',
    fieldCompany: 'Nombre de Empresa / LLC',
    placeholderCompany: 'Northstar Logistics LLC',
    fieldPlatform: 'Plataforma QuickBooks Actual',
    platformOptions: {
      'QuickBooks Online': 'QuickBooks Online',
      'QuickBooks Desktop': 'QuickBooks Desktop (Pro / Premier / Enterprise)',
      'Desktop to Online Migration': 'Migración de Desktop → Online',
    },
    fieldNotes: 'Contexto Breve',
    optionalTag: '(opcional)',
    placeholderNotes:
      'Indícanos si tienes meses atrasados, ventas en Shopify/Amazon o QuickBooks Desktop alojado en Rightworks/Qbox.',
    confidentialNote: 'Consulta confidencial · NDA disponible bajo solicitud.',
    submitCta: 'Confirmar Llamada',
    errName: 'Por favor ingresa tu nombre completo.',
    errEmail: 'Por favor ingresa un correo electrónico válido.',
    errCompany: 'Por favor ingresa el nombre de tu empresa o LLC.',
    reservedPrefix: 'Reservamos tu horario preferido:',
    atWord: 'a las',
    confirmBodyPreEmail: 'Nuestro líder de incorporación enviará el enlace de Zoom a',
    confirmBodyMid: 'y preparará una lista personalizada de QuickBooks para',
    confirmBodyPost: '',
    summaryContact: 'Contacto',
    summaryPlatform: 'Plataforma',
    summaryMonthly: 'Tarifa Mensual Estimada',
    summaryOneTime: 'Estimación de Proyecto Único',
    copySummary: 'Copiar Resumen',
    copiedSummary: 'Resumen Copiado',
    doneCta: 'Listo',
  },
};
