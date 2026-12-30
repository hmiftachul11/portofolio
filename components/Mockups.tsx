/** Interface mock-ups for the sample case study. The product, people and numbers are fictional. */
import type { ReactNode } from "react";

const ink = "#0b1526", mute = "#8590a2", line = "#e9ecf1", blue = "#1f8fff", violet = "#a45ee5";

function T({ x, y, s = 11, c = ink, w = 400, a, children }: { x: number; y: number; s?: number; c?: string; w?: number; a?: "middle" | "end"; children: ReactNode }) {
  return <text x={x} y={y} fontSize={s} fill={c} fontWeight={w} textAnchor={a}>{children}</text>;
}
function Panel({ x, y, w, h, r = 12, fill = "#fff" }: { x: number; y: number; w: number; h: number; r?: number; fill?: string }) {
  return <rect x={x} y={y} width={w} height={h} rx={r} fill={fill} stroke={line} />;
}
function Mock({ w, h, label, children, fit = "xMidYMin slice" }: { w: number; h: number; label: string; children: ReactNode; fit?: string }) {
  return <svg className="mock" viewBox={`0 0 ${w} ${h}`} preserveAspectRatio={fit} role="img" aria-label={label}>{children}</svg>;
}
function Brand({ x, y, title }: { x: number; y: number; title: string }) {
  return (
    <g>
      <path d={`M${x} ${y - 9}h16M${x} ${y - 4}h12M${x} ${y + 1}h16`} stroke={ink} strokeWidth="1.5" />
      <circle cx={x + 46} cy={y - 4} r="11" fill={blue} /><circle cx={x + 54} cy={y - 4} r="7" fill={violet} />
      <T x={x + 68} y={y + 2} s={18} w={700}>Orbit</T>
      <path d={`M${x + 130} ${y - 16}v24`} stroke={line} />
      <T x={x + 144} y={y + 1} s={13}>{title}</T>
    </g>
  );
}
function User({ x, y }: { x: number; y: number }) {
  return (
    <g>
      <circle cx={x} cy={y} r="15" fill={violet} /><circle cx={x} cy={y - 4} r="5" fill="#fff" /><path d={`M${x - 9} ${y + 11}a9 9 0 0118 0z`} fill="#fff" />
      <T x={x + 22} y={y - 2} s={9} c={mute}>Admin</T><T x={x + 22} y={y + 11} s={12} w={500}>Dina R.</T>
    </g>
  );
}
function Bars({ x, y, w, h, data, hot }: { x: number; y: number; w: number; h: number; data: number[]; hot: number }) {
  const step = w / data.length;
  return (
    <g>
      {[0, 1, 2, 3].map((i) => <path key={i} d={`M${x} ${y + (h / 4) * i}h${w}`} stroke={line} strokeDasharray="2 3" />)}
      {data.map((v, i) => (
        <g key={i}>
          <rect x={x + i * step + step * 0.12} y={y + h - v * h} width={step * 0.32} height={v * h} rx="2" fill={i === hot ? blue : "#eceef3"} />
          <rect x={x + i * step + step * 0.52} y={y + h - v * h * 0.8} width={step * 0.32} height={v * h * 0.8} rx="2" fill={i === hot ? violet : "#f3f4f8"} />
        </g>
      ))}
    </g>
  );
}
const year = [0.45, 0.62, 0.78, 0.66, 0.4, 0.92, 0.6, 0.7, 0.55, 0.74, 0.82, 0.5];
const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

