"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { stateFarmArchitectureRoutes } from "@/data/state-farm-architecture-case-study";
import styles from "./state-farm.module.css";

const PROJECTS = [
  { href: stateFarmArchitectureRoutes.architecture, label: "Architecture" },
  { href: stateFarmArchitectureRoutes.claims, label: "Claims" },
  { href: stateFarmArchitectureRoutes.myStateFarm, label: "My State Farm" },
] as const;

export function StateFarmProjectNav() {
  const pathname = usePathname();

  return (
    <nav className={styles.projectNav} aria-label="State Farm projects">
      <div className={styles.projectNavInner}>
        <Link
          href={stateFarmArchitectureRoutes.overview}
          className={styles.overviewLink}
          aria-current={
            pathname === stateFarmArchitectureRoutes.overview ? "page" : undefined
          }
        >
          State Farm overview
        </Link>
        <ul className={styles.projectNavList}>
          {PROJECTS.map((project) => {
            const active = pathname === project.href;
            return (
              <li key={project.href}>
                <Link
                  href={project.href}
                  className={active ? styles.projectNavActive : styles.projectNavLink}
                  aria-current={active ? "page" : undefined}
                >
                  {project.label}
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </nav>
  );
}
