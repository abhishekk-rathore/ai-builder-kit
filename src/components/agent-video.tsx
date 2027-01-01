export function AgentVideo({
  src,
  title,
}: {
  src: string;
  title: string;
}) {
  return (
    <video
      className="mx-auto max-h-[640px] w-full rounded-2xl border border-border bg-black object-contain"
      controls
      playsInline
      preload="metadata"
      aria-label={`${title} demo video`}
    >
      <source src={src} type="video/mp4" />
    </video>
  );
}