export function Dashboard() {
  return (
    <Mock w={816} h={557} label="Sample dashboard with activity cards and a yearly bar chart" fit="xMinYMin slice">
      <Brand x={30} y={48} title="Dashboard" /><User x={706} y={44} />
      <T x={30} y={100} s={18} w={500}>Welcome back, Dina</T>
      <Panel x={30} y={118} w={236} h={142} />
      <T x={44} y={142} s={10}>Active clients</T><T x={44} y={176} s={24} w={700}>128</T><T x={44} y={194} s={9} c={blue}>+12% this month</T>
      {[...Array(28)].map((_, i) => {
        const on = [3, 8, 9, 12, 17, 22, 23].includes(i);
        return <circle key={i} cx={134 + (i % 7) * 18} cy={144 + Math.floor(i / 7) * 27} r="7.5" fill={on ? (i % 2 ? blue : violet) : "#f3f4f8"} />;
      })}
      <Panel x={278} y={118} w={120} h={142} />
      <T x={290} y={142} s={10}>Revenue</T>
      {[4, 6, 3, 7, 5].map((n, i) => [...Array(n)].map((_, j) => <rect key={`${i}${j}`} x={292 + i * 18} y={206 - j * 8} width="13" height="5" rx="1.5" fill={["#ffb067", "#ffcf5c", "#7bd88f", "#6cc5ff", violet][i]} />))}
      <T x={290} y={242} s={17} w={700}>8,240</T>
      <Panel x={410} y={118} w={120} h={142} />
      <T x={422} y={142} s={10}>Routes planned</T><T x={422} y={168} s={17} w={700}>3,416</T>
      <path d="M414 232c24-32 44 8 66-18s30-8 46-22" fill="none" stroke={blue} strokeWidth="9" /><path d="M414 246c24-28 50 6 70-14s26-6 42-16" fill="none" stroke={violet} strokeWidth="6" />
      <Panel x={542} y={118} w={120} h={142} />
      <T x={554} y={142} s={10}>Plans in use</T>
      <g fill="none" strokeWidth="9" transform="rotate(-90 602 186)">
        <circle cx="602" cy="186" r="27" stroke={blue} /><circle cx="602" cy="186" r="27" stroke={violet} strokeDasharray="60 170" /><circle cx="602" cy="186" r="27" stroke="#ff9f5a" strokeDasharray="28 170" />
      </g>
      <T x={602} y={190} s={11} w={700} a="middle">100%</T><T x={602} y={244} s={9} c={mute} a="middle">3 plans</T>
      <Panel x={674} y={118} w={112} h={142} />
      <T x={686} y={142} s={10}>Alerts</T>
      {["#ff8f6b", "#ffc14d", "#7ddc5c"].map((c, r) => [...Array(16)].map((_, i) => <rect key={`${r}${i}`} x={686 + i * 5.6} y={156 + r * 32} width="3" height="16" rx="1" fill={c} opacity={i < 14 - r * 3 ? 1 : 0.25} />))}
      <T x={30} y={300} s={15} w={500}>Performance breakdown</T>
      <circle cx="420" cy="296" r="4" fill={blue} /><T x={430} y={300} s={10}>Routes</T><circle cx="486" cy="296" r="4" fill={violet} /><T x={496} y={300} s={10}>Revenue</T>
      <Bars x={30} y={330} w={560} h={176} data={year} hot={5} />
      {months.map((m, i) => <T key={m} x={48 + i * 46.6} y={528} s={9} c={mute} a="middle">{m}</T>)}
      <rect x="326" y="326" width="84" height="52" rx="8" fill={ink} /><T x={338} y={346} s={9} c="#fff">2,140 routes</T><T x={338} y={364} s={9} c="#fff">1,900 revenue</T>
      <Panel x={612} y={330} w={174} h={190} />
      <T x={626} y={354} s={11} w={500}>Summary</T>
      {[["Average routes", "284"], ["Total routes", "3,416"], ["Total revenue", "8,240"]].map(([a, b], i) => (
        <g key={a}><rect x="626" y={372 + i * 48} width="3" height="30" rx="1.5" fill={i % 2 ? violet : blue} /><T x={638} y={391 + i * 48} s={10}>{a}</T><T x={772} y={391 + i * 48} s={12} w={700} a="end">{b}</T></g>
      ))}
    </Mock>
  );
}

export function FormMock() {
  return (
    <Mock w={427} h={269} label="Sample form for adding a customer" fit="xMinYMin slice">
      <rect x="32" y="32" width="460" height="300" rx="16" fill="#fff" />
      <T x={54} y={62} s={9} c={mute}>New record</T><T x={54} y={84} s={17} w={500}>Add a customer</T><T x={54} y={120} s={12} w={500}>Personal details</T>
      {[["First name", "Rani"], ["Last name", "Putri"], ["City", "Bandung"], ["Photo", "Upload image"]].map(([a, b], i) => (
        <g key={a} transform={`translate(${54 + (i % 2) * 176} ${142 + Math.floor(i / 2) * 60})`}>
          <T x={0} y={0} s={9} c={mute}>{a}</T><rect y="8" width="160" height="30" rx="6" fill={i === 3 ? "#e0f1ff" : "#f8f9fb"} stroke={line} /><T x={12} y={27} s={11} c={i === 3 ? blue : ink}>{b}</T>
        </g>
      ))}
    </Mock>
  );
}

