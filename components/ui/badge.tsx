export const Badge = ({ text }: { text: string }) => (
  <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-zinc-800/50 text-zinc-300 border border-zinc-700/50 hover:bg-zinc-700 transition-colors cursor-default">
    {text}
  </span>
);
