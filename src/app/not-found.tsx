import Link from 'next/link';
import { NOT_FOUND } from '@/constants/content';

export default function NotFound() {
  return (
    <main className="wrap center not-found">
      <h1 className="display">{NOT_FOUND.heading}</h1>
      <p>{NOT_FOUND.body}</p>
      <Link className="btn solid" href="/">
        {NOT_FOUND.cta}
      </Link>
    </main>
  );
}
