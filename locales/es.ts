export const es = {
  // App
  app: {
    name: 'Moto Patio',
  },

  // Navegación
  navigation: {
    home: 'Inicio',
    notifications: 'Notificaciones',
    settings: 'Configuración',
    about: 'Acerca de',
  },

  // Pantalla Inicial
  inicial: {
    subtitle: 'Gestión de Motos de Patio',
    getStarted: 'Comenzar',
  },

  // Login
  login: {
    title: 'Bienvenido',
    subtitle: 'Inicie sesión para continuar',
    email: 'Correo Electrónico',
    emailPlaceholder: 'tu@email.com',
    password: 'Contraseña',
    passwordPlaceholder: 'Ingrese su contraseña',
    button: 'Ingresar',
    forgotPassword: '¿Olvidó su contraseña?',
    noAccount: '¿No tiene una cuenta?',
    signup: 'Registrarse',
    success: '¡Inicio de sesión exitoso!',
    errors: {
      emailRequired: 'El correo es obligatorio',
      emailInvalid: 'Correo inválido',
      passwordRequired: 'La contraseña es obligatoria',
      passwordLength: 'La contraseña debe tener al menos 6 caracteres',
      loginFailed: 'Error al iniciar sesión',
    },
  },

  // Home
  home: {
    greeting: 'Hola',
    loading: 'Cargando motos...',
    noMotos: 'No hay motos registradas',
  },

  // Detalles de la Moto
  motoDetail: {
    loading: 'Cargando...',
    year: 'Año',
    mileage: 'Kilometraje',
    color: 'Color',
    status: 'Estado',
    description: 'Descripción',
    deleteTitle: 'Eliminar Moto',
    deleteMessage: '¿Está seguro de que desea eliminar esta moto?',
  },

  // Registro/Edición de Moto
  registerMoto: {
    createTitle: 'Registrar Moto',
    editTitle: 'Editar Moto',
    addImage: 'Agregar Foto',
    brand: 'Marca',
    brandPlaceholder: 'Ej: Honda',
    model: 'Modelo',
    modelPlaceholder: 'Ej: CB 500',
    year: 'Año',
    mileage: 'Kilometraje',
    color: 'Color',
    colorPlaceholder: 'Ej: Roja',
    price: 'Precio',
    status: 'Estado',
    description: 'Descripción',
    descriptionPlaceholder: 'Información adicional...',
    imagePermission: 'Se requiere permiso de acceso a la galería',
    createSuccess: '¡Moto registrada exitosamente!',
    updateSuccess: '¡Moto actualizada exitosamente!',
    errors: {
      brandRequired: 'La marca es obligatoria',
      modelRequired: 'El modelo es obligatorio',
      yearInvalid: 'Año inválido',
      mileageInvalid: 'Kilometraje inválido',
      colorRequired: 'El color es obligatorio',
      priceInvalid: 'Precio inválido',
    },
  },

  // Notificaciones
  notifications: {
    title: 'Notificaciones',
    clearAll: 'Limpiar Todo',
    empty: 'No hay notificaciones',
  },

  // Configuración
  settings: {
    appearance: 'Apariencia',
    darkMode: 'Modo Oscuro',
    darkModeOn: 'Tema oscuro activado',
    darkModeOff: 'Tema claro activado',
    language: 'Idioma',
    account: 'Cuenta',
    logout: 'Salir',
  },

  // Acerca de
  about: {
    version: 'Versión',
    description: 'Descripción',
    descriptionText: 'Sistema completo para gestión de motos de patio con funcionalidades avanzadas.',
    features: {
      title: 'Funcionalidades',
      crud: 'CRUD completo de motos',
      notifications: 'Notificaciones en tiempo real',
      i18n: 'Soporte PT/ES',
      theme: 'Tema claro/oscuro',
    },
    technologies: 'Tecnologías',
    contact: 'Contacto',
    github: 'Ver en GitHub',
    support: 'Soporte',
    madeWith: 'Hecho con',
  },

  // Común
  common: {
    available: 'Disponible',
    unavailable: 'No disponible',
    cancel: 'Cancelar',
    save: 'Guardar',
    create: 'Crear',
    edit: 'Editar',
    delete: 'Eliminar',
    confirm: 'Confirmar',
    back: 'Volver',
    loading: 'Cargando...',
  },

  // Errores
  error: {
    title: 'Error',
    loadMoto: 'Error al cargar moto',
    createMoto: 'Error al crear moto',
    updateMoto: 'Error al actualizar moto',
    deleteMoto: 'Error al eliminar moto',
  },
};
