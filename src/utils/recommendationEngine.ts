import { QuizAnswers, QUIZ_QUESTIONS } from '../data/quizData';

export interface SensitivityValues {
  geral: number;
  pontoVermelho: number;
  mira2x: number;
  mira4x: number;
  miraAwm: number;
  olhadinha: number;
}

export interface HudRecommendation {
  recommendedFingers: string;
  fingerReason: string;
  layoutTitle: string;
  fireButtonSize: number;
  fireButtonHeightNote: string;
  transparencyRange: string;
  buttonPlacements: {
    control: string;
    size: string;
    position: string;
  }[];
}

export interface GraphicsRecommendation {
  quality: 'Suave' | 'Padrão' | 'Ultra';
  highRes: 'Desligado' | 'Normal' | 'Alto';
  shadow: 'Desligado' | 'Ligado';
  fps: 'Normal' | 'Alto';
  filter: string;
  rationale: string;
}

export interface PersonalizedPack {
  profileTitle: string;
  profileSummary: string;
  answerLabels: Record<string, string>;
  sensitivity: SensitivityValues;
  sensitivityNote: string;
  hud: HudRecommendation;
  graphics: GraphicsRecommendation;
  tips: {
    title: string;
    description: string;
  }[];
  calibrationRule: string;
}

function clamp(value: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, Math.round(value)));
}

function getLabel(questionId: string, value?: string): string {
  const q = QUIZ_QUESTIONS.find((item) => item.id === questionId);
  const opt = q?.options.find((o) => o.value === value);
  return opt?.label ?? 'Não especificado';
}

