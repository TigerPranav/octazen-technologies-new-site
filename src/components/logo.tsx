import Image from "next/image";

export default function Logo({ className }: { className?: string }) {
  return (
    <span className={`inline-flex h-full items-center gap-2.5 ${className ?? ""}`}>
      <Image
        src="/octazen-icon.png"
        alt=""
        width={784}
        height={880}
        priority
        className="h-10 w-auto shrink-0"
      />
      <span className="flex flex-col items-start justify-center leading-none">
        <span className="text-[1.15rem] font-bold tracking-tight text-[#0A3494] sm:text-[1.3rem]">
          Octazen
        </span>
        <span className="mt-0.5 text-xs font-semibold tracking-wide text-black">
          Technologies LLP
        </span>
      </span>
    </span>
  );
}
