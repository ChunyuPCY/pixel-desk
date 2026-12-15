import { Link } from '@/components/app-link';
import { getMessages, localizedPath, type Category, type Locale } from '@/i18n';

const categoryStyles: Record<Category, string> = {
  keyboard: 'bg-pink',
  terminal: 'bg-sky',
  daily: 'bg-mint',
};

export function categoryStyle(category: Category): string {
  return categoryStyles[category];
}

export function CategoryBadge({
  category,
  locale,
  link = false,
}: {
  category: Category;
  locale: Locale;
  link?: boolean;
}) {
  const t = getMessages(locale);
  const label = t[`categories.${category}.name`];
  const className = `pixel-tag ${categoryStyles[category]}`;
  if (!link) return <span className={className}>{label}</span>;
  return (
    <Link
      to={localizedPath(locale, `blog/category/${category}`)}
      className={`${className} no-underline hover:brightness-95`}
    >
      {label}
    </Link>
  );
}
