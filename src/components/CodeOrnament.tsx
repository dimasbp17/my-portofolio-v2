// Potongan JSX tipis di belakang foto: nuansa coding yang isinya nyata
// (peran, stack, dan struktur halaman ini), bukan jendela terminal palsu.

type Token = [text: string, kind?: 'key'];
type Line = Token[];

const code: Line[] = [
  [['const', 'key'], [' dimas = {']],
  [["  role: 'Frontend Web Developer',"]],
  [["  stack: ['React', 'TypeScript',"]],
  [["    'Next.js', 'Tailwind CSS'],"]],
  [["  basedIn: 'Indonesia',"]],
  [['};']],
  [],
  [['export default function', 'key'], [' Portfolio() {']],
  [['  '], ['return', 'key'], [' (']],
  [['    <'], ['main', 'key'], ['>']],
  [['      <'], ['Hero', 'key'], [' name={dimas} />']],
  [['      <'], ['Projects', 'key'], [' items={work} />']],
  [['      <'], ['Contact', 'key'], [' via="email" />']],
  [['    </'], ['main', 'key'], ['>']],
  [['  );']],
  [['}']],
];

const CodeOrnament = () => (
  <pre
    aria-hidden="true"
    className="pointer-events-none absolute inset-0 overflow-hidden px-5 pt-6 font-mono text-[11px] leading-[1.75] text-photo-code select-none [mask-image:linear-gradient(to_bottom,black_45%,transparent_92%)] sm:text-xs"
  >
    {code.map((line, i) => (
      <div key={i} className="whitespace-pre">
        {line.length === 0
          ? ' '
          : line.map(([text, kind], j) => (
              <span key={j} className={kind === 'key' ? 'text-photo-code-key' : undefined}>
                {text}
              </span>
            ))}
      </div>
    ))}
  </pre>
);

export default CodeOrnament;
