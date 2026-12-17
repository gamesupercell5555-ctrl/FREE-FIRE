import { jsPDF } from 'jspdf';
import { PersonalizedPack } from './recommendationEngine';

// Helper to draw dark gamer background and top/bottom brand frame on each A4 page
function drawPageChrome(doc: jsPDF, pageNumber: number, totalPages: number, sectionTitle: string) {
  const pageWidth = doc.internal.pageSize.getWidth(); // 210mm
  const pageHeight = doc.internal.pageSize.getHeight(); // 297mm

  // Deep obsidian canvas
  doc.setFillColor(8, 8, 12);
  doc.rect(0, 0, pageWidth, pageHeight, 'F');

  // Top crimson/orange accent strip
  doc.setFillColor(220, 38, 38);
  doc.rect(0, 0, pageWidth * 0.65, 3, 'F');
  doc.setFillColor(249, 115, 22);
  doc.rect(pageWidth * 0.65, 0, pageWidth * 0.35, 3, 'F');

  // Header band
  doc.setFillColor(16, 16, 22);
  doc.rect(12, 10, pageWidth - 24, 20, 'F');
  doc.setDrawColor(45, 45, 58);
  doc.setLineWidth(0.3);
  doc.rect(12, 10, pageWidth - 24, 20, 'S');

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(11);
  doc.setTextColor(249, 115, 22);
  doc.text('BRUTO AJUSTES SENSE', 17, 18.5);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8.5);
  doc.setTextColor(180, 180, 192);
  doc.text(sectionTitle, 17, 25);

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9);
  doc.setTextColor(255, 255, 255);
  doc.text(`PÁGINA ${pageNumber} DE ${totalPages}`, pageWidth - 17, 21.5, { align: 'right' });

  // Footer
  doc.setDrawColor(38, 38, 48);
  doc.line(12, pageHeight - 16, pageWidth - 12, pageHeight - 16);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8);
  doc.setTextColor(145, 145, 160);
  doc.text('BRUTO AJUSTES SENSE · Guia Personalizado para Consulta Offline', 12, pageHeight - 10);
  doc.text('Free Fire Sensibilidade & HUD', pageWidth - 12, pageHeight - 10, { align: 'right' });
}

function drawCard(doc: jsPDF, x: number, y: number, w: number, h: number, accentBorder = false) {
  doc.setFillColor(18, 18, 25);
  doc.roundedRect(x, y, w, h, 2, 2, 'F');
  doc.setDrawColor(accentBorder ? 220 : 42, accentBorder ? 58 : 42, accentBorder ? 38 : 54);
  doc.setLineWidth(accentBorder ? 0.45 : 0.3);
  doc.roundedRect(x, y, w, h, 2, 2, 'S');
}

function writeWrappedText(
  doc: jsPDF,
  text: string,
  x: number,
  y: number,
  maxWidth: number,
  lineHeight: number
): number {
  const lines = doc.splitTextToSize(text, maxWidth) as string[];
  doc.text(lines, x, y);
  return y + lines.length * lineHeight;
}

