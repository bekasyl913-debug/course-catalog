import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";
export const metadata: Metadata = { title: "Course Catalog · Lab 8", description: "One catalog, REST and GraphQL" };
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body><header><Link className="brand" href="/courses">CC<span>Course Catalog</span></Link><nav><Link href="/courses">All courses</Link><Link href="/my-courses">GraphQL</Link><Link href="/my-courses-rest">REST</Link></nav></header>{children}<footer>Advanced Web Technologies <span>Lab 08 / GraphQL alongside REST</span></footer></body></html>;
}
