import { notFound } from 'next/navigation';
import { InvitationPage } from '@/components/InvitationPage';
import { VIEW_KEYS, isViewKey } from '@/lib/views';

// Static export: only the views in content.ts → VIEWS exist
// (/sangt/, /recptn/, /brbr/, /shdi/, /hldi/, /sangsh/). Anything else is the 404 page.
export const dynamicParams = false;

export function generateStaticParams(): { view: string }[] {
  return VIEW_KEYS.map((view) => ({ view }));
}

export default async function ViewPage({ params }: { params: Promise<{ view: string }> }) {
  const { view } = await params;
  if (!isViewKey(view)) notFound();
  return <InvitationPage view={view} />;
}
