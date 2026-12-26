/** The UAE flag. The pole is always on the left, also in Arabic, so it must not be mirrored. */
export function Flag() {
  return (
    <svg viewBox="0 0 12 6" aria-hidden="true">
      <path fill="#00843d" d="M0 0h12v2H0z" />
      <path fill="#fff" d="M0 2h12v2H0z" />
      <path fill="#000" d="M0 4h12v2H0z" />
      <path fill="#c8102e" d="M0 0h3v6H0z" />
    </svg>
  );
}
