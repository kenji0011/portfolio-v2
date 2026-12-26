"use client";

import React from "react";
import Link, { LinkProps } from "next/link";
import { useRouter } from "next/navigation";
import { usePageTransition } from "@/components/providers/TransitionProvider";

type TransitionLinkProps = Omit<
  React.AnchorHTMLAttributes<HTMLAnchorElement>,
  "href"
> &
  Pick<LinkProps, "prefetch" | "replace" | "scroll"> & {
    href: string;
    transitionLabel?: string;
    children: React.ReactNode;
  };

export const TransitionLink: React.FC<TransitionLinkProps> = ({
  href,
  transitionLabel,
  onClick,
  onMouseEnter,
  onFocus,
  children,
  ...rest
}) => {
  const router = useRouter();
  const { navigate } = usePageTransition();

  const isExternal =
    href.startsWith("http") ||
    href.startsWith("mailto:") ||
    href.startsWith("tel:") ||
    href.endsWith(".pdf");

  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    onClick?.(e);
    if (e.defaultPrevented) return;
    if (isExternal) return;
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) {
      return;
    }

    e.preventDefault();
    navigate(href, transitionLabel);
  };

  const handlePrefetch = () => {
    if (!isExternal && !href.startsWith("#")) {
      const basePath = href.split("#")[0] || "/";
      router.prefetch(basePath);
    }
  };

  return (
    <Link
      href={href}
      onClick={handleClick}
      onMouseEnter={(e) => {
        handlePrefetch();
        onMouseEnter?.(e);
      }}
      onFocus={(e) => {
        handlePrefetch();
        onFocus?.(e);
      }}
      {...rest}
    >
      {children}
    </Link>
  );
};
