import type { Metadata } from 'next';
import { Breadcrumbs } from '@/components/ui';
import { QuoteForm } from '@/app/devis/QuoteForm';
import { alternates } from '@/i18n/seo';

export const metadata: Metadata = { title: 'Request a quote', description: 'Free quote within 24 business hours from 10 pieces: several models, large quantities or a firm delivery date. Firm price and confirmed lead time.', alternates: alternates('en', '/devis') };
export default function QuotePage() {
  return (
    <>
      <Breadcrumbs lang="en" items={[['Quote']]} />
      <section className="wrap page-narrow">
        <h1>Request a quote</h1>
        <p className="muted mt8">Free quote, reply within 24 business hours with a firm price and a confirmed lead time.</p>
        <ul className="quote-cases">
          <li><b>From 50 pieces</b>, several models or a firm delivery date: we check stock and timing before we reply.</li>
          <li><b>10 to 49 pieces</b>: the price is already shown on each product page and you can order online right away, at the same price. A quote is still useful for a document to get approved or a mix of models.</li>
          <li><b>Under 10 pieces</b>: order directly online, with a live mock-up and price.</li>
        </ul>
        <QuoteForm />
      </section>
    </>
  );
}
