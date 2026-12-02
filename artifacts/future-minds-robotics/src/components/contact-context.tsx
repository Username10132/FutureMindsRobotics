import { createContext, type ReactNode, useContext, useState } from 'react';
import { createPortal } from 'react-dom';
import { ContactModal, type ModalKind } from '@/components/contact-modal';

type ContactApi = {
  openContact: (kind: ModalKind) => void;
};

const ContactContext = createContext<ContactApi>({
  openContact: () => undefined,
});

export function ContactProvider({ children }: { children: ReactNode }) {
  const [modal, setModal] = useState<ModalKind | null>(null);
  return (
    <ContactContext.Provider value={{ openContact: (kind) => setModal(kind) }}>
      {children}
      {modal ? createPortal(<ContactModal kind={modal} onClose={() => setModal(null)} />, document.body) : null}
    </ContactContext.Provider>
  );
}

export function useContact() {
  return useContext(ContactContext).openContact;
}
