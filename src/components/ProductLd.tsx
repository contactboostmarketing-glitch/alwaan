'use client';
// Balisage Product de la fiche. Rendu serveur : l'offre standard (1 pièce, logo à l'emplacement par défaut).
// Sur le lien « textile vierge » (?vierge=1, page Textile vierge), l'offre décrite devient celle du vêtement sans marquage :
// même prix, même délai et mêmes règles de retour que ce que la page affiche.
import { useSearchParams } from 'next/navigation';

const Script = ({ data }: { data: object }) => <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />;

export function ProductLd({ printed, blank }: { printed: object; blank: object }) {
  const params = useSearchParams();
  return <Script data={params.get('vierge') !== null ? blank : printed} />;
}

export function ProductLdStatic({ data }: { data: object }) {
  return <Script data={data} />;
}
