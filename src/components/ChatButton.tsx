'use client';
// Ouvre le conseiller en ligne (bulle de chat) depuis un bouton de la page.
export function ChatButton({ className, children }: { className?: string; children: React.ReactNode }) {
  return <button type="button" className={className} onClick={() => window.dispatchEvent(new Event('alwaan:chat'))}>{children}</button>;
}
