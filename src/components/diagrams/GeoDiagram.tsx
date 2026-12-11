import React, { useState } from 'react';
import { Maximize2, X } from 'lucide-react';
import { VisualDiagramId } from '../../types/quiz';

interface GeoDiagramProps {
  diagramId: VisualDiagramId;
  caption?: string;
}

const DIAGRAM_TITLES: Record<VisualDiagramId, string> = {
  'nl-hoog-laag': 'Schematische kaart: Hoog- en Laag-Nederland',
  'rivier-dwarsdoorsnede': 'Dwarsdoorsnede: rivier en dijken',
  'klimaatgrafiek-nl': 'Schematische klimaatgrafiek: Zeeklimaat',
  'klimaatgrafiek-tropisch': 'Schematische klimaatgrafiek: Tropisch gebied',
  broeikaseffect: 'Schematische werking: Broeikaseffect',
  'plaattektoniek-botsing': 'Schematische doorsnede: Botsende aardplaten',
  bevolkingspiramide: 'Schematische vergelijking: Bevolkingsgrafieken',
  'wereldhandel-stromen': 'Schematisch model: Wereldhandel',
};

function RenderSvg({ diagramId }: { diagramId: VisualDiagramId }) {
  switch (diagramId) {
    case 'nl-hoog-laag':
      return (
        <svg
          viewBox="0 0 560 400"
          className="w-full h-auto rounded-lg bg-[#E6F2FA]"
          role="img"
          aria-label="Schematische kaart van Nederland met Laag-Nederland in het westen en noorden, Hoog-Nederland in het oosten en zuiden, en de grote rivieren."
        >
          {/* Noordzee & Waddenzee */}
          <rect x="0" y="0" width="560" height="400" fill="#D9ECF8" />
          <text x="58" y="66" fontSize="14" fontWeight="600" fill="#0369A1">
            Noordzee
          </text>

          {/* Nederland basissilhouet (Hoog-Nederland) */}
          <path
            d="M 275 45 L 435 55 L 455 155 L 420 230 L 445 270 L 395 365 L 345 360 L 355 315 L 285 320 L 210 310 L 145 285 L 155 245 L 190 190 L 205 110 L 245 65 Z"
            fill="#E7D8B1"
            stroke="#94A3B8"
            strokeWidth="2"
          />

          {/* Laag-Nederland (onder NAP) west & noord */}
          <path
            d="M 275 45 L 370 50 L 350 115 L 300 135 L 290 215 L 265 265 L 195 295 L 145 285 L 155 245 L 190 190 L 205 110 L 245 65 Z"
            fill="#BAE6FD"
            stroke="#0284C7"
            strokeWidth="1.5"
          />

          {/* IJsselmeer */}
          <path
            d="M 255 102 L 298 112 L 295 162 L 248 158 Z"
            fill="#7DD3FC"
            stroke="#0284C7"
            strokeWidth="1.5"
          />
          <line x1="246" y1="102" x2="295" y2="108" stroke="#1E293B" strokeWidth="3" />
          <text x="220" y="96" fontSize="10" fontWeight="600" fill="#1E293B">
            Afsluitdijk
          </text>

          {/* NAP-grens lijn */}
          <path
            d="M 370 50 L 350 115 L 300 135 L 290 215 L 265 265 L 195 295"
            fill="none"
            stroke="#0369A1"
            strokeWidth="2.5"
            strokeDasharray="6 4"
          />

          {/* Grote rivieren: Rijn -> Waal + IJssel, en Maas */}
          <path
            d="M 435 235 C 375 238, 320 245, 175 255"
            fill="none"
            stroke="#0284C7"
            strokeWidth="4.5"
            strokeLinecap="round"
          />
          <path
            d="M 355 242 C 350 205, 330 165, 295 140"
            fill="none"
            stroke="#0284C7"
            strokeWidth="3"
            strokeLinecap="round"
          />
          <path
            d="M 380 355 C 375 305, 330 278, 185 268"
            fill="none"
            stroke="#0EA5E9"
            strokeWidth="3.5"
            strokeLinecap="round"
          />

          {/* Labels rivieren en steden */}
          <text x="365" y="226" fontSize="11" fontWeight="600" fill="#0C4A6E">
            Rijn / Waal
          </text>
          <text x="342" y="182" fontSize="11" fontWeight="600" fill="#0C4A6E">
            IJssel
          </text>
          <text x="330" y="316" fontSize="11" fontWeight="600" fill="#0369A1">
            Maas
          </text>

          {/* Randstad aanduiding */}
          <circle cx="212" cy="186" r="18" fill="none" stroke="#DC2626" strokeWidth="2" strokeDasharray="3 3" />
          <circle cx="206" cy="176" r="3.5" fill="#DC2626" />
          <circle cx="218" cy="196" r="3.5" fill="#DC2626" />
          <text x="128" y="176" fontSize="11" fontWeight="600" fill="#991B1B">
            Randstad
          </text>

          {/* Hoogte-pijlen & tekst */}
          <text x="200" y="232" fontSize="11" fontWeight="700" fill="#075985">
            Onder NAP ↓
          </text>
          <text x="332" y="274" fontSize="11" fontWeight="700" fill="#78350F">
            Boven NAP ↑
          </text>

          {/* Legenda */}
          <g transform="translate(18, 292)">
            <rect x="0" y="0" width="166" height="92" rx="8" fill="#FFFFFF" fillOpacity="0.94" stroke="#CBD5E1" />
            <text x="10" y="18" fontSize="11" fontWeight="700" fill="#0F172A">
              Legenda (schematisch)
            </text>
            <rect x="10" y="27" width="14" height="10" rx="2" fill="#BAE6FD" stroke="#0284C7" />
            <text x="30" y="36" fontSize="10" fill="#334155">
              Laag-Nederland (onder NAP)
            </text>
            <rect x="10" y="45" width="14" height="10" rx="2" fill="#E7D8B1" stroke="#94A3B8" />
            <text x="30" y="54" fontSize="10" fill="#334155">
              Hoog-Nederland (boven NAP)
            </text>
            <line x1="10" y1="68" x2="24" y2="68" stroke="#0284C7" strokeWidth="3" />
            <text x="30" y="72" fontSize="10" fill="#334155">
              Grote rivieren
            </text>
            <line x1="10" y1="82" x2="24" y2="82" stroke="#0369A1" strokeWidth="2" strokeDasharray="4 2" />
            <text x="30" y="85" fontSize="10" fill="#334155">
              Globale NAP-grens
            </text>
          </g>

          {/* Noordpijl */}
          <g transform="translate(510, 38)">
            <circle cx="0" cy="0" r="16" fill="#FFFFFF" stroke="#CBD5E1" />
            <path d="M 0 -10 L 4 6 L 0 2 L -4 6 Z" fill="#0F172A" />
            <text x="-4" y="13" fontSize="9" fontWeight="700" fill="#0F172A">
              N
            </text>
          </g>
        </svg>
      );

    case 'rivier-dwarsdoorsnede':
      return (
        <svg
          viewBox="0 0 560 320"
          className="w-full h-auto rounded-lg bg-[#F8FAFC]"
          role="img"
          aria-label="Dwarsdoorsnede van een rivier met zomerbed, zomerdijk, uiterwaard, winterdijk en binnendijks land."
        >
          {/* Lucht */}
          <rect x="0" y="0" width="560" height="320" fill="#EFF6FF" />

          {/* Hoogwaterpeil indicatie */}
          <line x1="20" y1="158" x2="365" y2="158" stroke="#0284C7" strokeWidth="2" strokeDasharray="6 4" />
          <text x="170" y="150" fontSize="11" fontWeight="600" fill="#0369A1">
            Waterstand bij hoogwater (winter)
          </text>

          {/* Water in zomerbed */}
          <path d="M 20 198 L 155 198 L 128 242 L 20 242 Z" fill="#38BDF8" />
          <text x="42" y="222" fontSize="12" fontWeight="700" fill="#0C4A6E">
            Zomerbed
          </text>

          {/* Bodem & dijken */}
          <path
            d="M 0 242 L 128 242 L 160 196 L 178 180 L 196 196 L 330 196 L 368 128 L 398 128 L 434 218 L 560 218 L 560 320 L 0 320 Z"
            fill="#D6D3D1"
            stroke="#57534E"
            strokeWidth="2"
          />
          {/* Graslaag bovenop */}
          <path
            d="M 155 202 L 178 180 L 196 196 L 330 196 L 368 128 L 398 128 L 434 218 L 560 218"
            fill="none"
            stroke="#16A34A"
            strokeWidth="5"
          />

          {/* Binnendijks huisje */}
          <g transform="translate(476, 178)">
            <rect x="0" y="16" width="38" height="24" fill="#FFFFFF" stroke="#475569" strokeWidth="1.5" />
            <polygon points="-4,16 19,0 42,16" fill="#DC2626" />
            <rect x="14" y="24" width="10" height="16" fill="#94A3B8" />
          </g>

          {/* Labels */}
          <text x="144" y="172" fontSize="11" fontWeight="600" fill="#1E293B">
            Zomerdijk
          </text>
          <text x="228" y="186" fontSize="12" fontWeight="700" fill="#15803D">
            Uiterwaard
          </text>
          <text x="218" y="225" fontSize="10" fill="#334155">
            (mag onderlopen bij hoogwater)
          </text>
          <text x="348" y="116" fontSize="12" fontWeight="700" fill="#0F172A">
            Winterdijk
          </text>
          <text x="454" y="242" fontSize="11" fontWeight="700" fill="#0F172A">
            Binnendijks (veilig)
          </text>
        </svg>
      );

    case 'klimaatgrafiek-nl': {
      const months = ['J', 'F', 'M', 'A', 'M', 'J', 'J', 'A', 'S', 'O', 'N', 'D'];
      const rain = [68, 52, 58, 44, 56, 66, 78, 82, 76, 84, 80, 75];
      const temp = [3.5, 3.8, 6.2, 9.5, 13.4, 16.0, 18.0, 17.8, 14.9, 11.2, 7.0, 4.2];
      return (
        <KlimaatSvg
          title="Gematigd zeeklimaat (schematisch voorbeeld)"
          months={months}
          rain={rain}
          temp={temp}
          maxRain={150}
        />
      );
    }

    case 'klimaatgrafiek-tropisch': {
      const months = ['J', 'F', 'M', 'A', 'M', 'J', 'J', 'A', 'S', 'O', 'N', 'D'];
      const rain = [260, 230, 275, 290, 250, 210, 195, 205, 225, 265, 285, 270];
      const temp = [26.5, 26.8, 27.0, 27.1, 26.9, 26.5, 26.2, 26.4, 26.7, 26.9, 26.8, 26.6];
      return (
        <KlimaatSvg
          title="Klimaatgrafiek rond de evenaar (schematisch)"
          months={months}
          rain={rain}
          temp={temp}
          maxRain={320}
        />
      );
    }

    case 'broeikaseffect':
      return (
        <svg
          viewBox="0 0 560 320"
          className="w-full h-auto rounded-lg bg-[#0F172A]"
          role="img"
          aria-label="Schematische tekening van het broeikaseffect: zonlicht verwarmt de aarde, en broeikasgassen houden een deel van de warmte vast."
        >
          {/* Ruimte en dampkring */}
          <rect x="0" y="0" width="560" height="320" fill="#0F172A" />
          <path d="M 0 115 Q 280 75 560 115 L 560 320 L 0 320 Z" fill="#1E3A8A" fillOpacity="0.45" />
          {/* Dampkring / broeikasgassen laag */}
          <path d="M 0 115 Q 280 75 560 115" fill="none" stroke="#F59E0B" strokeWidth="6" strokeDasharray="10 6" />
          <text x="175" y="82" fontSize="12" fontWeight="700" fill="#FCD34D">
            Broeikasgassen (o.a. CO₂) in de dampkring
          </text>

          {/* Zon */}
          <circle cx="72" cy="52" r="28" fill="#FBBF24" />
          <text x="58" y="56" fontSize="12" fontWeight="700" fill="#78350F">
            Zon
          </text>

          {/* Aardoppervlak */}
          <path d="M 0 262 Q 280 242 560 262 L 560 320 L 0 320 Z" fill="#15803D" />
          <text x="235" y="294" fontSize="13" fontWeight="700" fill="#FFFFFF">
            Aardoppervlak
          </text>

          {/* Zonnestraling (inkomend geel) */}
          <line x1="102" y1="74" x2="215" y2="250" stroke="#FDE047" strokeWidth="4" />
          <polygon points="218,255 206,246 218,240" fill="#FDE047" />
          <text x="64" y="176" fontSize="11" fontWeight="600" fill="#FEF08A">
            Zonlicht warmt aarde op
          </text>

          {/* Warmtestraling omhoog & teruggekaatst */}
          <line x1="290" y1="248" x2="345" y2="108" stroke="#FB7185" strokeWidth="3.5" />
          <polygon points="347,102 338,113 349,116" fill="#FB7185" />
          <text x="305" y="198" fontSize="11" fontWeight="600" fill="#FECDD3">
            Warmtestraling
          </text>

          {/* Deel ontsnapt naar ruimte */}
          <line x1="350" y1="96" x2="380" y2="30" stroke="#FB7185" strokeWidth="2.5" strokeDasharray="4 4" />
          <text x="386" y="45" fontSize="10" fill="#FDA4AF">
            Deel ontsnapt
          </text>

          {/* Deel teruggekaatst door broeikasgassen */}
          <line x1="365" y1="104" x2="435" y2="246" stroke="#F97316" strokeWidth="4" />
          <polygon points="438,252 426,242 438,237" fill="#F97316" />
          <text x="415" y="168" fontSize="11" fontWeight="700" fill="#FDBA74">
            Warmte blijft hangen
          </text>
        </svg>
      );

    case 'plaattektoniek-botsing':
      return (
        <svg
          viewBox="0 0 560 320"
          className="w-full h-auto rounded-lg bg-[#F8FAFC]"
          role="img"
          aria-label="Dwarsdoorsnede van botsende aardplaten: de zware oceanische plaat duikt onder de continentale plaat."
        >
          {/* Lucht */}
          <rect x="0" y="0" width="560" height="320" fill="#E0F2FE" />
          {/* Oceaan */}
          <rect x="0" y="96" width="240" height="60" fill="#0284C7" />
          <text x="32" y="128" fontSize="12" fontWeight="700" fill="#FFFFFF">
            Oceaan
          </text>

          {/* Aardmantel (heet) */}
          <rect x="0" y="190" width="560" height="130" fill="#EA580C" />
          <text x="26" y="295" fontSize="12" fontWeight="700" fill="#FFF7ED">
            Aardmantel (heet vloeibaar gesteente)
          </text>

          {/* Oceanische plaat die omlaag duikt */}
          <path
            d="M 0 156 L 205 156 L 345 275 L 315 295 L 185 186 L 0 186 Z"
            fill="#334155"
            stroke="#0F172A"
            strokeWidth="1.5"
          />
          <text x="20" y="175" fontSize="11" fontWeight="700" fill="#F8FAFC">
            Oceanische plaat →
          </text>

          {/* Continentale plaat + gebergte/vulkaan */}
          <path
            d="M 215 142 L 320 120 L 372 118 L 398 72 L 424 118 L 560 126 L 560 198 L 240 198 Z"
            fill="#A8A29E"
            stroke="#44403C"
            strokeWidth="1.5"
          />
          <text x="435" y="162" fontSize="11" fontWeight="700" fill="#1C1917">
            ← Continentale plaat
          </text>

          {/* Magmakamer & vulkaanpijp */}
          <path d="M 386 245 C 392 180, 396 125, 398 74" stroke="#DC2626" strokeWidth="7" fill="none" />
          <circle cx="382" cy="252" r="18" fill="#DC2626" />
          {/* Rookpluim */}
          <circle cx="398" cy="54" r="10" fill="#94A3B8" />
          <circle cx="412" cy="40" r="13" fill="#CBD5E1" />
          <text x="424" y="64" fontSize="12" fontWeight="700" fill="#991B1B">
            Vulkaan
          </text>

          {/* Aardbeving marker */}
          <circle cx="242" cy="195" r="10" fill="none" stroke="#FACC15" strokeWidth="3" />
          <circle cx="242" cy="195" r="4" fill="#FACC15" />
          <text x="128" y="218" fontSize="11" fontWeight="700" fill="#FEF08A">
            Aardbevingen
          </text>

          {/* Trog label */}
          <text x="168" y="138" fontSize="10" fontWeight="700" fill="#FFFFFF">
            Diepzeetrog
          </text>
        </svg>
      );

    case 'bevolkingspiramide':
      return (
        <svg
          viewBox="0 0 560 310"
          className="w-full h-auto rounded-lg bg-[#FFFFFF] border border-slate-200"
          role="img"
          aria-label="Schematische vergelijking tussen grafiek A met veel jongeren en grafiek B met veel ouderen (vergrijzing)."
        >
          <rect x="0" y="0" width="560" height="310" fill="#FFFFFF" />
          {/* Grafiek A: Piramide (jonge bevolking) */}
          <text x="58" y="28" fontSize="13" fontWeight="700" fill="#0F172A">
            Grafiek A (jonge bevolking)
          </text>
          <line x1="145" y1="45" x2="145" y2="265" stroke="#94A3B8" strokeWidth="1.5" />
          {[
            { y: 60, w: 18 },
            { y: 95, w: 34 },
            { y: 130, w: 54 },
            { y: 165, w: 76 },
            { y: 200, w: 96 },
            { y: 235, w: 112 },
          ].map((b, idx) => (
            <g key={idx}>
              <rect x={145 - b.w} y={b.y} width={b.w} height="26" fill="#0284C7" rx="2" />
              <rect x={145} y={b.y} width={b.w} height="26" fill="#0EA5E9" rx="2" />
            </g>
          ))}
          <text x="115" y="285" fontSize="11" fill="#475569">
            Veel kinderen
          </text>

          {/* Midden leeftijdslabels */}
          <text x="266" y="76" fontSize="11" fontWeight="700" fill="#334155">
            65+ jaar
          </text>
          <text x="262" y="162" fontSize="11" fontWeight="700" fill="#334155">
            20–64 jr
          </text>
          <text x="262" y="250" fontSize="11" fontWeight="700" fill="#334155">
            0–14 jr
          </text>

          {/* Grafiek B: Vergrijzing (smalle voet, brede top/midden) */}
          <text x="348" y="28" fontSize="13" fontWeight="700" fill="#0F172A">
            Grafiek B (vergrijzing)
          </text>
          <line x1="425" y1="45" x2="425" y2="265" stroke="#94A3B8" strokeWidth="1.5" />
          {[
            { y: 60, w: 64 },
            { y: 95, w: 84 },
            { y: 130, w: 88 },
            { y: 165, w: 72 },
            { y: 200, w: 54 },
            { y: 235, w: 46 },
          ].map((b, idx) => (
            <g key={idx}>
              <rect x={425 - b.w} y={b.y} width={b.w} height="26" fill="#0D9488" rx="2" />
              <rect x={425} y={b.y} width={b.w} height="26" fill="#14B8A6" rx="2" />
            </g>
          ))}
          <text x="380" y="285" fontSize="11" fill="#475569">
            Minder kinderen, meer 65+
          </text>
        </svg>
      );

    case 'wereldhandel-stromen':
      return (
        <svg
          viewBox="0 0 560 310"
          className="w-full h-auto rounded-lg bg-[#F8FAFC]"
          role="img"
          aria-label="Schematisch wereldhandelsmodel met centrumlanden, semi-periferie en periferie."
        >
          <rect x="0" y="0" width="560" height="310" fill="#F8FAFC" />

          {/* Centrum */}
          <rect x="34" y="34" width="175" height="92" rx="10" fill="#0F4C81" />
          <text x="50" y="62" fontSize="14" fontWeight="700" fill="#FFFFFF">
            Centrum (rijke landen)
          </text>
          <text x="50" y="84" fontSize="11" fill="#E0F2FE">
            Hoge lonen, kennis, diensten
          </text>
          <text x="50" y="102" fontSize="11" fill="#E0F2FE">
            & dure eindproducten
          </text>

          {/* Semi-periferie */}
          <rect x="345" y="34" width="182" height="92" rx="10" fill="#0D9488" />
          <text x="360" y="62" fontSize="14" fontWeight="700" fill="#FFFFFF">
            Semi-periferie (opkomend)
          </text>
          <text x="360" y="84" fontSize="11" fill="#CCFBF1">
            Veel fabrieken & assemblage
          </text>
          <text x="360" y="102" fontSize="11" fill="#CCFBF1">
            Snelle groei, grote verschillen
          </text>

          {/* Periferie */}
          <rect x="175" y="196" width="210" height="86" rx="10" fill="#D97706" />
          <text x="195" y="224" fontSize="14" fontWeight="700" fill="#FFFFFF">
            Periferie (armere landen)
          </text>
          <text x="195" y="246" fontSize="11" fill="#FEF3C7">
            Landbouw & goedkope grondstoffen
          </text>
          <text x="195" y="264" fontSize="11" fill="#FEF3C7">
            (bijv. cacao, koffie, ertsen)
          </text>

          {/* Pijlen */}
          <line x1="214" y1="68" x2="338" y2="68" stroke="#0F172A" strokeWidth="2.5" />
          <polygon points="343,68 333,63 333,73" fill="#0F172A" />
          <text x="224" y="58" fontSize="10" fontWeight="600" fill="#0F172A">
            Kennis & investeringen
          </text>

          <line x1="338" y1="98" x2="214" y2="98" stroke="#0369A1" strokeWidth="2.5" />
          <polygon points="209,98 219,93 219,103" fill="#0369A1" />
          <text x="224" y="114" fontSize="10" fontWeight="600" fill="#0369A1">
            Goedkope producten
          </text>

          <line x1="185" y1="194" x2="122" y2="132" stroke="#B45309" strokeWidth="2.5" />
          <polygon points="118,128 122,138 129,131" fill="#B45309" />
          <text x="48" y="172" fontSize="10" fontWeight="600" fill="#92400E">
            Grondstoffen
          </text>

          <line x1="378" y1="194" x2="430" y2="132" stroke="#B45309" strokeWidth="2.5" />
          <polygon points="434,128 424,132 431,139" fill="#B45309" />
          <text x="415" y="172" fontSize="10" fontWeight="600" fill="#92400E">
            Grondstoffen
          </text>
        </svg>
      );
  }
}

