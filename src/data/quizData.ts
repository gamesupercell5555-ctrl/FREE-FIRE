export type QuizQuestionId =
  | 'playstyle'
  | 'goal'
  | 'currentSensitivity'
  | 'device'
  | 'fingers'
  | 'currentHud'
  | 'difficulty'
  | 'aimStyle'
  | 'graphicsPreference'
  | 'gameVersion';

export interface QuizOption {
  value: string;
  label: string;
  detail: string;
}

export interface QuizQuestion {
  id: QuizQuestionId;
  number: number;
  title: string;
  subtitle: string;
  options: QuizOption[];
}

export type QuizAnswers = Partial<Record<QuizQuestionId, string>>;

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 'playstyle',
    number: 1,
    title: 'QUAL É O TEU ESTILO DE JOGO?',
    subtitle: 'Define como costumas abordar os combates e controlar a distância.',
    options: [
      { value: 'agressivo', label: 'Agressivo (Rush)', detail: 'Pressão constante e confrontos de curta distância' },
      { value: 'equilibrado', label: 'Equilibrado', detail: 'Alternas entre trocação média e avanços calculados' },
      { value: 'defensivo', label: 'Defensivo', detail: 'Priorizas posicionamento, cobertura e leitura de zona' },
      { value: 'sniper', label: 'Sniper', detail: 'Foco em longa distância, AWM e precisão cirúrgica' },
    ],
  },
  {
    id: 'goal',
    number: 2,
    title: 'QUAL É O TEU PRINCIPAL OBJECTIVO?',
    subtitle: 'Escolhe a melhoria que terá mais impacto imediato nas tuas partidas.',
    options: [
      { value: 'capas', label: 'Acertar mais capas', detail: 'Melhorar a subida de mira até à altura da cabeça' },
      { value: 'precisao', label: 'Melhorar a precisão', detail: 'Evitar tiros espalhados e falhas em rajadas' },
      { value: 'arrasto', label: 'Melhorar o controlo do arrasto', detail: 'Regular a velocidade do dedo ao puxar a mira' },
      { value: 'estabilidade', label: 'Ter mais estabilidade na mira', detail: 'Segurar a mira firme mesmo em trocas prolongadas' },
    ],
  },
  {
    id: 'currentSensitivity',
    number: 3,
    title: 'QUAL É A SENSIBILIDADE QUE MAIS UTILIZAS?',
    subtitle: 'Indica o nível actual com que te sentes mais habituado a jogar.',
    options: [
      { value: 'baixa', label: 'Baixa', detail: 'Movimentos mais pesados e controlados no ecrã' },
      { value: 'media', label: 'Média', detail: 'Equilíbrio entre giro de câmara e controlo de mira' },
      { value: 'alta', label: 'Alta', detail: 'Resposta rápida para virar e puxar com pouco arrasto' },
      { value: 'muito_alta', label: 'Muito alta', detail: 'Sensibilidade próxima do máximo para reacções instantâneas' },
      { value: 'nao_sei', label: 'Não sei qual utilizar', detail: 'Precisas de uma base inicial equilibrada para testar' },
    ],
  },
  {
    id: 'device',
    number: 4,
    title: 'EM QUE DISPOSITIVO JOGAS?',
    subtitle: 'A resposta tátil e a taxa de actualização mudam bastante conforme o telemóvel.',
    options: [
      { value: 'android_basico', label: 'Android básico', detail: 'Ecrã 60Hz padrão e memória limitada' },
      { value: 'android_intermedio', label: 'Android intermédio', detail: 'Bom desempenho geral e toque consistente' },
      { value: 'android_potente', label: 'Android potente', detail: 'Ecrã de alta resposta (90Hz/120Hz+) e processador rápido' },
      { value: 'iphone', label: 'iPhone', detail: 'Alta precisão de toque iOS e curva de aceleração própria' },
    ],
  },
  {
    id: 'fingers',
    number: 5,
    title: 'QUANTOS DEDOS UTILIZAS PARA JOGAR?',
    subtitle: 'A distribuição dos botões deve respeitar a tua ergonomia actual.',
    options: [
      { value: '2_dedos', label: '2 dedos', detail: 'Polegares esquerdo e direito em pegada clássica' },
      { value: '3_dedos', label: '3 dedos', detail: 'Um indicador adicional para tiro, mira ou gelo rápido' },
      { value: '4_dedos', label: '4 dedos', detail: 'Pegada claw completa para acções simultâneas' },
      { value: '5_dedos', label: '5 dedos', detail: 'Controlo avançado com máxima independência de comandos' },
    ],
  },
  {
    id: 'currentHud',
    number: 6,
    title: 'COMO ESTÁ CONFIGURADO O TEU HUD?',
    subtitle: 'Ajuda-nos a saber se já tens memória muscular formada ou vais começar um novo.',
    options: [
      { value: 'classico', label: 'HUD clássico', detail: 'Layout padrão original do jogo' },
      { value: 'personalizado', label: 'HUD personalizado', detail: 'Já alteraste alguns botões ao teu gosto' },
      { value: 'hud_3', label: 'HUD de 3 dedos', detail: 'Adaptado com botão superior de apoio' },
      { value: 'hud_4', label: 'HUD de 4 dedos', detail: 'Botões superiores esquerdo e direito configurados' },
      { value: 'hud_5', label: 'HUD de 5 dedos', detail: 'Distribuição avançada para múltiplos toques' },
      { value: 'sem_hud', label: 'Ainda não tenho um HUD definido', detail: 'Queres uma estrutura recomendada do zero' },
    ],
  },
  {
    id: 'difficulty',
    number: 7,
    title: 'QUAL É A TUA MAIOR DIFICULDADE?',
    subtitle: 'Identificar o erro mais frequente permite calibrar a força de puxada correcta.',
    options: [
      { value: 'dar_capa', label: 'Dar capa', detail: 'A mira fica presa no peito e não sobe com consistência' },
      { value: 'recuo', label: 'Controlar o recuo', detail: 'Os tiros espalham ou a mira passa acima da cabeça' },
      { value: 'puxadas_rapidas', label: 'Fazer puxadas rápidas', detail: 'Demoras a responder quando o inimigo aparece de perto' },
      { value: 'acompanhar_inimigos', label: 'Acompanhar inimigos em movimento', detail: 'Perdes a mira quando o adversário corre ou salta' },
      { value: 'mira_estavel', label: 'Manter a mira estável', detail: 'A câmara treme demasiado durante os disparos' },
    ],
  },
  {
    id: 'aimStyle',
    number: 8,
    title: 'QUAL É O TEU ESTILO DE MIRA?',
    subtitle: 'Cada técnica exige um comportamento diferente entre Geral, Ponto Vermelho e 2X/4X.',
    options: [
      { value: 'precisao', label: 'Mira de precisão', detail: 'Controle manual em mira aberta sem depender tanto da assistência' },
      { value: 'arrasto', label: 'Mira de arrasto', detail: 'Puxada vertical controlada no botão de disparo' },
      { value: 'rapida', label: 'Mira rápida', detail: 'Movimentos curtos e velozes com troca ágil de alvo' },
      { value: 'aprendendo', label: 'Ainda estou a aprender', detail: 'Procuras uma configuração previsível para ganhar confiança' },
    ],
  },
  {
    id: 'graphicsPreference',
    number: 9,
    title: 'COMO PREFERES AS CONFIGURAÇÕES GRÁFICAS?',
    subtitle: 'Fluidez constante evita travamentos no momento exacto da puxada.',
    options: [
      { value: 'desempenho', label: 'Desempenho e fluidez', detail: 'Prioridade máxima em FPS estáveis e zero lag' },
      { value: 'equilibrio', label: 'Equilíbrio entre gráficos e desempenho', detail: 'Boa nitidez mantendo resposta suave no combate' },
      { value: 'qualidade', label: 'Melhor qualidade visual', detail: 'Texturas detalhadas e melhor definição à distância' },
      { value: 'nao_sei', label: 'Não sei qual é a melhor opção', detail: 'Recomendação segura adaptada ao teu dispositivo' },
    ],
  },
  {
    id: 'gameVersion',
    number: 10,
    title: 'QUAL É A TUA VERSÃO DO FREE FIRE?',
    subtitle: 'O peso gráfico e a sensação de resposta variam entre as duas versões.',
    options: [
      { value: 'normal', label: 'Free Fire normal', detail: 'Versão leve focada em compatibilidade e fluidez' },
      { value: 'max', label: 'Free Fire MAX', detail: 'Versão com animações e texturas de alta definição' },
    ],
  },
];

export const PROCESSING_STEPS = [
  'Analisando o teu estilo de jogo...',
  'Identificando as tuas necessidades...',
  'Preparando recomendações de sensibilidade...',
  'Organizando os teus ajustes de HUD...',
  'Finalizando o teu pack personalizado...',
];
