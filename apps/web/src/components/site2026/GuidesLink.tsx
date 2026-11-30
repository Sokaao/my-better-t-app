"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

// Lien « Guides » de l'en-tête : marqué comme page courante sur /guides et ses sous-pages.
export default function GuidesLink({ className }: { className?: string }) {
	const pathname = usePathname();
	const actif = pathname === "/guides" || pathname.startsWith("/guides/");
	return (
		<Link href="/guides" className={className} aria-current={actif ? "page" : undefined}>
			Guides
		</Link>
	);
}
