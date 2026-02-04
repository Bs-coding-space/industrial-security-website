// EDM Industrial Security Content Configuration
// All hardcoded content is centralized here for easy editing

export const siteConfig = {
  // Brand
  name: 'E&M Industrial Security',
  tagline: 'Que el peligro te encuentre preparado',
  description: 'Capacitación profesional, entrenamiento inmersivo y servicios de emergencia certificados. Para empresas que no negocian con la seguridad.',

  // Contact Information
  contact: {
    phone: '+51 920 285 090',
    email: 'eimindustrialsexurityweb@gmail.com',
    location: 'Lima ,Lurín, Perú',
    whatsapp: '+51920285090', // WhatsApp number without special characters
  },

  // Hero Section
  hero: {
    badge: 'Seguridad Industrial del Futuro',
    headline: ['Que el peligro', 'te encuentre', 'preparado'],
    subheading: 'Capacitación profesional, entrenamiento inmersivo y servicios de emergencia certificados. Para empresas que no negocian con la seguridad.',
    ctaPrimary: 'WhatsApp',
    ctaSecondary: 'Ver Servicios',
  },

  // Services Section
  services: {
    title: 'Servicios',
    subtitle: 'Especializados',
    description: 'Soluciones integrales de capacitación y entrenamiento para cada escenario',
    featured: {
      icon: 'Flame',
      title: 'Brigadas de Emergencia',
      description: 'Equipos altamente entrenados listos para cualquier situación crítica 24/7',
      cta: 'Explorar',
      concept: 'Formación integral de brigadas capacitadas para responder ante incendios, evacuaciones, rescate y primeros auxilios en entornos industriales.',
    },
    items: [
      {
        icon: 'Shield',
        title: 'Primeros Auxilios',
        concept: 'Capacitación práctica para actuar de manera rápida y efectiva ante emergencias médicas y accidentes laborales.',
      },
      {
        icon: 'Zap',
        title: 'Control de Fuego',
        concept: 'Entrenamiento especializado en prevención, control y extinción de incendios industriales conforme a normas internacionales.',
      },
      {
        icon: 'Users',
        title: 'Evacuación',
        concept: 'Planes y simulacros de evacuación diseñados para minimizar riesgos y garantizar una salida segura en situaciones críticas.',
      },
      {
        icon: 'Award',
        title: 'MATPEL',
        concept: 'Manejo seguro de materiales peligrosos, incluyendo identificación de riesgos, transporte y respuesta ante incidentes.',
      },
      {
        icon: 'Shield',
        title: 'Trabajos en Altura',
        concept: 'Capacitación certificada para labores en altura, enfocada en prevención de caídas y uso correcto de equipos de seguridad.',
      },
      {
        icon: 'Zap',
        title: 'Operario Eléctrico',
        concept: 'Formación en seguridad eléctrica, prevención de accidentes y operación segura de sistemas eléctricos.',
      },
    ],
  },

  // Training & Certification Section
  training: {
    title: 'Capacitación',
    subtitle: 'Certificada',
    description: 'Programas de entrenamiento diseñados conforme a estándares internacionales. Certificaciones reconocidas que abren puertas.',
    courses: [
      'Brigadas de Emergencia ',
      'Primeros Auxilios Avanzados',
      'Trabajos en Altura y Espacios Confinados',
      'MATPEL - Materiales Peligrosos',
      'Control de Incendios Industriales',
      'Operador Eléctrico Certificado',
    ],
    ctaPrimary: 'Solicitar Información',
    ctaConcept: 'Recibe detalles sobre programas, certificaciones, duración y requisitos técnicos.',
    stats: [
      {
        number: '+100',
        label: 'Certificados',
        color: 'from-primary to-accent',
        concept: 'Más de 500 profesionales capacitados bajo estándares de seguridad industrial.',
      },
      {
        number: '100%',
        label: 'Presencial',
        color: 'from-accent to-primary',
        concept: 'Entrenamientos prácticos realizados en campo con instructores certificados.',
      },
      {
        number: '2 Años',
        label: 'Validez',
        color: 'from-primary to-accent',
        concept: 'Certificaciones con validez oficial por dos años.',
      },
    ],
  },

  // Specialties Section
  specialties: {
    title: 'Especialidades',
    subtitle: 'Técnicas',
    description: 'Programas avanzados para roles especializados',
    items: [
      {
        title: 'Trabajos de Alto Riesgo',
        description: 'Altura, espacios confinados, trabajos calientes y estructuras complejas',
        emoji: '⚡',
        concept: 'Programa de formación diseñado para preparar al personal que realiza actividades de alto riesgo, donde una falla operativa puede generar accidentes graves. El contenido aborda la identificación de peligros específicos, la evaluación de condiciones inseguras y la aplicación de controles preventivos, reforzando el uso adecuado de equipos de protección personal, permisos de trabajo y procedimientos operativos seguros en entornos industriales.',
        ctaConcept: 'Aprender más',
      },
      {
        title: 'Operario Eléctrico',
        description: 'Seguridad eléctrica, instalaciones y mantenimiento industrial certificado',
        emoji: '🔌',
        concept: 'Capacitación enfocada en la prevención de riesgos eléctricos durante la operación, instalación y mantenimiento de sistemas eléctricos. El programa desarrolla criterios de trabajo seguro, reconocimiento de condiciones peligrosas y prácticas responsables, promoviendo la reducción de incidentes eléctricos y la protección del personal y las instalaciones.',
        ctaConcept: 'Aprender más',
      },
      {
        title: 'Respuesta a Emergencias',
        description: 'Brigadas especializadas en control de fuego, evacuación y primeros auxilios',
        emoji: '🚨',
        concept: 'Programa orientado a preparar al personal para actuar de manera organizada y efectiva ante situaciones de emergencia. Incluye fundamentos de control inicial de incendios, evacuación segura y atención básica de primeros auxilios, fortaleciendo la capacidad de reacción, coordinación y toma de decisiones bajo presión.',
        ctaConcept: 'Aprender más',
      },
      {
        title: 'Materiales Peligrosos',
        description: 'Manejo, transporte y almacenamiento conforme a regulaciones internacionales',
        emoji: '⚠️',
        concept: 'Capacitación dirigida al manejo responsable de materiales peligrosos, considerando su identificación, clasificación, almacenamiento y manipulación segura. El programa promueve buenas prácticas operativas y medidas de control para prevenir exposiciones, derrames y eventos que puedan afectar la salud del personal, las instalaciones y el entorno.',
        ctaConcept: 'Aprender más',
      },
    ],
  },

  // CTA Section
  cta: {
    headline: 'La seguridad no espera',
    subheading: 'Empresas líderes confían en nosotros. Capacitación que transforma, entrenamiento que salva vidas, certificaciones que abren puertas. Tu empresa merece estar preparada.',
    ctaPrimary: 'Contactar por WhatsApp',
    ctaSecondary: 'Enviar Consulta',
  },

  // Button Concepts
  concepts: {
    explorar: 'Accede a un resumen detallado del servicio, sus aplicaciones y beneficios para tu empresa.',
    verServicios: 'Descubre todas las soluciones de capacitación y entrenamiento disponibles para distintos niveles de riesgo.',
    aprenderMas: 'Información ampliada sobre el programa, metodología y resultados esperados.',
  },

  // Contact Section
  contactSection: {
    title: 'Contacto',
    subtitle: 'Directo',
    subheading: 'Nos ponemos en contacto en menos de 24 horas',
    contacts: [
      { icon: 'Phone', title: 'WhatsApp', content: '+51 920 285 090' },
      { icon: 'Mail', title: 'Email', content: 'eimindustrialsexurityweb@gmail.com' },
      { icon: 'MapPin', title: 'Ubicación', content: 'Lima ,Lurín, Perú' },
    ],
    form: {
      title: 'Solicita Información',
      company_placeholder: 'Nombre de tu empresa',
      email_placeholder: 'Tu email',
      message_placeholder: 'Cuéntanos sobre tus necesidades...',
      submit: 'Enviar Solicitud',
    },
  },

  // Footer
  footer: {
    company_description: 'Capacitación y entrenamiento de seguridad que salva vidas.',
    copyright: '© 2026 E&M Industrial Security. Que el peligro te encuentre preparado.',
    sections: [
      {
        title: 'Servicios',
        items: ['Brigadas', 'Capacitación', 'MATPEL'],
      },
      {
        title: 'Empresa',
        items: ['Nosotros', 'Blog', 'Contacto'],
      },
      {
        title: 'Legal',
        items: ['Privacidad', 'Términos', 'Cookies'],
      },
    ],
  },
};