export function ConfirmMock() {
  return (
    <Mock w={427} h={269} label="Sample confirmation dialog">
      <rect x="69" y="32" width="289" height="300" rx="16" fill="#fff" />
      <T x={90} y={62} s={9} c="#e4483b">Please check</T><T x={90} y={84} s={17} w={500}>Archive this project</T>
      <T x={90} y={106} s={9} c={mute}>It will disappear from the list for everyone.</T><T x={90} y={119} s={9} c={mute}>You can restore it within 30 days.</T>
      <rect x="90" y="134" width="248" height="26" rx="6" fill="#fff0ee" /><T x={102} y={151} s={10} c="#e4483b">Members will be notified.</T>
      <T x={90} y={184} s={9} c={mute}>Type the project name to continue</T><rect x="90" y="194" width="248" height="30" rx="6" fill="#f8f9fb" stroke={line} /><T x={102} y={213}>orbit-web</T>
      <rect x="90" y="236" width="248" height="34" rx="17" fill={ink} /><T x={214} y={257} c="#fff" a="middle">Archive</T>
    </Mock>
  );
}

function Rows({ x, y, w, n, gap }: { x: number; y: number; w: number; n: number; gap: number }) {
  const names = ["Rani", "Bagus", "Sari", "Dimas", "Tara"];
  const tones = ["#ffb9a3", "#ffd66b", "#b9a6ff", "#9fdcff", "#a8e6a1"];
  return (
    <g>
      {[...Array(n)].map((_, i) => (
        <g key={i}>
          <path d={`M${x} ${y + i * gap + gap * 0.62}h${w}`} stroke={line} />
          <rect x={x} y={y + i * gap - 9} width="11" height="11" rx="3" fill="none" stroke="#b9c0cc" />
          <circle cx={x + 34} cy={y + i * gap - 4} r="9" fill={tones[i % 5]} /><T x={x + 52} y={y + i * gap}>{names[i % 5]}</T>
          <T x={x + w * 0.46} y={y + i * gap} c={mute}>{names[i % 5].toLowerCase()}@example.com</T>
        </g>
      ))}
    </g>
  );
}

export function UsersMock() {
  return (
    <Mock w={605} h={557} label="Sample user list with growth charts" fit="xMinYMin slice">
      <Panel x={20} y={24} w={230} h={262} /><T x={38} y={52} s={12}>Active users</T><T x={38} y={86} s={26} w={700}>128</T><T x={96} y={84} s={10} c={blue}>+5% this week</T>
      {[4, 6, 5, 7, 10, 3].map((n, i) => [...Array(n)].map((_, j) => <rect key={`${i}${j}`} x={42 + i * 33} y={244 - j * 13} width="24" height="10" rx="2" fill={i === 4 ? (j > 5 ? violet : blue) : "#eceef3"} />))}
      {months.slice(3, 9).map((m, i) => <T key={m} x={54 + i * 33} y={272} s={9} c={mute} a="middle">{m}</T>)}
      <Panel x={20} y={302} w={230} h={230} /><T x={38} y={330} s={12}>New users</T><T x={38} y={364} s={26} w={700}>42</T>
      <rect x="38" y="382" width="140" height="16" rx="3" fill={blue} /><rect x="146" y="382" width="50" height="16" rx="3" fill={violet} /><rect x="200" y="382" width="32" height="16" rx="3" fill="#eceef3" />
      {[["Invited", "58%"], ["Organic", "30%"], ["Returning", "12%"]].map(([a, b], i) => <g key={a}><rect x="38" y={424 + i * 30} width="9" height="9" rx="2" fill={[blue, violet, "#ff9f5a"][i]} /><T x={56} y={433 + i * 30}>{a}</T><T x={232} y={433 + i * 30} a="end">{b}</T></g>)}
      <T x={276} y={52} s={17} w={500}>User details</T><T x={300} y={92} c={mute}>Name</T><T x={450} y={92} c={mute}>Email</T>
      <Rows x={276} y={126} w={380} n={11} gap={36} />
    </Mock>
  );
}

