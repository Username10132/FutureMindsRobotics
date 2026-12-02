import { createContext, type ReactNode, useCallback, useContext, useMemo, useState } from 'react';
import type { ModalKind } from '@/components/contact-modal';

type ContactApi = {
  openContact: (kind: ModalKind) => void;
  closeContact: () => void;
  contactKind: ModalKind | null;
  contactNonce: number;
};

const ContactContext = createContext<ContactApi>({
  openContact: () => undefined,
  closeContact: () => undefined,
  contactKind: null,
  contactNonce: 0,
});

export function ContactProvider({ children }: { children: ReactNode }) {
  const [contactKind, setContactKind] = useState<ModalKind | null>(null);
  const [contactNonce, setContactNonce] = useState(0);
  const openContact = useCallback((kind: ModalKind) => {
    setContactKind(kind);
    setContactNonce((nonce) => nonce + 1);
  }, []);
  const closeContact = useCallback(() => setContactKind(null), []);
  const value = useMemo(
    () => ({ openContact, closeContact, contactKind, contactNonce }),
    [openContact, closeContact, contactKind, contactNonce],
  );
  return (
    <ContactContext.Provider value={value}>
      {children}
    </ContactContext.Provider>
  );
}

export function useContact() {
  return useContext(ContactContext).openContact;
}

export function useContactPanel() {
  const { closeContact, contactKind, contactNonce } = useContext(ContactContext);
  return { closeContact, contactKind, contactNonce };
}
