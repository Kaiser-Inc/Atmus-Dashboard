import Image from "next/image";
import Link from "next/link";

export function Logo() {
  return (
    <Link href="/" title="Pagina Inicial">
      <Image src="/Logo.svg" alt="Atmus Logo" width={116} height={32} />
    </Link>
  );
}