function KlimaatSvg({
  title,
  months,
  rain,
  temp,
  maxRain,
}: {
  title: string;
  months: string[];
  rain: number[];
  temp: number[];
  maxRain: number;
}) {
  const chartLeft = 56;
  const chartRight = 496;
  const chartTop = 50;
  const chartBottom = 250;
  const chartWidth = chartRight - chartLeft;
  const chartHeight = chartBottom - chartTop;
  const minTemp = 0;
  const maxTemp = 35;

  const tempPoints = temp
    .map((t, i) => {
      const x = chartLeft + ((i + 0.5) / 12) * chartWidth;
      const y = chartBottom - ((t - minTemp) / (maxTemp - minTemp)) * chartHeight;
      return `${x.toFixed(1)},${y.toFixed(1)}`;
    })
    .join(' ');

  return (
    <svg
      viewBox="0 0 560 310"
      className="w-full h-auto rounded-lg bg-[#FFFFFF] border border-slate-200"
      role="img"
      aria-label={title}
    >
      <rect x="0" y="0" width="560" height="310" fill="#FFFFFF" />
      <text x="56" y="28" fontSize="13" fontWeight="700" fill="#0F172A">
        {title}
      </text>

      {/* Gridlijnen */}
      {[0, 0.25, 0.5, 0.75, 1].map((ratio, idx) => {
        const y = chartBottom - ratio * chartHeight;
        const rainTick = Math.round(ratio * maxRain);
        const tempTick = Math.round(minTemp + ratio * (maxTemp - minTemp));
        return (
          <g key={idx}>
            <line x1={chartLeft} y1={y} x2={chartRight} y2={y} stroke="#E2E8F0" strokeWidth="1" />
            <text x={chartLeft - 8} y={y + 4} fontSize="10" textAnchor="end" fill="#0369A1">
              {rainTick}
            </text>
            <text x={chartRight + 8} y={y + 4} fontSize="10" textAnchor="start" fill="#DC2626">
              {tempTick}°
            </text>
          </g>
        );
      })}

      {/* As titels */}
      <text x="12" y="42" fontSize="10" fontWeight="700" fill="#0369A1">
        mm regen
      </text>
      <text x="500" y="42" fontSize="10" fontWeight="700" fill="#DC2626">
        °C temp
      </text>

      {/* Neerslag staven */}
      {rain.map((r, i) => {
        const slotW = chartWidth / 12;
        const barW = slotW * 0.58;
        const x = chartLeft + i * slotW + (slotW - barW) / 2;
        const h = (r / maxRain) * chartHeight;
        const y = chartBottom - h;
        return (
          <g key={i}>
            <rect x={x} y={y} width={barW} height={h} fill="#38BDF8" rx="2" />
            <text
              x={chartLeft + (i + 0.5) * slotW}
              y={chartBottom + 16}
              fontSize="11"
              fontWeight="600"
              textAnchor="middle"
              fill="#334155"
            >
              {months[i]}
            </text>
          </g>
        );
      })}

      {/* Temperatuur lijn */}
      <polyline fill="none" stroke="#DC2626" strokeWidth="3" points={tempPoints} />
      {temp.map((t, i) => {
        const x = chartLeft + ((i + 0.5) / 12) * chartWidth;
        const y = chartBottom - ((t - minTemp) / (maxTemp - minTemp)) * chartHeight;
        return <circle key={i} cx={x} cy={y} r="3.5" fill="#DC2626" stroke="#FFFFFF" strokeWidth="1.5" />;
      })}

      {/* Legenda onderaan */}
      <g transform="translate(56, 282)">
        <rect x="0" y="0" width="12" height="10" fill="#38BDF8" rx="2" />
        <text x="18" y="9" fontSize="11" fill="#334155">
          Neerslag in mm (staven)
        </text>
        <line x1="185" y1="5" x2="205" y2="5" stroke="#DC2626" strokeWidth="3" />
        <text x="212" y="9" fontSize="11" fill="#334155">
          Temperatuur in °C (lijn)
        </text>
      </g>
    </svg>
  );
}

