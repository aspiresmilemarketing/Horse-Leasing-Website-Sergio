import type { SVGProps } from "react";

/**
 * The WhatsApp logo glyph as an inline single-path SVG, inheriting the
 * surrounding text colour via `currentColor`. Decorative by default — the
 * accessible label lives on the link/button that wraps it.
 */
export function WhatsAppGlyph({ size = 24, ...props }: SVGProps<SVGSVGElement> & { size?: number }) {
  return (
    <svg
      viewBox="0 0 32 32"
      width={size}
      height={size}
      fill="currentColor"
      aria-hidden="true"
      focusable="false"
      {...props}
    >
      <path d="M16.04 4C9.96 4 5 8.96 5 15.04c0 2.13.59 4.12 1.62 5.83L5 28l7.3-1.6a11 11 0 0 0 3.74.65h.01C22.12 27.05 27 22.08 27 16c0-3.04-1.18-5.9-3.33-8.05A11.32 11.32 0 0 0 16.04 4Zm0 2.01c2.4 0 4.66.94 6.36 2.64a8.96 8.96 0 0 1 2.64 6.39c0 4.97-4.04 9.01-9.02 9.01h-.01a9.1 9.1 0 0 1-3.45-.68l-.25-.1-3.85.85.82-3.75-.16-.26a8.96 8.96 0 0 1-1.4-4.81c0-4.97 4.05-9.02 9.02-9.02Zm-5.13 4.86c-.24 0-.63.09-.96.45-.33.36-1.26 1.23-1.26 3s1.29 3.48 1.47 3.72c.18.24 2.54 3.88 6.16 5.3 3.01 1.18 3.62.95 4.28.89.66-.06 2.13-.87 2.43-1.71.3-.84.3-1.56.21-1.71-.09-.15-.33-.24-.69-.42-.36-.18-2.13-1.05-2.46-1.17-.33-.12-.57-.18-.81.18-.24.36-.93 1.17-1.14 1.41-.21.24-.42.27-.78.09-.36-.18-1.52-.56-2.89-1.78-1.07-.95-1.79-2.13-2-2.49-.21-.36-.02-.55.16-.73.16-.16.36-.42.54-.63.18-.21.24-.36.36-.6.12-.24.06-.45-.03-.63-.09-.18-.81-1.95-1.11-2.67-.29-.7-.59-.6-.81-.61-.21-.01-.45-.01-.69-.01Z" />
    </svg>
  );
}

export default WhatsAppGlyph;
