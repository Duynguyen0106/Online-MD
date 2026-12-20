import Image from "next/image";

export function Mascot({
  className,
  priority = false,
}: {
  className?: string;
  priority?: boolean;
}) {
  return (
    <Image
      src="/mascot/owl-doctor.png"
      alt="Online MD mascot, an owl physician wearing glasses, a white coat, and a stethoscope"
      width={606}
      height={820}
      priority={priority}
      className={className}
    />
  );
}