export function generatePersonalizedPack(answers: QuizAnswers): PersonalizedPack {
  const playstyle = answers.playstyle ?? 'equilibrado';
  const goal = answers.goal ?? 'capas';
  const currentSensitivity = answers.currentSensitivity ?? 'media';
  const device = answers.device ?? 'android_intermedio';
  const fingers = answers.fingers ?? '2_dedos';
  const currentHud = answers.currentHud ?? 'personalizado';
  const difficulty = answers.difficulty ?? 'dar_capa';
  const aimStyle = answers.aimStyle ?? 'arrasto';
  const graphicsPreference = answers.graphicsPreference ?? 'equilibrio';
  const gameVersion = answers.gameVersion ?? 'normal';

  // Base sensitivity calibrated on Free Fire 0-200 scale
  let geral = 168;
  let pontoVermelho = 158;
  let mira2x = 150;
  let mira4x = 136;
  let miraAwm = 96;
  let olhadinha = 140;

  // 1. Playstyle adjustments
  if (playstyle === 'agressivo') {
    geral += 16;
    pontoVermelho += 14;
    mira2x += 10;
    mira4x += 6;
    olhadinha += 20;
  } else if (playstyle === 'defensivo') {
    geral -= 8;
    pontoVermelho -= 6;
    mira2x += 4;
    mira4x += 8;
  } else if (playstyle === 'sniper') {
    geral -= 6;
    pontoVermelho -= 8;
    mira2x -= 4;
    mira4x += 10;
    miraAwm += 26;
    olhadinha += 8;
  }

  // 2. Goal adjustments
  if (goal === 'capas') {
    geral += 6;
    pontoVermelho += 8;
  } else if (goal === 'precisao') {
    geral -= 6;
    mira2x -= 6;
    mira4x -= 8;
  } else if (goal === 'arrasto') {
    geral += 4;
    pontoVermelho += 6;
    mira2x += 4;
  } else if (goal === 'estabilidade') {
    geral -= 10;
    pontoVermelho -= 6;
    mira2x -= 6;
    mira4x -= 6;
  }

  // 3. Current sensitivity preference
  if (currentSensitivity === 'baixa') {
    geral -= 16;
    pontoVermelho -= 14;
    mira2x -= 12;
    mira4x -= 12;
    miraAwm -= 10;
  } else if (currentSensitivity === 'alta') {
    geral += 8;
    pontoVermelho += 8;
    mira2x += 6;
    mira4x += 6;
  } else if (currentSensitivity === 'muito_alta') {
    geral += 16;
    pontoVermelho += 14;
    mira2x += 12;
    mira4x += 10;
  }

  // 4. Device hardware calibration
  if (device === 'android_basico') {
    // Basic Android needs slightly higher base sensitivity to compensate for lower touch polling
    geral += 10;
    pontoVermelho += 10;
    mira2x += 8;
    mira4x += 6;
  } else if (device === 'android_potente') {
    // High refresh rate screens respond faster; keep controlled
    geral -= 4;
    mira2x -= 2;
  } else if (device === 'iphone') {
    // iOS touch curve is naturally snappy; avoid excessive overshoot
    geral -= 12;
    pontoVermelho -= 10;
    mira2x -= 8;
    mira4x -= 8;
    miraAwm -= 6;
  }

  // 7. Biggest difficulty compensation
  if (difficulty === 'dar_capa') {
    geral += 6;
    pontoVermelho += 6;
  } else if (difficulty === 'recuo') {
    geral -= 8;
    pontoVermelho -= 6;
    mira2x -= 8;
    mira4x -= 8;
  } else if (difficulty === 'puxadas_rapidas') {
    geral += 10;
    olhadinha += 14;
  } else if (difficulty === 'acompanhar_inimigos') {
    mira2x += 8;
    mira4x += 8;
  } else if (difficulty === 'mira_estavel') {
    geral -= 10;
    mira2x -= 6;
    mira4x -= 10;
  }

  // 8. Aim style
  if (aimStyle === 'precisao') {
    mira2x -= 8;
    mira4x -= 10;
    miraAwm -= 6;
  } else if (aimStyle === 'rapida') {
    geral += 6;
    pontoVermelho += 6;
  } else if (aimStyle === 'aprendendo') {
    geral = Math.min(geral, 170);
    mira2x = Math.min(mira2x, 154);
    mira4x = Math.min(mira4x, 142);
  }

  // 10. Game version minor response adjustment
  if (gameVersion === 'max') {
    geral += 2;
    pontoVermelho += 2;
  }

  const sensitivity: SensitivityValues = {
    geral: clamp(geral, 115, 198),
    pontoVermelho: clamp(pontoVermelho, 110, 196),
    mira2x: clamp(mira2x, 105, 192),
    mira4x: clamp(mira4x, 95, 188),
    miraAwm: clamp(miraAwm, 65, 160),
    olhadinha: clamp(olhadinha, 90, 195),
  };

  // Recommended fingers & HUD logic (coherent with Q5, Q6, Q1, Q7)
  let recommendedFingers = '2 dedos';
  let fingerReason = 'Mantém a tua pegada actual para consolidar precisão sem perder tempo de adaptação.';
  let fireButtonSize = 52;
  let fireButtonHeightNote = 'Posiciona o botão de tiro ligeiramente abaixo do centro direito (zona inferior média) para teres espaço vertical livre ao arrastar.';

  if (fingers === '2_dedos') {
    if (playstyle === 'agressivo' && difficulty === 'puxadas_rapidas') {
      recommendedFingers = '2 dedos (com transição opcional para 3 dedos)';
      fingerReason = 'Para jogadas de rush rápido, manter 2 dedos bem posicionados resolve o imediato, mas adicionar o indicador esquerdo para agachar ou gelo acelera a tua resposta.';
    } else {
      recommendedFingers = '2 dedos';
      fingerReason = 'Permite controlo estável com os dois polegares e evita toques acidentais enquanto aperfeiçoas o arrasto da mira.';
    }
    fireButtonSize = playstyle === 'agressivo' ? 54 : 50;
  } else if (fingers === '3_dedos') {
    recommendedFingers = '3 dedos';
    fingerReason = 'Excelente equilíbrio: o indicador esquerdo assume a parede de gelo ou o salto, deixando o polegar direito 100% focado no disparo e na subida da mira.';
    fireButtonSize = 48;
  } else if (fingers === '4_dedos') {
    recommendedFingers = '4 dedos';
    fingerReason = 'Configuração competitiva completa: separas movimentação, mira, agachamento e tiro em dedos independentes para reagir sem soltar a câmara.';
    fireButtonSize = 46;
  } else {
    recommendedFingers = '5 dedos';
    fingerReason = 'Maximiza a velocidade de troca de armas, agachamento e colocação de gelo em simultâneo com o disparo.';
    fireButtonSize = 44;
  }

  if (currentHud === 'sem_hud' || currentHud === 'classico') {
    fingerReason += ' Como ainda não tens um HUD consolidado, começa com botões maiores e reduz o tamanho gradualmente após 3 dias de treino.';
    fireButtonSize += 4;
  }

  if (device === 'iphone') {
    fireButtonSize -= 2;
  }

  const layoutTitle =
    playstyle === 'agressivo'
      ? 'HUD de Reacção Rápida para Curta e Média Distância'
      : playstyle === 'sniper'
        ? 'HUD de Precisão para Troca Rápida e Mira Aberta'
        : playstyle === 'defensivo'
          ? 'HUD de Cobertura e Controlo de Posição'
          : 'HUD Equilibrado Multiuso';

  const hud: HudRecommendation = {
    recommendedFingers,
    fingerReason,
    layoutTitle,
    fireButtonSize: clamp(fireButtonSize, 40, 64),
    fireButtonHeightNote,
    transparencyRange: currentHud === 'sem_hud' || currentHud === 'classico' ? '65% a 75% (fase inicial)' : '35% a 50% (visão limpa)',
    buttonPlacements: [
      {
        control: 'Botão de Tiro Principal',
        size: `${clamp(fireButtonSize, 40, 64)}%`,
        position: 'Quadrante inferior direito, com margem livre acima para arrasto vertical contínuo.',
      },
      {
        control: 'Analógico (Movimentação)',
        size: '42% a 46%',
        position: 'Quadrante inferior esquerdo, afastado da borda para evitar travamentos do polegar.',
      },
      {
        control: 'Botão de Mira (Scope)',
        size: '44% a 50%',
        position:
          fingers === '2_dedos'
            ? 'Acima do botão de tiro, acessível pelo polegar direito sem cobrir o centro do ecrã.'
            : 'Topo direito para accionamento independente com o indicador direito.',
      },
      {
        control: 'Agachar & Parede de Gelo',
        size: '50% a 56%',
        position:
          fingers === '2_dedos'
            ? 'Lado esquerdo próximo ao analógico ou abaixo da mira para combos ágeis.'
            : 'Topo esquerdo para uso com o indicador esquerdo durante a movimentação.',
      },
    ],
  };

  // Graphics logic (coherent with Q4 device, Q9 graphicsPreference, Q10 gameVersion)
  let quality: 'Suave' | 'Padrão' | 'Ultra' = 'Padrão';
  let highRes: 'Desligado' | 'Normal' | 'Alto' = 'Normal';
  let shadow: 'Desligado' | 'Ligado' = 'Desligado';
  let fps: 'Normal' | 'Alto' = 'Alto';
  let filter = 'Vívido';
  let rationale = '';

  if (device === 'android_basico') {
    quality = graphicsPreference === 'qualidade' && gameVersion === 'normal' ? 'Padrão' : 'Suave';
    highRes = 'Desligado';
    shadow = 'Desligado';
    fps = graphicsPreference === 'desempenho' || graphicsPreference === 'nao_sei' ? 'Alto' : 'Alto';
    filter = 'Clássico';
    rationale =
      'Em Android básico, priorizar gráficos Suave com FPS Alto evita quedas de fotogramas e aquecimento, garantindo que a puxada da mira responda de forma linear.';
  } else if (device === 'android_intermedio') {
    if (graphicsPreference === 'desempenho') {
      quality = 'Suave';
      highRes = 'Desligado';
      shadow = 'Desligado';
      fps = 'Alto';
    } else if (graphicsPreference === 'qualidade') {
      quality = gameVersion === 'max' ? 'Padrão' : 'Ultra';
      highRes = 'Normal';
      shadow = 'Desligado';
      fps = 'Alto';
    } else {
      quality = 'Padrão';
      highRes = 'Normal';
      shadow = 'Desligado';
      fps = 'Alto';
    }
    rationale =
      'O Android intermédio entrega o melhor rendimento em Padrão ou Suave com FPS Alto, mantendo nitidez suficiente para avistar inimigos à distância sem engasgos.';
  } else {
    // Android potente or iPhone
    if (graphicsPreference === 'desempenho') {
      quality = 'Padrão';
      highRes = 'Normal';
      shadow = 'Desligado';
      fps = 'Alto';
      rationale =
        'Mesmo com hardware potente, usar Padrão + FPS Alto reduz consumo de bateria e aquecimento em sessões longas, preservando resposta tátil constante.';
    } else if (graphicsPreference === 'qualidade') {
      quality = 'Ultra';
      highRes = 'Alto';
      shadow = gameVersion === 'max' ? 'Ligado' : 'Desligado';
      fps = 'Alto';
      rationale =
        'O teu dispositivo suporta Ultra com FPS Alto com estabilidade. Mantém atenção à temperatura após 40 minutos para evitar redução automática de brilho.';
    } else {
      quality = 'Ultra';
      highRes = 'Normal';
      shadow = 'Desligado';
      fps = 'Alto';
      rationale =
        'Equilíbrio ideal para dispositivos potentes: definição limpa do modo Ultra com sombras desligadas para preservar visibilidade máxima e fluidez.';
    }
  }

  const graphics: GraphicsRecommendation = {
    quality,
    highRes,
    shadow,
    fps,
    filter,
    rationale,
  };

  // Specific tips built from answers
  const tips: { title: string; description: string }[] = [];

  if (playstyle === 'agressivo') {
    tips.push({
      title: 'Ritmo de Aproximação em Curta Distância',
      description:
        'Em confrontos de rush, puxa o botão de tiro em movimento curto e firme para cima na direcção do ombro do adversário, evitando disparos contínuos parados.',
    });
  } else if (playstyle === 'sniper') {
    tips.push({
      title: 'Troca Rápida e Alinhamento de AWM',
      description:
        'Mantém a mira branca centrada na altura do peito antes de abrir a AWM; isso reduz o deslocamento necessário no instante do disparo.',
    });
  } else if (playstyle === 'defensivo') {
    tips.push({
      title: 'Controlo de Ângulo e Pré-Mira',
      description:
        'Antes de sair da cobertura, alinha o ponto central do ecrã na altura onde o adversário vai surgir para precisar de menos correcção lateral.',
    });
  } else {
    tips.push({
      title: 'Adaptação entre Curta e Média Distância',
      description:
        'Em média distância faz rajadas curtas de 3 a 5 balas e reposiciona o dedo no botão de tiro antes da próxima série.',
    });
  }

  if (difficulty === 'dar_capa') {
    tips.push({
      title: 'Correcção da Mira Presa no Peito',
      description:
        'Se a mira trava no peito, posiciona o botão de tiro 10% mais baixo no ecrã para ganhares curso vertical e sobe a Geral em blocos de 4 pontos no campo de treino.',
    });
  } else if (difficulty === 'recuo') {
    tips.push({
      title: 'Controlo de Recuo nas Rajadas',
      description:
        'Se os tiros passam acima da cabeça, não puxes o botão até ao topo do ecrã. Usa puxada média e solta o disparo após 4 balas para reiniciar a dispersão.',
    });
  } else if (difficulty === 'puxadas_rapidas') {
    tips.push({
      title: 'Velocidade de Reacção sem Perder Eixo',
      description:
        'Pratica girar 90 graus e disparar num único movimento contínuo no campo de treino com alvos laterais para sincronizar a Geral com o teu polegar.',
    });
  } else if (difficulty === 'acompanhar_inimigos') {
    tips.push({
      title: 'Seguimento em Alvos Móveis',
      description:
        'Ao acompanhar inimigos a correr lateralmente, faz um arrasto em formato de meia-lua na direcção do movimento em vez de puxar apenas em linha recta.',
    });
  } else {
    tips.push({
      title: 'Estabilidade da Câmara em Trocações',
      description:
        'Evita alterar a sensibilidade a cada partida perdida. Testa um único ajuste durante pelo menos 15 minutos no campo de treino antes de mexer novamente.',
    });
  }

  tips.push({
    title: 'Disciplina de Calibração para o Teu Dispositivo',
    description: `Com ${getLabel('device', device)} e ${getLabel('gameVersion', gameVersion)}, limpa o ecrã antes de jogar e desactiva notificações flutuantes que interrompam o arrasto do dedo.`,
  });

  const profileTitle = `${getLabel('playstyle', playstyle)} · ${getLabel('device', device)}`;
  const profileSummary = `Perfil gerado para foco em "${getLabel('goal', goal)}", superando a dificuldade de "${getLabel('difficulty', difficulty).toLowerCase()}" com ${getLabel('fingers', fingers)} no ${getLabel('gameVersion', gameVersion)}.`;

  return {
    profileTitle,
    profileSummary,
    answerLabels: {
      playstyle: getLabel('playstyle', playstyle),
      goal: getLabel('goal', goal),
      currentSensitivity: getLabel('currentSensitivity', currentSensitivity),
      device: getLabel('device', device),
      fingers: getLabel('fingers', fingers),
      currentHud: getLabel('currentHud', currentHud),
      difficulty: getLabel('difficulty', difficulty),
      aimStyle: getLabel('aimStyle', aimStyle),
      graphicsPreference: getLabel('graphicsPreference', graphicsPreference),
      gameVersion: getLabel('gameVersion', gameVersion),
    },
    sensitivity,
    sensitivityNote:
      'Estes valores são referências iniciais calibradas para a escala actual do Free Fire (0–200) com base nas tuas 10 respostas. O desempenho real depende da adaptação em treino e da resposta específica do teu ecrã.',
    hud,
    graphics,
    tips,
    calibrationRule:
      difficulty === 'recuo' || difficulty === 'mira_estavel'
        ? 'Se sentires a mira a passar da cabeça, reduz a Geral e o Ponto Vermelho em 4 pontos de cada vez.'
        : 'Se a mira continuar a parar no peito, aumenta a Geral em 4 pontos e testa 10 disparos seguidos em movimento.',
  };
}