export function StepsMock() {
  return (
    <Mock w={273} h={273} label="Sample step-by-step form" fit="xMinYMin slice">
      <rect x="25" y="25" width="300" height="300" rx="14" fill="#fff" /><path d="M169 25h200v300h-200z" fill="#f8f9fb" />
      <T x={42} y={54} s={9} c={mute}>New promotion</T><T x={42} y={72} s={13} w={500}>Steps</T>
      {["Choose a code", "Select people", "Set the rules", "Expiry date"].map((s, i) => <g key={s}><circle cx="50" cy={102 + i * 36} r="9" fill={i ? "#f0f2f6" : blue} /><T x={50} y={105 + i * 36} s={9} c={i ? mute : "#fff"} a="middle">{i + 1}</T><T x={68} y={106 + i * 36} s={10}>{s}</T></g>)}
      <T x={184} y={72} s={13} w={500}>Choose a code</T>{[0, 1, 2].map((i) => <rect key={i} x="184" y={92 + i * 48} width="140" height="30" rx="6" fill="#fff" stroke={line} />)}
    </Mock>
  );
}

export function CodeMock() {
  return (
    <Mock w={273} h={273} label="Sample promotion summary">
      <rect x="25" y="25" width="223" height="300" rx="14" fill="#fff" />
      <T x={42} y={56} s={13} w={500}>Promotion details</T><T x={42} y={86} s={9} c={mute}>Revenue generated</T><T x={42} y={110} s={21} w={700}>2,860</T>
      {[...Array(36)].map((_, i) => <rect key={i} x={42 + i * 5.2} y="124" width="3" height="20" rx="1" fill="#7bd35c" opacity={i < 27 ? 1 : 0.25} />)}
      {["#ffb9a3", "#ffd66b", "#b9a6ff"].map((c, i) => <circle key={c} cx={54 + i * 15} cy="174" r="11" fill={c} stroke="#fff" strokeWidth="2" />)}
      <T x={110} y={180} s={16} w={700}>64</T><T x={136} y={178} s={9} c={blue}>people this month</T>
      <rect x="42" y="204" width="118" height="28" rx="14" fill="#f2f3f8" /><T x={101} y={222} s={10} a="middle">Export report</T><path d="M42 250h190" stroke={line} />
    </Mock>
  );
}

export function PromoMock({ title = "Promotions" }: { title?: string }) {
  return (
    <Mock w={1141} h={558} label={`Sample ${title.toLowerCase()} screen with a table and statistics`}>
      <rect x="50" y="50" width="1041" height="600" rx="24" fill="#fff" />
      <Brand x={92} y={106} title={title} /><rect x="792" y="80" width="132" height="36" rx="18" fill={ink} /><T x={858} y={102} c="#fff" a="middle">Create new +</T><User x={974} y={98} />
      <Panel x={92} y={142} w={222} h={208} /><T x={110} y={170} s={12}>Active codes</T><T x={110} y={204} s={26} w={700}>03</T><T x={150} y={202} s={10} c={blue}>up to 90% used</T>
      {["#7bd35c", "#ff9a76", "#ffc14d"].map((c, r) => [...Array(10)].map((_, i) => <circle key={`${r}${i}`} cx={118 + i * 18.6} cy={240 + r * 38} r="8" fill={i < 9 - r * 3 ? c : "#eceef3"} />))}
      <Panel x={92} y={366} w={222} h={230} /><T x={110} y={394} s={12}>Saved by customers</T><T x={110} y={428} s={26} w={700}>12K</T>
      {[...Array(37)].map((_, i) => <rect key={i} x={110 + i * 5.2} y="446" width="3" height="22" rx="1" fill="#7bd35c" opacity={i < 25 ? 1 : 0.25} />)}
      <T x={344} y={170} s={17} w={500}>{title}</T>
      {["Name", "Discount", "Valid until", "Uses", "Status"].map((h, i) => <T key={h} x={368 + i * 142} y={206} c={mute}>{h}</T>)}
      {[["HELLO10", "10%", "31 Aug", "64", "Active"], ["FREESHIP", "100%", "30 Sep", "38", "Active"], ["EARLY", "25%", "12 Jul", "05", "Expired"]].map((r, i) => (
        <g key={r[0]}><rect x="344" y={222 + i * 46} width="714" height="38" rx="8" fill={i % 2 ? "#fff" : "#f8f9fb"} />
          {r.map((v, j) => j === 4
            ? <g key={j}><rect x={930} y={231 + i * 46} width="62" height="20" rx="6" fill={v === "Active" ? "#e8f8e2" : "#ffe9e6"} /><T x={961} y={245 + i * 46} s={10} a="middle" c={v === "Active" ? "#3f9a24" : "#d63a2e"}>{v}</T></g>
            : <T key={j} x={368 + j * 142} y={246 + i * 46} w={j ? 400 : 500}>{v}</T>)}</g>
      ))}
      <T x={344} y={402} s={17} w={500}>Usage statistics</T><Bars x={344} y={426} w={480} h={140} data={year} hot={6} />
      <Panel x={846} y={380} w={212} h={210} /><T x={864} y={408} s={12} w={500}>Summary</T><T x={864} y={438}>HELLO10</T><T x={1040} y={438} a="end" w={700}>2,860</T><rect x="864" y="450" width="176" height="5" rx="2.5" fill="#eceef3" /><rect x="864" y="450" width="118" height="5" rx="2.5" fill="#7bd35c" />
    </Mock>
  );
}

