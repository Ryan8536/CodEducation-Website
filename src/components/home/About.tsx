const rows = [
  { word: "Code", text: "Pick up a first language, or get better at one you already use." },
  { word: "Create", text: "Turn an idea into a real project with other members." },
  { word: "Discover", text: "Try different kinds of programming and find the one you like." },
];

export default function About() {
  return (
    <section id="about" className="py-[clamp(96px,13vw,190px)]">
      <div className="wrap">
        <h2 className="heading rise max-w-[19ch] text-[clamp(34px,5vw,70px)]">
          We learn next to each other, then build things with what we learned.
        </h2>

        <ul className="mt-[clamp(64px,9vw,130px)]">
          {rows.map(({ word, text }) => (
            <li key={word} className="group relative">
              <span className="rule-draw absolute inset-x-0 top-0 h-px origin-left bg-ink/30" />
              <span className="absolute inset-0 origin-bottom scale-y-0 bg-accent transition-transform duration-500 ease-out-expo group-hover:scale-y-100" />
              <div className="relative grid items-center gap-x-10 gap-y-3 py-8 transition-[padding,color] duration-500 ease-out-expo group-hover:px-6 group-hover:text-surface md:grid-cols-[1fr_minmax(0,360px)] md:py-10">
                <h3 className="heading text-[clamp(46px,9vw,132px)]">{word}</h3>
                <p className="text-[18px] leading-[1.5]">{text}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
