import { HudRecommendation } from '../utils/recommendationEngine';

interface HudVisualPreviewProps {
  hud: HudRecommendation;
}

export function HudVisualPreview({ hud }: HudVisualPreviewProps) {
  const isClaw3 = hud.recommendedFingers.includes('3 dedos');
  const isClaw4or5 =
    hud.recommendedFingers.includes('4 dedos') || hud.recommendedFingers.includes('5 dedos');

  return (
    <div className="rounded-xl border border-white/10 bg-[#0A0A0E] p-4">
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <span className="text-xs font-semibold text-zinc-300">
          Esquema Visual Tático · {hud.recommendedFingers}
        </span>
        <span className="font-mono text-xs tabular-nums text-orange-400">
          Tiro: {hud.fireButtonSize}% · Opacidade: {hud.transparencyRange}
        </span>
      </div>

      {/* Landscape smartphone tactical HUD blueprint */}
      <div className="relative aspect-[16/9] w-full overflow-hidden rounded-lg border border-white/15 bg-gradient-to-br from-zinc-950 via-[#0E0E15] to-zinc-950">
        {/* Subtle screen grid */}
        <svg
          viewBox="0 0 640 360"
          className="h-full w-full"
          role="img"
          aria-label={`Diagrama de posicionamento de HUD recomendado para ${hud.recommendedFingers}`}
        >
          {/* Grid lines */}
          <line x1="320" y1="0" x2="320" y2="360" stroke="rgba(255,255,255,0.06)" strokeDasharray="4 4" />
          <line x1="0" y1="180" x2="640" y2="180" stroke="rgba(255,255,255,0.06)" strokeDasharray="4 4" />

          {/* Center reticle */}
          <circle cx="320" cy="170" r="14" fill="none" stroke="rgba(249,115,22,0.45)" strokeWidth="1.5" />
          <circle cx="320" cy="170" r="2.5" fill="#f97316" />

          {/* Left Joystick (Analógico) */}
          <circle
            cx="102"
            cy="252"
            r="42"
            fill="rgba(255,255,255,0.04)"
            stroke="rgba(255,255,255,0.35)"
            strokeWidth="1.5"
          />
          <circle cx="102" cy="252" r="18" fill="rgba(255,255,255,0.14)" />
          <text x="102" y="314" textAnchor="middle" fill="#d4d4d8" fontSize="11" fontWeight="600">
            MOVIMENTO
          </text>

          {/* Gelo / Agachar placement depending on finger count */}
          {isClaw3 || isClaw4or5 ? (
            <>
              <circle
                cx="96"
                cy="78"
                r="26"
                fill="rgba(239,68,68,0.16)"
                stroke="#ef4444"
                strokeWidth="1.8"
              />
              <text x="96" y="82" textAnchor="middle" fill="#ffffff" fontSize="10" fontWeight="700">
                GELO
              </text>
              <circle
                cx="166"
                cy="86"
                r="23"
                fill="rgba(249,115,22,0.14)"
                stroke="#f97316"
                strokeWidth="1.5"
              />
              <text x="166" y="90" textAnchor="middle" fill="#ffffff" fontSize="10" fontWeight="700">
                AGACHAR
              </text>
            </>
          ) : (
            <>
              <circle
                cx="176"
                cy="272"
                r="24"
                fill="rgba(239,68,68,0.16)"
                stroke="#ef4444"
                strokeWidth="1.8"
              />
              <text x="176" y="276" textAnchor="middle" fill="#ffffff" fontSize="10" fontWeight="700">
                GELO
              </text>
              <circle
                cx="474"
                cy="290"
                r="22"
                fill="rgba(249,115,22,0.14)"
                stroke="#f97316"
                strokeWidth="1.5"
              />
              <text x="474" y="294" textAnchor="middle" fill="#ffffff" fontSize="9.5" fontWeight="700">
                AGACHAR
              </text>
            </>
          )}

          {/* Mira (Scope) */}
          {isClaw4or5 ? (
            <>
              <circle
                cx="536"
                cy="82"
                r="26"
                fill="rgba(249,115,22,0.18)"
                stroke="#f97316"
                strokeWidth="1.8"
              />
              <text x="536" y="86" textAnchor="middle" fill="#ffffff" fontSize="10" fontWeight="700">
                MIRA
              </text>
            </>
          ) : (
            <>
              <circle
                cx="562"
                cy="168"
                r="24"
                fill="rgba(249,115,22,0.18)"
                stroke="#f97316"
                strokeWidth="1.8"
              />
              <text x="562" y="172" textAnchor="middle" fill="#ffffff" fontSize="10" fontWeight="700">
                MIRA
              </text>
            </>
          )}

          {/* Saltar */}
          <circle
            cx="572"
            cy="248"
            r="21"
            fill="rgba(255,255,255,0.06)"
            stroke="rgba(255,255,255,0.35)"
            strokeWidth="1.5"
          />
          <text x="572" y="252" textAnchor="middle" fill="#e4e4e7" fontSize="9.5" fontWeight="600">
            SALTAR
          </text>

          {/* Main Fire Button + Vertical Drag Arrow */}
          <line
            x1="502"
            y1="258"
            x2="502"
            y2="190"
            stroke="#f97316"
            strokeWidth="2"
            strokeDasharray="4 3"
          />
          <polygon points="502,182 496,193 508,193" fill="#f97316" />
          <circle
            cx="502"
            cy="258"
            r="34"
            fill="rgba(220,38,38,0.28)"
            stroke="#ef4444"
            strokeWidth="2.4"
          />
          <text x="502" y="255" textAnchor="middle" fill="#ffffff" fontSize="10.5" fontWeight="800">
            TIRO
          </text>
          <text x="502" y="269" textAnchor="middle" fill="#fed7aa" fontSize="9.5" fontWeight="700">
            {hud.fireButtonSize}%
          </text>
        </svg>
      </div>
      <p className="mt-2.5 text-xs leading-relaxed text-zinc-400">
        A seta laranja indica o espaço livre recomendado acima do botão de tiro para o movimento contínuo de arrasto sem atingir o topo do ecrã.
      </p>
    </div>
  );
}
