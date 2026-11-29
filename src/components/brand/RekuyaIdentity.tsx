import React, { useId } from "react";

export type BrandTone = "light" | "dark" | "gold";

function getToneStroke(tone: BrandTone, gradId: string) {
  if (tone === "gold") return `url(#${gradId})`;
  if (tone === "light") return "#FAF6EE";
  return "#231710";
}

export function RekuyaWordmark({
  className = "h-10 w-auto",
  tone = "light",
  compact = false,
}: {
  className?: string;
  tone?: BrandTone;
  compact?: boolean;
}) {
  const uid = useId().replace(/:/g, "");
  const gradId = `rekuya-foil-${uid}`;
  const mainColor =
    tone === "dark" ? "#231710" : tone === "gold" ? "#E3B65B" : "#FAF6EE";
  const subColor =
    tone === "dark"
      ? "#6B584A"
      : tone === "gold"
        ? "#C8922E"
        : "rgba(250, 246, 238, 0.72)";
  const accentStroke = getToneStroke(tone, gradId);

  if (compact) {
    return (
      <span className={`inline-flex items-center gap-3 ${className}`}>
        <AtreyapuramSeal tone={tone === "dark" ? "dark" : "gold"} className="h-9 w-9 shrink-0" />
        <span className="flex flex-col leading-none">
          <span
            className="font-serif-display text-[1.45rem] font-semibold tracking-[0.24em] uppercase"
            style={{ color: mainColor }}
          >
            REKUYA
          </span>
          <span
            className="mt-0.5 font-mono-stamp text-[9px] font-medium tracking-[0.22em] uppercase"
            style={{ color: subColor }}
          >
            ATREYAPURAM • GI TAGGED
          </span>
        </span>
      </span>
    );
  }

  return (
    <svg
      viewBox="0 0 320 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      role="img"
      aria-label="REKUYA — House of Atreyapuram"
    >
      <defs>
        <linearGradient id={gradId} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#E6BE6A" />
          <stop offset="50%" stopColor="#C8922E" />
          <stop offset="100%" stopColor="#9B6A17" />
        </linearGradient>
      </defs>
      <text
        x="160"
        y="30"
        textAnchor="middle"
        fill={mainColor}
        style={{
          fontFamily: "var(--font-serif), Georgia, serif",
          fontSize: "29px",
          fontWeight: 600,
          letterSpacing: "0.28em",
        }}
      >
        REKUYA
      </text>
      <path
        d="M24 42 H140"
        stroke={accentStroke}
        strokeWidth="0.9"
        strokeOpacity="0.85"
      />
      <path
        d="M150 42 L160 37 L170 42 L160 47 Z"
        stroke={accentStroke}
        strokeWidth="1"
        fill="none"
      />
      <path
        d="M180 42 H296"
        stroke={accentStroke}
        strokeWidth="0.9"
        strokeOpacity="0.85"
      />
      <text
        x="160"
        y="58"
        textAnchor="middle"
        fill={subColor}
        style={{
          fontFamily: "var(--font-sans), sans-serif",
          fontSize: "8.5px",
          fontWeight: 500,
          letterSpacing: "0.34em",
        }}
      >
        HOUSE OF ATREYAPURAM
      </text>
    </svg>
  );
}

export function AtreyapuramSeal({
  className = "h-20 w-20",
  tone = "gold",
  topText = "ATREYAPURAM • GI-TAGGED CRAFT",
  bottomText = "16.8358° N • 81.7878° E",
}: {
  className?: string;
  tone?: BrandTone;
  topText?: string;
  bottomText?: string;
}) {
  const uid = useId().replace(/:/g, "");
  const gradId = `seal-foil-${uid}`;
  const topArcId = `seal-top-${uid}`;
  const botArcId = `seal-bot-${uid}`;
  const stroke = getToneStroke(tone, gradId);
  const textFill =
    tone === "dark" ? "#231710" : tone === "gold" ? "#E3B65B" : "#FAF6EE";

  return (
    <svg
      viewBox="0 0 160 160"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      role="img"
      aria-label={`${topText} ${bottomText}`}
    >
      <defs>
        <linearGradient id={gradId} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#E6BE6A" />
          <stop offset="52%" stopColor="#C8922E" />
          <stop offset="100%" stopColor="#9B6A17" />
        </linearGradient>
        <path id={topArcId} d="M 20,80 A 60,60 0 1,1 140,80" />
        <path id={botArcId} d="M 23,84 A 57,57 0 0,0 137,84" />
      </defs>

      <circle cx="80" cy="80" r="76" stroke={stroke} strokeWidth="0.9" />
      <circle
        cx="80"
        cy="80"
        r="70"
        stroke={stroke}
        strokeWidth="1.1"
        strokeDasharray="1.2 4.2"
        strokeLinecap="round"
      />
      <circle cx="80" cy="80" r="49" stroke={stroke} strokeWidth="0.9" />

      <text
        fill={textFill}
        fontSize="6.9"
        fontWeight="600"
        letterSpacing="0.23em"
        style={{ fontFamily: "var(--font-mono), monospace" }}
      >
        <textPath href={`#${topArcId}`} startOffset="50%" textAnchor="middle">
          {topText}
        </textPath>
      </text>

      <text
        fill={textFill}
        fontSize="6.4"
        fontWeight="500"
        letterSpacing="0.2em"
        style={{ fontFamily: "var(--font-mono), monospace" }}
      >
        <textPath href={`#${botArcId}`} startOffset="50%" textAnchor="middle">
          {bottomText}
        </textPath>
      </text>

      {/* Centerpiece: Inverted Kunda dome, twin lifting Reku sheets & ghee drop */}
      <path
        d="M 53 95 A 27 23 0 0 1 107 95"
        stroke={stroke}
        strokeWidth="1.5"
        fill="none"
      />
      <line
        x1="48"
        y1="95"
        x2="112"
        y2="95"
        stroke={stroke}
        strokeWidth="1"
      />
      <path
        d="M 56 83 Q 80 71 104 83"
        stroke={stroke}
        strokeWidth="1.25"
        fill="none"
      />
      <path
        d="M 59 74 Q 80 62 101 74"
        stroke={stroke}
        strokeWidth="1"
        strokeOpacity="0.85"
        fill="none"
      />
      <line
        x1="71"
        y1="102"
        x2="89"
        y2="102"
        stroke={stroke}
        strokeWidth="0.9"
      />
      <circle cx="80" cy="60" r="2" fill={textFill} />
    </svg>
  );
}
