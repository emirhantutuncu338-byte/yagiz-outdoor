export default function RiderBackdrop() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-x-0 bottom-0 z-0 flex justify-center overflow-hidden"
      style={{
        maskImage: "linear-gradient(to top, #000 62%, transparent 100%)",
        WebkitMaskImage: "linear-gradient(to top, #000 62%, transparent 100%)",
      }}
    >
      <video
        className="h-auto w-full max-w-[1180px] opacity-[0.11]"
        src="media/rider-loop.webm"
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
      />
    </div>
  );
}
