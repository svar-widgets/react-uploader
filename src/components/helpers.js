import { locale } from '@svar-ui/lib-dom';
import { en } from '@svar-ui/uploader-locales';

export function defaultLocale(l, group) {
  if (group) {
    if (l) {
      const eg = l.getGroup(group);
      if (eg) return eg;
    }
    return locale(en).getGroup(group);
  } else {
    return l || locale(en);
  }
}
