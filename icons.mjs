// Inline vector icons inherit the surrounding text color.
const shapes = {
  play: '<circle cx="12" cy="12" r="9.5"/><path d="m10 8 6 4-6 4z" fill="currentColor" stroke-width="1"/>',
  mail: '<rect x="2" y="4.5" width="20" height="15" rx="2.5"/><path d="m3 6 8 6a1.7 1.7 0 0 0 2 0l8-6"/>',
  pin: '<path d="M20 10c0 5.2-6.2 11-7.7 12a.6.6 0 0 1-.6 0C10.2 21 4 15.2 4 10a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="2.9"/>',
  scholar: '<path d="M1 8 12 3l11 5-11 5z" fill="currentColor" stroke-width="1.1"/><path d="M6 12v5q6 4 12 0v-5l-6 2.8z" fill="currentColor" stroke="none"/><path d="M22 9v7m0-1-.6 2m.6-2 .6 2"/>',
  github: '<path stroke="none" fill="currentColor" d="M12 .6a11.7 11.7 0 0 0-3.7 22.8c.6.1.8-.3.8-.6v-2.2c-3.2.7-3.9-1.4-3.9-1.4-.6-1.3-1.4-1.7-1.4-1.7-1-.8.1-.8.1-.8 1.2.1 1.8 1.2 1.8 1.2 1.1 1.9 2.8 1.4 3.5 1a2.5 2.5 0 0 1 .8-1.5c-2.7-.3-5.4-1.3-5.4-5.8 0-1.3.5-2.3 1.3-3.2-.1-.3-.6-1.5.1-3.1 0 0 1-.3 3.3 1.2a11 11 0 0 1 5.9 0c2.2-1.5 3.2-1.2 3.2-1.2.7 1.6.3 2.8.1 3.1.8.9 1.2 1.9 1.2 3.2 0 4.6-2.7 5.5-5.3 5.8.4.4.8 1.1.8 2.2v3.2c0 .3.2.7.8.6A11.7 11.7 0 0 0 12 .6Z"/>',
  x: '<path stroke="none" fill="currentColor" d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>',
  orcid: '<circle cx="12" cy="12" r="10.5"/><path d="M7 10v7m0-10v-.1M11 8v9h2.5a4.5 4.5 0 0 0 0-9z"/>',
  file: '<path d="M13 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9zm0 0v7h7M8 13h8m-8 4h6"/>',
  code: '<path d="m7 7-5 5 5 5M17 7l5 5-5 5M14 4l-4 16"/>',
  link: '<path d="M14 4h6v6m0-6L10 14m0-10H6a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-4"/>',
  cite: '<path d="M8.5 3H8q-3 0-3 3v3q0 3-3 3 3 0 3 3v3q0 3 3 3h.5m7-18h.5q3 0 3 3v3q0 3 3 3-3 0-3 3v3q0 3-3 3h-.5"/>',
  copy: '<rect x="8" y="8" width="13" height="13" rx="2"/><path d="M4 16q-1 0-1-2V5q0-2 2-2h9q2 0 2 1"/>',
  print: '<path d="M6 8V3h12v5M6 17H3V9h18v8h-3M6 14h12v7H6zM17 11.5h1"/>',
  close: '<path d="m6 6 12 12m0-12L6 18"/>',
  down: '<path d="m6 9 6 6 6-6"/>',
  up: '<path d="M12 20V4m-6 6 6-6 6 6"/>',
  moon: '<path d="M20.8 14A9.2 9.2 0 0 1 10 3.2 9.1 9.1 0 1 0 20.8 14Z"/>',
  sun: '<circle cx="12" cy="12" r="4.3"/><path d="M12 1.5v2m0 17v2m10.5-10.5h-2m-17 0h-2m17.9-7.4L18 6M6 18l-1.4 1.4m14.8 0L18 18M6 6 4.6 4.6"/>',
  menu: '<path d="M3 6h18M3 12h18M3 18h18"/>',
  zoom: '<circle cx="10.2" cy="10.2" r="7"/><path d="m15.5 15.5 5.5 5.5M7 10h6M10 7v6"/>'
};

export function icon(name) {
  return '<svg aria-hidden="true" class="icon icon-' + name +
    '" viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">' +
    shapes[name] + '</svg>';
}
