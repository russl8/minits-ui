import { DOCS_URL } from "../lib/links";

const Code = ({ children }: { children: React.ReactNode }) => (
  <code className="font-mono text-foreground">{children}</code>
);

// condensed from the language guide in the MiniTS README
const reference: Array<[string, React.ReactNode]> = [
  [
    "program",
    <>One or more classes. Each class body runs top to bottom. There is no main.</>,
  ],
  [
    "types",
    <>
      <Code>int</Code>, <Code>bool</Code> (<Code>True</Code>/<Code>False</Code>),{" "}
      <Code>char</Code> (<Code>&apos;a&apos;</Code>), <Code>list[int]</Code>,{" "}
      <Code>list[bool]</Code>, <Code>list[char]</Code>. A string like{" "}
      <Code>&quot;hi&quot;</Code> is a <Code>list[char]</Code>.
    </>,
  ],
  [
    "variables",
    <>
      <Code>x : int = 5;</Code> Declare before use. Values must match the type.
    </>,
  ],
  [
    "operators",
    <>
      <Code>+ - * / %</Code> <Code>&lt; &lt;= &gt; &gt;=</Code>{" "}
      <Code>== !=</Code> <Code>&amp;&amp; || !</Code>. No precedence, so use
      parentheses: <Code>(10 - 2) + 3</Code>.
    </>,
  ],
  [
    "control flow",
    <>
      <Code>if</Code> (no <Code>else</Code>), <Code>while</Code>,{" "}
      <Code>for (i : int = 0; i &lt; 3; i = i + 1)</Code>. Conditions must be{" "}
      <Code>bool</Code>.
    </>,
  ],
  [
    "functions",
    <>
      <Code>function f(a : int) : int {"{ return a; }"}</Code> Exactly one{" "}
      <Code>return</Code>, as the last line. Declare before calling.
    </>,
  ],
  [
    "classes",
    <>
      <Code>class B extends A {"{ }"}</Code> A must come first. No overriding
      inherited variables.
    </>,
  ],
  [
    "scope",
    <>Block scoped. Variables declared in a block or function stay there.</>,
  ],
  ["comments", <><Code>{"//"}</Code> only.</>],
];

const GuideView = () => {
  return (
    <div className="text-sm text-muted space-y-6 max-w-2xl">
      <section>
        <h2 className="text-foreground mb-2">Usage</h2>
        <ol className="list-decimal pl-5 space-y-1">
          <li>Write code in the editor, or load one from Examples.</li>
          <li>
            Press Compile or <Code>⌘/Ctrl + Enter</Code>.
          </li>
          <li>Output shows the final value of every variable in each class.</li>
        </ol>
      </section>

      <section>
        <h2 className="text-foreground mb-2">Language</h2>
        <dl className="grid grid-cols-[7rem_1fr] gap-x-4 gap-y-2">
          {reference.map(([term, desc]) => (
            <div key={term} className="contents">
              <dt className="text-foreground">{term}</dt>
              <dd>{desc}</dd>
            </div>
          ))}
        </dl>
      </section>

      <a
        href={DOCS_URL}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-block text-foreground underline underline-offset-2 hover:text-white"
      >
        Full language docs
      </a>
    </div>
  );
};

export default GuideView;
