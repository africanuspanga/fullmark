import Image from "next/image";
import { waLink } from "@/lib/site";

export function WhatsAppFloat() {
  return (
    <a
      href={waLink()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Fullmark Solutions on WhatsApp"
      className="fixed right-5 bottom-5 z-50 block size-15 transition-transform duration-200 drop-shadow-[0_6px_16px_rgba(10,17,18,0.35)] hover:scale-110 sm:right-6 sm:bottom-6"
    >
      <Image src="/whatsapp.png" alt="" width={60} height={60} className="size-full" />
    </a>
  );
}
