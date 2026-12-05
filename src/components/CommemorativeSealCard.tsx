export function CommemorativeSealCard() {
  return (
    <div className="bg-white border border-[#E4DDD3] rounded-2xl p-6 text-center">
      <div className="mx-auto w-24 h-24 flex items-center justify-center">
        <svg
          viewBox="0 0 120 120"
          className="w-full h-full text-[#B87A14]"
          aria-hidden="true"
        >
          <circle
            cx="60"
            cy="60"
            r="52"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.25"
            strokeDasharray="3 3"
          />
          <circle
            cx="60"
            cy="60"
            r="44"
            fill="#F8F3EB"
            stroke="currentColor"
            strokeWidth="1.5"
          />
          <path
            d="M36 52 L60 40 L84 52 L60 64 Z"
            fill="none"
            stroke="#181512"
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
          <path
            d="M44 57 V69 C44 73 51 76 60 76 C69 76 76 73 76 69 V57"
            fill="none"
            stroke="#181512"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
          <line
            x1="84"
            y1="52"
            x2="84"
            y2="71"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
          <circle cx="84" cy="73" r="2.2" fill="currentColor" />
        </svg>
      </div>

      <p className="text-xs text-[#7A6F63] mt-3">
        Mención de Honor <span aria-hidden="true">·</span> 2026
      </p>
      <p className="font-serif text-xl text-[#181512] mt-1">Para Tami</p>
      <p className="text-sm text-[#5C5349] mt-2 leading-relaxed">
        Por tu esfuerzo admirable y por todo lo que seguirás aprendiendo y conquistando.
      </p>
      <div className="mt-4 pt-4 border-t border-[#EFEAE2] flex items-center justify-between text-xs text-[#6B6257]">
        <span>De parte de un buen amigo</span>
        <span aria-hidden="true">·</span>
        <span className="tabular-nums">2026</span>
      </div>
    </div>
  );
}
