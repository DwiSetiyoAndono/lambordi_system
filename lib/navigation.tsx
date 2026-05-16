"use client";

import { useLocale } from "next-intl";
import Link from "next/link";

export function LinkLocale({ href, ...props }: any) {
  const locale = useLocale();
  return <Link href={`/${locale}${href}`} {...props} />;
}