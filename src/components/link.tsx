// 🔒 Единственная ссылка сайта: next/link без предзагрузки (28.12.2026).
//
// next/link по умолчанию скачивает целиком каждую статическую страницу, ссылка на которую попала на
// экран. У нас 36–42 ссылки на страницу × ~76 КБ = до 400 единиц ISR Reads за один показ (единица —
// 8 КБ) вместо ~20. На бесплатном Vercel их 1 000 000 за 30 дней; при превышении проект встаёт на паузу.
// 28.12 пришло предупреждение о 75 %. Не импортировать next/link напрямую — стережёт scripts/check-links.mjs.

import NextLink from "next/link";
import type { ComponentProps } from "react";

export default function Link(props: Omit<ComponentProps<typeof NextLink>, "prefetch">) {
  return <NextLink {...props} prefetch={false} />;
}
