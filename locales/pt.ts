export const pt = {
  // App
  app: {
    name: 'Moto Pátio',
  },

  // Navegação
  navigation: {
    home: 'Início',
    notifications: 'Notificações',
    settings: 'Configurações',
    about: 'Sobre',
  },

  // Tela Inicial
  inicial: {
    subtitle: 'Gerenciamento de Motos de Pátio',
    getStarted: 'Começar',
  },

  // Login
  login: {
    title: 'Bem-vindo',
    subtitle: 'Faça login para continuar',
    email: 'Email',
    emailPlaceholder: 'seu@email.com',
    password: 'Senha',
    passwordPlaceholder: 'Digite sua senha',
    button: 'Entrar',
    forgotPassword: 'Esqueceu a senha?',
    noAccount: 'Não tem uma conta?',
    signup: 'Cadastre-se',
    success: 'Login realizado com sucesso!',
    errors: {
      emailRequired: 'Email é obrigatório',
      emailInvalid: 'Email inválido',
      passwordRequired: 'Senha é obrigatória',
      passwordLength: 'Senha deve ter no mínimo 6 caracteres',
      loginFailed: 'Erro ao fazer login',
    },
  },

  // Home
  home: {
    greeting: 'Olá',
    loading: 'Carregando motos...',
    noMotos: 'Nenhuma moto cadastrada',
  },

  // Detalhes da Moto
  motoDetail: {
    loading: 'Carregando...',
    year: 'Ano',
    mileage: 'Quilometragem',
    color: 'Cor',
    status: 'Status',
    description: 'Descrição',
    deleteTitle: 'Excluir Moto',
    deleteMessage: 'Tem certeza que deseja excluir esta moto?',
  },

  // Cadastro/Edição de Moto
  registerMoto: {
    createTitle: 'Cadastrar Moto',
    editTitle: 'Editar Moto',
    addImage: 'Adicionar Foto',
    brand: 'Marca',
    brandPlaceholder: 'Ex: Honda',
    model: 'Modelo',
    modelPlaceholder: 'Ex: CB 500',
    year: 'Ano',
    mileage: 'Quilometragem',
    color: 'Cor',
    colorPlaceholder: 'Ex: Vermelha',
    price: 'Preço',
    status: 'Status',
    description: 'Descrição',
    descriptionPlaceholder: 'Informações adicionais...',
    imagePermission: 'Permissão de acesso à galeria necessária',
    createSuccess: 'Moto cadastrada com sucesso!',
    updateSuccess: 'Moto atualizada com sucesso!',
    errors: {
      brandRequired: 'Marca é obrigatória',
      modelRequired: 'Modelo é obrigatório',
      yearInvalid: 'Ano inválido',
      mileageInvalid: 'Quilometragem inválida',
      colorRequired: 'Cor é obrigatória',
      priceInvalid: 'Preço inválido',
    },
  },

  // Notificações
  notifications: {
    title: 'Notificações',
    clearAll: 'Limpar Tudo',
    empty: 'Nenhuma notificação',
  },

  // Configurações
  settings: {
    appearance: 'Aparência',
    darkMode: 'Modo Escuro',
    darkModeOn: 'Tema escuro ativado',
    darkModeOff: 'Tema claro ativado',
    language: 'Idioma',
    account: 'Conta',
    logout: 'Sair',
  },

  // Sobre
  about: {
    version: 'Versão',
    description: 'Descrição',
    descriptionText: 'Sistema completo para gerenciamento de motos de pátio com funcionalidades avançadas.',
    features: {
      title: 'Funcionalidades',
      crud: 'CRUD completo de motos',
      notifications: 'Notificações em tempo real',
      i18n: 'Suporte a PT/ES',
      theme: 'Tema claro/escuro',
    },
    technologies: 'Tecnologias',
    contact: 'Contato',
    github: 'Ver no GitHub',
    support: 'Suporte',
    madeWith: 'Feito com',
  },

  // Comum
  common: {
    available: 'Disponível',
    unavailable: 'Indisponível',
    cancel: 'Cancelar',
    save: 'Salvar',
    create: 'Criar',
    edit: 'Editar',
    delete: 'Excluir',
    confirm: 'Confirmar',
    back: 'Voltar',
    loading: 'Carregando...',
  },

  // Erros
  error: {
    title: 'Erro',
    loadMoto: 'Erro ao carregar moto',
    createMoto: 'Erro ao criar moto',
    updateMoto: 'Erro ao atualizar moto',
    deleteMoto: 'Erro ao excluir moto',
  },
};
