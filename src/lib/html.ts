/** Spread onto an element to render a trusted copy string that contains inline markup (<b>, <code>, &amp;). */
export const h = (html: string) => ({ dangerouslySetInnerHTML: { __html: html } });
