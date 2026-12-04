type LinkCardProps = {
  emoji: string;
  title: string;
  url: string;
  clicks: number;
  onClick: () => void;
};

export default function LinkCard({
  emoji,
  title,
  url,
  clicks,
  onClick,
}: LinkCardProps) {
  return (
    <a
      href={url}
      onClick={onClick}
      target="_blank"
      rel="noopener noreferrer"
      className="grid w-full grid-cols-[3.5rem_1fr_3.5rem] items-center rounded-3xl border border-white/70 bg-white/40 px-5 py-[1.125rem] shadow-[0_8px_24px_-8px_rgba(160,90,50,0.18),inset_0_1px_0_rgba(255,255,255,0.8)] backdrop-blur-xl transition-colors duration-300 hover:bg-white/65 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#b5704a]"
    >
      <span aria-hidden="true" className="text-xl leading-none">
        {emoji}
      </span>
      <span className="text-center font-semibold">{title}</span>
      <span className="text-right text-xs tabular-nums text-[#7a6257]">
        {clicks.toLocaleString("ko-KR")}회
      </span>
    </a>
  );
}
