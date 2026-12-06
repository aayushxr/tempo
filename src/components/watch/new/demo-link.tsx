"use client";

import type { ReactNode } from "react";

import { openDemo } from "../demo-dialog";
import { buttons } from "./ui";

/** A link to the details form: opens it as a pop-up, or leads to the form at the foot of the page. */
export function DemoLink({
  className = buttons.primary,
  children,
}: {
  className?: string;
  children: ReactNode;
}) {
  return (
    <a href="#demo" onClick={openDemo} className={className}>
      {children}
    </a>
  );
}
