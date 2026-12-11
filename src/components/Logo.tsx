import Image from "next/image";

export function Logo({ dark = false }: { dark?: boolean }) {
  return (
    <span className="flex items-center gap-2.5">
      <span className="grid h-9 w-9 place-items-center overflow-hidden rounded-full bg-white">
        <Image src="/logo.png" alt="" width={36} height={36} priority />
      </span>
      <span className={`text-[1.05rem] font-semibold tracking-tight ${dark ? "text-white" : "text-navy-900"}`}>Kartavya Technology</span>
    </span>
  );
}
