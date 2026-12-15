import { theme } from './theme.js';

export const filledCta = ({ bg = theme.cozyBrown[100], color = theme.white, ...rest } = {}) => ({
  variant: 'filled',
  phrase: 'Shop now',
  color,
  bg,
  borderColor: bg,
  borderWidth: '15px 45px',
  transform: 'none',
  tdClass: 'newsletterContainer',
  ...rest,
});

export const underlineCta = ({ color = theme.white, ...rest } = {}) => ({
  variant: 'underline',
  phrase: 'Shop now',
  color,
  transform: 'none',
  tdClass: 'newsletterContainer',
  ...rest,
});