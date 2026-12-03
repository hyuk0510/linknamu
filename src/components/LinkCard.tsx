type LinkCardProps = {
  emoji: string;
  title: string;
  url: string;
};

export default function LinkCard({ emoji, title, url }: LinkCardProps) {
  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      className="grid w-full grid-cols-[1.75rem_1fr_1.75rem] items-center rounded-3xl border border-white/70 bg-white/40 px-5 py-[1.125rem] shadow-[0_8px_24px_-8px_rgba(160,90,50,0.18),inset_0_1px_0_rgba(255,255,255,0.8)] backdrop-blur-xl transition-colors duration-300 hover:bg-white/65 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#b5704a]"
    >
      <span aria-hidden="true" className="text-xl leading-none">
        {emoji}
      </span>
      <span className="text-center font-semibold">{title}</span>
    </a>
  );
}
