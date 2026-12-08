import type { ReactNode } from "react";
import { RootDocument } from "@/src/components/RootDocument";
import { buildRootMetadata } from "@/src/lib/metadata";

export const metadata = buildRootMetadata();
export { viewport } from "@/src/lib/metadata";

export default function RootLayout({ children }: { children: ReactNode }) {
  return <RootDocument>{children}</RootDocument>;
}
