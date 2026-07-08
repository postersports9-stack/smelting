// Линеарни илустрации за заглавијата — бела линија + зелен акцент (Кончар стил)

const L = '#eef7f1' // главна линија
const M = '#7fd39b' // акцент
const D = 'rgba(238, 247, 241, 0.45)' // придушено

function Art({ children }) {
  return (
    <svg
      viewBox="0 0 560 380"
      fill="none"
      stroke={L}
      strokeWidth="3"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="w-full max-w-[30rem]"
      aria-hidden="true"
    >
      {children}
    </svg>
  )
}

// Облак — две заоблени ленти
function Cloud({ x, y }) {
  return (
    <g fill="rgba(255, 255, 255, 0.6)" stroke="none">
      <rect x={x} y={y} width="54" height="11" rx="5.5" />
      <rect x={x + 16} y={y + 15} width="46" height="11" rx="5.5" />
    </g>
  )
}

// Линии на тлото
function Ground({ segments = 'M48 334 H196 M228 334 H288 M340 334 H512 M96 352 H160 M410 352 H470' }) {
  return <path d={segments} stroke={D} />
}

// Молња
function Bolt({ points }) {
  return <polyline points={points} stroke={M} strokeWidth="3.5" fill="none" />
}

/* ─── Кабли и регали — барабан + кабелски регал ─────────────── */
export function KabliArt() {
  return (
    <Art>
      <Cloud x={90} y={84} />
      <Cloud x={420} y={64} />
      {/* Барабан */}
      <circle cx="185" cy="226" r="84" />
      <circle cx="185" cy="226" r="26" stroke={M} />
      <circle cx="185" cy="226" r="4" fill={L} stroke="none" />
      <path d="M203 208 L244 167 M167 208 L126 167 M167 244 L126 285 M203 244 L244 285" />
      {/* Постолје */}
      <path d="M130 318 L185 232 M240 318 L185 232 M150 290 H220" stroke={D} />
      {/* Кабел кон десно */}
      <path d="M267 240 C322 258 318 308 384 310 H522" stroke={M} />
      {/* Регал — скалеста изведба */}
      <path d="M352 150 H524 M352 184 H524" />
      <path d="M366 150 V184 M392 150 V184 M418 150 V184 M444 150 V184 M470 150 V184 M496 150 V184" stroke={D} />
      <path d="M438 184 V310" />
      <Bolt points="332 104 318 132 332 128 316 156" />
      <Ground />
    </Art>
  )
}

/* ─── НН и СН опрема — трансформатор + столб ────────────────── */
export function OpremaArt() {
  return (
    <Art>
      <Cloud x={180} y={52} />
      <Cloud x={452} y={60} />
      {/* Столб */}
      <path d="M96 318 L110 170 M124 318 L110 170 M110 170 V152 M82 190 H138 M88 220 H132" />
      <path d="M138 192 C200 148 224 140 252 134" stroke={M} />
      {/* Трансформатор */}
      <rect x="218" y="168" width="172" height="142" />
      <path d="M232 310 V318 M376 310 V318" />
      {/* Изолатори */}
      <path d="M262 168 V130 M248 136 H276 M251 146 H273 M254 156 H270" />
      <circle cx="262" cy="124" r="4" />
      <path d="M338 168 V130 M324 136 H352 M327 146 H349 M330 156 H346" />
      <circle cx="338" cy="124" r="4" />
      {/* Ладилни ребра */}
      <path d="M398 186 H428 M398 296 H428 M398 186 V296 M408 186 V296 M418 186 V296 M428 186 V296" stroke={D} />
      {/* Мерач и плочка */}
      <circle cx="262" cy="214" r="16" />
      <path d="M262 214 L272 204" stroke={M} />
      <rect x="322" y="200" width="44" height="26" stroke={D} />
      <path d="M330 210 H358 M330 218 H350" stroke={D} strokeWidth="2" />
      <Bolt points="196 90 182 118 196 114 180 142" />
      <Ground />
    </Art>
  )
}

/* ─── Осветлување и заштита — громобран + светилка ──────────── */
export function ZastitaArt() {
  return (
    <Art>
      <Cloud x={84} y={60} />
      <Cloud x={280} y={52} />
      {/* Улична светилка */}
      <path d="M140 318 V150 Q140 126 166 126 H190" />
      <rect x="190" y="120" width="24" height="14" />
      <path d="M194 142 L188 158 M202 142 L202 160 M210 142 L216 158" stroke={M} />
      {/* Објект */}
      <rect x="252" y="190" width="148" height="128" />
      <path d="M246 190 H406" />
      <rect x="272" y="210" width="24" height="20" stroke={D} />
      <rect x="312" y="210" width="24" height="20" stroke={D} />
      <rect x="352" y="210" width="24" height="20" stroke={D} />
      <rect x="272" y="244" width="24" height="20" stroke={D} />
      <rect x="312" y="244" width="24" height="20" stroke={M} />
      <rect x="352" y="244" width="24" height="20" stroke={D} />
      {/* Громобран */}
      <path d="M380 190 V118" />
      <circle cx="380" cy="114" r="3.5" fill={L} stroke="none" />
      <path d="M368 104 L373 109 M392 104 L387 109 M380 98 V104" strokeWidth="2" />
      <Bolt points="348 76 330 116 348 110 326 152" />
      {/* Одвод до заземјување */}
      <path d="M380 190 H408 V318 M408 318 V326 M392 326 H424 M398 334 H418 M403 342 H413" stroke={M} />
      <Ground segments="M48 334 H130 M170 334 H250 M290 352 H350 M60 352 H110" />
    </Art>
  )
}

