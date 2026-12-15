import type { ComponentProps } from 'react';
import { Link as WakuLink } from 'waku';

type WakuLinkProps = ComponentProps<typeof WakuLink>;

/**
 * Waku's generated route types only accept literal routes. Our localized hrefs are
 * computed at runtime, so loosen the `to` prop while keeping Waku's client navigation.
 */
export function Link({ to, ...props }: Omit<WakuLinkProps, 'to'> & { to: string }) {
  return <WakuLink to={to as WakuLinkProps['to']} {...props} />;
}