export function downloadPersonalizedEbookPdf(pack: PersonalizedPack): void {
  const doc = new jsPDF({
    orientation: 'portrait',
    unit: 'mm',
    format: 'a4',
  });

  const pageWidth = doc.internal.pageSize.getWidth();
  const contentWidth = pageWidth - 24;

  // ============================================================================
  // PÁGINA 1 — GUIA DE SENSIBILIDADE
  // ============================================================================
  drawPageChrome(doc, 1, 3, 'PÁGINA 1 · GUIA DE SENSIBILIDADE PERSONALIZADO');

  let y = 39;

  // Page 1 Main Heading
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(17);
  doc.setTextColor(255, 255, 255);
  doc.text('GUIA DE SENSIBILIDADE', 12, y);
  y += 6;

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9.5);
  doc.setTextColor(249, 115, 22);
  doc.text(`Perfil Calibrado: ${pack.profileTitle}`, 12, y);
  y += 5;

  doc.setTextColor(200, 200, 212);
  y = writeWrappedText(doc, pack.profileSummary, 12, y, contentWidth, 4.4);
  y += 4;

  // Card 1: Tabela de Sensibilidade Recomendada (Personalizada)
  drawCard(doc, 12, y, contentWidth, 64, true);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(11);
  doc.setTextColor(255, 255, 255);
  doc.text('TABELA DE SENSIBILIDADE INICIAL RECOMENDADA (ESCALA 0-200)', 17, y + 7.5);

  const tableTop = y + 12;
  const rows = [
    ['Geral', `${pack.sensitivity.geral}`, 'Controla a rotação livre da câmara e a puxada em mira aberta.'],
    ['Ponto Vermelho', `${pack.sensitivity.pontoVermelho}`, 'Define a velocidade ao puxar capa com mira sem zoom (Red Dot).'],
    ['Mira 2X', `${pack.sensitivity.mira2x}`, 'Equilibra seguimento lateral e subida em média distância.'],
    ['Mira 4X', `${pack.sensitivity.mira4x}`, 'Controla precisão e estabilidade em disparos à longa distância.'],
    ['Mira AWM', `${pack.sensitivity.miraAwm}`, 'Ajusta o movimento fino ao usar espingardas de precisão.'],
    ['Olhadinha', `${pack.sensitivity.olhadinha}`, 'Velocidade da câmara livre para vigiar flancos durante corrida.'],
  ];

  // Table header
  doc.setFillColor(30, 30, 42);
  doc.rect(17, tableTop, contentWidth - 10, 7, 'F');
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8.5);
  doc.setTextColor(249, 115, 22);
  doc.text('OPÇÃO', 20, tableTop + 4.8);
  doc.text('VALOR INICIAL', 62, tableTop + 4.8);
  doc.text('FUNÇÃO NO JOGO', 95, tableTop + 4.8);

  let rowY = tableTop + 7;
  rows.forEach(([label, val, desc], idx) => {
    if (idx % 2 === 1) {
      doc.setFillColor(23, 23, 32);
      doc.rect(17, rowY, contentWidth - 10, 7.2, 'F');
    }
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8.5);
    doc.setTextColor(255, 255, 255);
    doc.text(label, 20, rowY + 4.8);

    doc.setTextColor(249, 115, 22);
    doc.text(val, 68, rowY + 4.8);

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8);
    doc.setTextColor(205, 205, 215);
    doc.text(desc, 95, rowY + 4.8);
    rowY += 7.2;
  });

  doc.setFont('helvetica', 'italic');
  doc.setFontSize(7.8);
  doc.setTextColor(175, 175, 190);
  writeWrappedText(
    doc,
    'Nota: Valores iniciais de referência na escala 0-200 (se usares escala 0-100, divide por 2). Podem exigir adaptação conforme o teu dispositivo e memória muscular.',
    17,
    y + 58,
    contentWidth - 10,
    3.6
  );

  y += 69;

  // Card 2: Onde encontrar & Como ajustar cada opção
  drawCard(doc, 12, y, contentWidth, 54);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(10.5);
  doc.setTextColor(249, 115, 22);
  doc.text('1. ONDE ENCONTRAR E COMO AJUSTAR NO FREE FIRE', 17, y + 7.5);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8.7);
  doc.setTextColor(228, 228, 235);
  let textY = y + 14;
  textY = writeWrappedText(
    doc,
    '- Caminho no menu: Abre o Free Fire > toca na Roda Dentada (Definições) no canto superior direito > selecciona a aba "Sensibilidade".',
    17,
    textY,
    contentWidth - 10,
    4.3
  );
  textY += 1.5;
  textY = writeWrappedText(
    doc,
    '- Como ajustar: Define primeiro a Geral e o Ponto Vermelho para acertares o arrasto de curta e média distância. Em seguida, calibra 2X e 4X para evitar que a mira trema em alvos distantes. A AWM e a Olhadinha devem acompanhar o conforto do teu polegar.',
    17,
    textY,
    contentWidth - 10,
    4.3
  );
  textY += 1.5;
  writeWrappedText(
    doc,
    '- Regra para o teu perfil: ' + pack.calibrationRule,
    17,
    textY,
    contentWidth - 10,
    4.3
  );

  y += 59;

  // Card 3: Como testar no campo de treino & corrigir
  drawCard(doc, 12, y, contentWidth, 56);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(10.5);
  doc.setTextColor(249, 115, 22);
  doc.text('2. ROTINA DE TESTE NO CAMPO DE TREINO', 17, y + 7.5);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8.7);
  doc.setTextColor(228, 228, 235);
  let tY = y + 14;
  tY = writeWrappedText(
    doc,
    '- Passo 1 (Alvo Fixo): Entra na Ilha de Treino, pega na tua arma principal e dispara séries de 4 a 5 tiros a 10m, 20m e 35m. Observa onde a mira termina.',
    17,
    tY,
    contentWidth - 10,
    4.3
  );
  tY += 1.5;
  tY = writeWrappedText(
    doc,
    '- Passo 2 (Mira passa da cabeça): Se os tiros subirem acima do alvo com facilidade, reduz a opção usada (Geral, 2X ou 4X) em 3 a 5 pontos.',
    17,
    tY,
    contentWidth - 10,
    4.3
  );
  tY += 1.5;
  writeWrappedText(
    doc,
    '- Passo 3 (Mira presa no peito): Se a mira não sobe mesmo após arrasto firme, aumenta 3 a 5 pontos e verifica se o botão de tiro não está demasiado alto.',
    17,
    tY,
    contentWidth - 10,
    4.3
  );

  // ============================================================================
  // PÁGINA 2 — HUD E CONTROLO
  // ============================================================================
  doc.addPage();
  drawPageChrome(doc, 2, 3, 'PÁGINA 2 · HUD, PEGADA E CONTROLO');

  y = 39;
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(17);
  doc.setTextColor(255, 255, 255);
  doc.text('HUD E CONTROLO', 12, y);
  y += 6;

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9.5);
  doc.setTextColor(249, 115, 22);
  doc.text(`${pack.hud.layoutTitle} · Recomendação: ${pack.hud.recommendedFingers}`, 12, y);
  y += 5;

  doc.setTextColor(200, 200, 212);
  y = writeWrappedText(doc, pack.hud.fingerReason, 12, y, contentWidth, 4.4);
  y += 5;

  // Card 1: Recomendações personalizadas de botões
  drawCard(doc, 12, y, contentWidth, 62, true);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(10.5);
  doc.setTextColor(255, 255, 255);
  doc.text('POSICIONAMENTO E TAMANHO RECOMENDADO PARA O TEU HUD', 17, y + 7.5);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8.5);
  doc.setTextColor(249, 115, 22);
  doc.text(
    `Botão de Tiro Principal: ${pack.hud.fireButtonSize}%   |   Transparência sugerida: ${pack.hud.transparencyRange}`,
    17,
    y + 13.5
  );

  let hudY = y + 19.5;
  pack.hud.buttonPlacements.forEach((item) => {
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8.5);
    doc.setTextColor(255, 255, 255);
    doc.text(`${item.control} (${item.size}):`, 17, hudY);

    doc.setFont('helvetica', 'normal');
    doc.setTextColor(205, 205, 215);
    hudY = writeWrappedText(doc, item.position, 17, hudY + 4.2, contentWidth - 10, 4);
    hudY += 2;
  });

  y += 67;

  // Card 2: Como personalizar e diferenças 2, 3, 4 e 5 dedos
  drawCard(doc, 12, y, contentWidth, 72);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(10.5);
  doc.setTextColor(249, 115, 22);
  doc.text('DIFERENÇAS ENTRE JOGAR COM 2, 3, 4 E 5 DEDOS', 17, y + 7.5);

  const fingerItems = [
    [
      '2 Dedos (Clássico)',
      'Mais fácil de aprender e confortável em sessões longas. Exige boa coordenação do polegar direito para alternar tiro, mira e gelo.',
    ],
    [
      '3 Dedos (Híbrido)',
      'Adiciona o indicador esquerdo para agachar, saltar ou colocar gelo enquanto o polegar direito foca apenas no disparo e arrasto.',
    ],
    [
      '4 Dedos (Claw)',
      'Separa movimentação, mira, agachamento e tiro em dedos independentes. Ideal para movimentação rápida e troca ágil de cobertura.',
    ],
    [
      '5 Dedos (Avançado)',
      'Permite executar combos simultâneos de troca de arma, agachamento e disparo sem perder o controlo da câmara.',
    ],
  ];

  let fY = y + 14;
  fingerItems.forEach(([title, desc]) => {
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8.8);
    doc.setTextColor(255, 255, 255);
    doc.text(`- ${title}:`, 17, fY);
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8.4);
    doc.setTextColor(210, 210, 220);
    fY = writeWrappedText(doc, desc, 20, fY + 4.2, contentWidth - 13, 4);
    fY += 2.2;
  });

  y += 77;

  // Card 3: Ergonomia, transparência e estilos de jogo
  drawCard(doc, 12, y, contentWidth, 62);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(10.5);
  doc.setTextColor(249, 115, 22);
  doc.text('COMO PERSONALIZAR, AJUSTAR TRANSPARÊNCIA E CONFORTO', 17, y + 7.5);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8.6);
  doc.setTextColor(225, 225, 232);
  let eY = y + 14;
  eY = writeWrappedText(
    doc,
    '- Onde configurar: Definições > Controlos > HUD Personalizado. Usa os presets 1 e 2 para testar novidades sem perder o teu HUD principal.',
    17,
    eY,
    contentWidth - 10,
    4.2
  );
  eY += 1.5;
  eY = writeWrappedText(
    doc,
    '- Tamanho e Transparência: Começa com 65%-75% de opacidade para memorizar o local exacto dos botões; depois baixa para 35%-50% para ganhar visão limpa do campo.',
    17,
    eY,
    contentWidth - 10,
    4.2
  );
  eY += 1.5;
  eY = writeWrappedText(
    doc,
    '- Posição Confortável: Segura o telemóvel naturalmente e marca onde os dedos pousam sem esticar os tendões. Move os botões até esse ponto natural.',
    17,
    eY,
    contentWidth - 10,
    4.2
  );
  eY += 1.5;
  writeWrappedText(
    doc,
    '- Por Estilo: Rush prioriza gelo e tiro rápido acessíveis; Equilibrado destaca mira e agachamento; Sniper exige botão de troca de arma e mira próximos.',
    17,
    eY,
    contentWidth - 10,
    4.2
  );

  // ============================================================================
  // PÁGINA 3 — AJUSTES E RECOMENDAÇÕES
  // ============================================================================
  doc.addPage();
  drawPageChrome(doc, 3, 3, 'PÁGINA 3 · AJUSTES, GRÁFICOS E EVOLUÇÃO');

  y = 39;
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(17);
  doc.setTextColor(255, 255, 255);
  doc.text('AJUSTES E RECOMENDAÇÕES', 12, y);
  y += 6;

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9.5);
  doc.setTextColor(249, 115, 22);
  doc.text(`Configuração Gráfica Recomendada (${pack.answerLabels.device} · ${pack.answerLabels.gameVersion})`, 12, y);
  y += 6;

  // Card 1: Ajustes Gráficos e Desempenho
  drawCard(doc, 12, y, contentWidth, 48, true);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(10.5);
  doc.setTextColor(255, 255, 255);
  doc.text('AJUSTES GRÁFICOS E DESEMPENHO RECOMENDADOS', 17, y + 7.5);

  const gfxCols = [
    ['Gráficos', pack.graphics.quality],
    ['Alta Resolução', pack.graphics.highRes],
    ['Sombra', pack.graphics.shadow],
    ['FPS', pack.graphics.fps],
    ['Filtro', pack.graphics.filter],
  ];

  const colW = (contentWidth - 10) / gfxCols.length;
  gfxCols.forEach(([k, v], i) => {
    const cx = 17 + i * colW;
    doc.setFillColor(26, 26, 36);
    doc.rect(cx, y + 12, colW - 2, 14, 'F');
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(7.5);
    doc.setTextColor(175, 175, 190);
    doc.text(k, cx + 3, y + 17);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(9.5);
    doc.setTextColor(249, 115, 22);
    doc.text(v, cx + 3, y + 23);
  });

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8.5);
  doc.setTextColor(215, 215, 225);
  writeWrappedText(doc, pack.graphics.rationale, 17, y + 32, contentWidth - 10, 4.1);

  y += 53;

  // Card 2: Calibração e Correcção de Mira Rápida/Lenta
  drawCard(doc, 12, y, contentWidth, 56);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(10.5);
  doc.setTextColor(249, 115, 22);
  doc.text('COMO CALIBRAR, TESTAR E CORRIGIR A SENSIBILIDADE', 17, y + 7.5);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8.6);
  doc.setTextColor(225, 225, 232);
  let cY = y + 14;
  cY = writeWrappedText(
    doc,
    '- Sensibilidade demasiado rápida: Os tiros ultrapassam a cabeça ou a câmara treme ao girar. Reduz 4 pontos na mira afectada e faz arrastos mais curtos.',
    17,
    cY,
    contentWidth - 10,
    4.2
  );
  cY += 1.5;
  cY = writeWrappedText(
    doc,
    '- Sensibilidade demasiado lenta: A mira trava no peito e o polegar chega ao fim do ecrã sem subir. Sobe 4 a 6 pontos ou baixa a posição do botão de tiro.',
    17,
    cY,
    contentWidth - 10,
    4.2
  );
  cY += 1.5;
  writeWrappedText(
    doc,
    '- Teste em 3 distâncias: Pratica 5 minutos a curta distância (SMG/12), 5 minutos em média distância (AR com Red Dot/2X) e 5 minutos em longa distância (4X/AWM).',
    17,
    cY,
    contentWidth - 10,
    4.2
  );

  y += 61;

  // Card 3: Dicas Práticas Específicas para o Teu Estilo de Jogo
  drawCard(doc, 12, y, contentWidth, 64);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(10.5);
  doc.setTextColor(249, 115, 22);
  doc.text('DICAS ESPECÍFICAS PARA O TEU ESTILO DE JOGO', 17, y + 7.5);

  let tipY = y + 14;
  pack.tips.forEach((tip, index) => {
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8.8);
    doc.setTextColor(255, 255, 255);
    doc.text(`${index + 1}. ${tip.title}`, 17, tipY);

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8.3);
    doc.setTextColor(210, 210, 220);
    tipY = writeWrappedText(doc, tip.description, 20, tipY + 4.1, contentWidth - 13, 3.9);
    tipY += 2.2;
  });

  y += 69;

  // Final Motivational Banner
  doc.setFillColor(185, 28, 28);
  doc.roundedRect(12, y, contentWidth, 18, 2, 2, 'F');
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(10.5);
  doc.setTextColor(255, 255, 255);
  doc.text(
    'UMA BOA MIRA COMEÇA COM UMA BOA CONFIGURAÇÃO. TREINA, AJUSTA E EVOLUI!',
    pageWidth / 2,
    y + 10.8,
    { align: 'center' }
  );

  doc.save('BRUTO-AJUSTES-SENSE-Pack-Personalizado.pdf');
}
