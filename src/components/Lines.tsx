import { Fragment } from 'react';

/** Renders text lines separated by <br /> (the line breaks are hidden on small screens via CSS). */
export function Lines({ lines }: { lines: readonly string[] }) {
  return (
    <>
      {lines.map((line, i) => (
        <Fragment key={line}>
          {i > 0 && (
            <>
              {' '}
              <br />
            </>
          )}
          {line}
        </Fragment>
      ))}
    </>
  );
}
