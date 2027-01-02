/** Time left until `startsAt` (unix seconds). */
export default function Countdown({ now, startsAt }: { now: number | null; startsAt: number }) {
  if (now !== null && now >= startsAt) {
    return <p className="font-pixel text-[clamp(28px,4.4vw,60px)] text-accent">Happening now</p>;
  }

  const left = now === null ? null : startsAt - now;
  const units: [string, number | null][] = [
    ["days", left && Math.floor(left / 86400)],
    ["hours", left && Math.floor(left / 3600) % 24],
    ["min", left && Math.floor(left / 60) % 60],
    ["sec", left && left % 60],
  ];

  return (
    <dl role="timer" className="flex gap-x-[clamp(18px,3vw,44px)]">
      {units.map(([label, value]) => (
        <div key={label} className="flex flex-col-reverse">
          <dt className="mt-1 text-[15px] text-ink/70">{label}</dt>
          <dd className="overflow-clip font-pixel text-[clamp(34px,5vw,68px)] leading-none">
            <span key={value} className="tick block">
              {value === null ? "--" : String(value).padStart(2, "0")}
            </span>
          </dd>
        </div>
      ))}
    </dl>
  );
}