export const GeoDiagram: React.FC<GeoDiagramProps> = ({ diagramId, caption }) => {
  const [expanded, setExpanded] = useState(false);

  return (
    <>
      <figure className="rounded-xl border border-slate-200 bg-white p-3 sm:p-4">
        <div className="flex items-center justify-between gap-2 mb-2.5">
          <span className="text-xs font-medium text-slate-600">
            {DIAGRAM_TITLES[diagramId]}
          </span>
          <button
            type="button"
            onClick={() => setExpanded(true)}
            className="inline-flex items-center gap-1.5 text-xs font-medium text-sky-700 hover:text-sky-900 px-2 py-1 rounded-md hover:bg-sky-50 transition-colors whitespace-nowrap shrink-0"
          >
            <Maximize2 className="w-3.5 h-3.5" />
            Vergroot
          </button>
        </div>

        <RenderSvg diagramId={diagramId} />

        {caption && (
          <figcaption className="mt-2.5 text-xs text-slate-500 leading-relaxed">
            {caption}
          </figcaption>
        )}
      </figure>

      {expanded && (
        <div
          className="fixed inset-0 z-50 bg-slate-900/75 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-label={DIAGRAM_TITLES[diagramId]}
          onClick={() => setExpanded(false)}
        >
          <div
            className="bg-white rounded-2xl max-w-4xl w-full p-4 sm:p-6 shadow-2xl border border-slate-200"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-4 mb-4">
              <h3 className="text-base sm:text-lg font-semibold text-slate-900">
                {DIAGRAM_TITLES[diagramId]}
              </h3>
              <button
                type="button"
                onClick={() => setExpanded(false)}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-sm font-medium text-slate-700 transition-colors whitespace-nowrap shrink-0"
              >
                <X className="w-4 h-4" />
                Sluiten
              </button>
            </div>
            <RenderSvg diagramId={diagramId} />
            {caption && (
              <p className="mt-3 text-sm text-slate-600">{caption}</p>
            )}
          </div>
        </div>
      )}
    </>
  );
};