function Phone({ x, y, children }: { x: number; y: number; children: ReactNode }) {
  return <g transform={`translate(${x} ${y})`}><rect width="236" height="500" rx="34" fill={ink} /><rect x="7" y="7" width="222" height="486" rx="28" fill="#fff" /><rect x="84" y="15" width="68" height="17" rx="8.5" fill={ink} />{children}</g>;
}
export function PhonesMock() {
  return (
    <Mock w={941} h={557} label="Three sample mobile screens: dashboard, trip cost and simulation">
      <rect width="941" height="557" fill="#f3f7fd" />
      <Phone x={78} y={92}><T x={24} y={66} s={17} w={500}>Good morning</T><rect x="22" y="84" width="192" height="104" rx="16" fill={blue} /><T x={38} y={112} c="#fff">This week</T><T x={38} y={146} s={26} w={700} c="#fff">24 trips</T><Bars x={22} y={214} w={192} h={100} data={year.slice(0, 7)} hot={5} /><Rows x={22} y={352} w={192} n={4} gap={36} /></Phone>
      <Phone x={352} y={48}><T x={24} y={66} s={17} w={500}>Trip cost</T><rect x="22" y="84" width="192" height="180" rx="16" fill="#e4edf6" /><path d="M46 236c10-60 60-20 70-70s50-20 74-56" fill="none" stroke={violet} strokeWidth="5" strokeLinecap="round" /><circle cx="46" cy="236" r="8" fill={blue} /><circle cx="190" cy="110" r="8" fill={ink} />{[["Distance", "182 km"], ["Fuel", "41.20"], ["Tolls", "12.00"], ["Total", "53.20"]].map(([a, b], i) => <g key={a}><T x={24} y={300 + i * 34} c={mute}>{a}</T><T x={212} y={300 + i * 34} a="end" w={i === 3 ? 700 : 500}>{b}</T></g>)}<rect x="22" y="424" width="192" height="42" rx="21" fill={ink} /><T x={118} y={449} c="#fff" a="middle">Plan this trip</T></Phone>
      <Phone x={626} y={92}><T x={24} y={66} s={17} w={500}>Simulation</T>{["Economy", "Balanced", "Express"].map((p, i) => <g key={p}><rect x="22" y={86 + i * 92} width="192" height="78" rx="14" fill={i === 1 ? "#f2e9fc" : "#f8f9fb"} stroke={i === 1 ? violet : line} /><T x={38} y={114 + i * 92} s={13} w={500}>{p}</T><T x={38} y={136 + i * 92} s={10} c={mute}>{["3 days", "2 days", "1 day"][i]}</T><T x={198} y={128 + i * 92} s={16} w={700} a="end">{["48", "62", "95"][i]}</T></g>)}<T x={24} y={390} c={mute}>Compare options side by side</T></Phone>
    </Mock>
  );
}