/* ─── Додатоци — стопица, уводница, редни клеми ─────────────── */
export function DodatociArt() {
  return (
    <Art>
      <Cloud x={80} y={70} />
      <Cloud x={480} y={50} />
      {/* Кабелска стопица */}
      <circle cx="168" cy="150" r="36" />
      <circle cx="168" cy="150" r="14" stroke={M} />
      <rect x="150" y="186" width="36" height="72" />
      <path d="M150 210 H186 M150 232 H186" stroke={D} />
      <path d="M155 258 C150 298 190 312 238 312 M181 258 C178 288 202 296 240 296" />
      <path d="M240 296 L252 290 M242 304 L256 302 M240 312 L252 318" stroke={M} strokeWidth="2.5" />
      {/* Уводница */}
      <path d="M368 128 Q396 106 424 128" />
      <rect x="368" y="128" width="56" height="26" />
      <rect x="380" y="154" width="32" height="26" />
      <path d="M380 161 H412 M380 168 H412 M380 175 H412" stroke={D} strokeWidth="2" />
      <path d="M396 108 C396 84 420 82 444 90" stroke={M} />
      {/* Редни клеми на шина */}
      <path d="M318 290 H524 M318 302 H524" stroke={D} />
      <rect x="344" y="250" width="16" height="40" />
      <rect x="374" y="250" width="16" height="40" />
      <rect x="404" y="250" width="16" height="40" />
      <rect x="434" y="250" width="16" height="40" />
      <circle cx="352" cy="262" r="3" stroke={M} strokeWidth="2" />
      <circle cx="382" cy="262" r="3" stroke={M} strokeWidth="2" />
      <circle cx="412" cy="262" r="3" stroke={M} strokeWidth="2" />
      <circle cx="442" cy="262" r="3" stroke={M} strokeWidth="2" />
      <Ground segments="M48 334 H160 M200 334 H280 M100 352 H170" />
    </Art>
  )
}

/* ─── За нас — магацин + камион ─────────────────────────────── */
export function ZaNasArt() {
  return (
    <Art>
      <Cloud x={60} y={80} />
      <Cloud x={300} y={64} />
      {/* Магацин */}
      <path d="M118 186 V318 H358 V186" />
      <path d="M106 186 L238 140 L370 186" />
      <path d="M238 140 V116" />
      <polyline points="238 116 262 122 238 128" stroke={M} fill="none" />
      {/* Ролетна врата */}
      <rect x="162" y="232" width="92" height="86" />
      <path d="M162 248 H254 M162 264 H254 M162 280 H254 M162 296 H254" stroke={D} strokeWidth="2" />
      <rect x="162" y="204" width="92" height="14" stroke={M} />
      {/* Прозорец */}
      <rect x="288" y="240" width="44" height="34" />
      <path d="M310 240 V274 M288 257 H332" stroke={D} strokeWidth="2" />
      {/* Камион */}
      <rect x="398" y="238" width="84" height="62" />
      <path d="M482 258 H510 L524 276 V300 H482" />
      <circle cx="426" cy="305" r="13" />
      <circle cx="426" cy="305" r="4" stroke={M} strokeWidth="2" />
      <circle cx="498" cy="305" r="13" />
      <circle cx="498" cy="305" r="4" stroke={M} strokeWidth="2" />
      <Ground segments="M48 334 H180 M220 334 H300 M340 334 H530 M96 352 H160" />
    </Art>
  )
}

/* ─── Сертификати — сертификат со печат ─────────────────────── */
export function SertifikatiArt() {
  return (
    <Art>
      <Cloud x={110} y={70} />
      <Cloud x={440} y={72} />
      {/* Лист */}
      <rect x="196" y="104" width="176" height="208" />
      <rect x="212" y="120" width="144" height="176" stroke={D} strokeWidth="2" />
      <path d="M232 152 H336" stroke={M} strokeWidth="4" />
      <path d="M232 180 H340 M232 200 H324 M232 220 H340 M232 240 H300" stroke={D} />
      {/* Печат со потврда */}
      <circle cx="352" cy="286" r="36" />
      <circle cx="352" cy="286" r="26" stroke={M} />
      <polyline points="338 286 349 298 368 272" stroke={M} strokeWidth="4" fill="none" />
      <path d="M340 320 L330 354 M364 320 L374 354" />
      {/* Украсни крстчиња */}
      <path d="M140 172 V188 M132 180 H148 M430 144 V158 M423 151 H437" stroke={D} strokeWidth="2" />
      <Ground />
    </Art>
  )
}

/* ─── Контакт — плик + локација ─────────────────────────────── */
export function KontaktArt() {
  return (
    <Art>
      <Cloud x={90} y={70} />
      <Cloud x={476} y={56} />
      {/* Плик */}
      <rect x="150" y="168" width="204" height="128" />
      <polyline points="150 168 252 246 354 168" fill="none" />
      <path d="M150 296 L222 230 M354 296 L282 230" stroke={D} />
      {/* Локација */}
      <circle cx="432" cy="150" r="28" />
      <circle cx="432" cy="150" r="10" stroke={M} />
      <path d="M417 173 L432 216 M447 173 L432 216" />
      {/* Патека */}
      <path d="M358 244 C396 248 410 232 426 214" stroke={M} strokeDasharray="1 12" />
      <Ground />
    </Art>
  )
}
