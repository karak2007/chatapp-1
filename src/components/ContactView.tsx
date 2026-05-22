import { useState } from 'react';
import ContactsPane from './ContactsPane';
import ContactDetail from './ContactDetail';

type Contact = {
  id: number;
  name: string;
  email: string;
  phone: string;
  status: string;
};

const contacts: Contact[] = [
  {
    id: 1,
    name: 'Harry',
    email: 'harry@example.com',
    phone: '021 111 111',
    status: 'Online',
  },
  {
    id: 2,
    name: 'Dia',
    email: 'dia@example.com',
    phone: '021 222 222',
    status: 'Busy',
  },
  {
    id: 3,
    name: 'Alice',
    email: 'alice@example.com',
    phone: '021 333 333',
    status: 'Online',
  },
  {
    id: 4,
    name: 'Patrick',
    email: 'patrick@example.com',
    phone: '021 444 444',
    status: 'Away',
  },
  {
    id: 5,
    name: 'Krabs',
    email: 'krabs@example.com',
    phone: '021 555 555',
    status: 'Offline',
  },
  {
    id: 6,
    name: 'Sandy',
    email: 'sandy@example.com',
    phone: '021 666 666',
    status: 'Online',
  },
];

type ContactViewProps = {
  menuIcon: string;
};

function ContactView({ menuIcon }: ContactViewProps) {
  const [selectedContactId, setSelectedContactId] = useState<number>(1);

  const selectedContact =
    contacts.find((contact) => contact.id === selectedContactId) || contacts[0];

  return (
    <main className="contact-view">
      <ContactsPane
        contacts={contacts}
        selectedContactId={selectedContactId}
        onSelectContact={setSelectedContactId}
      />

      <ContactDetail contact={selectedContact} menuIcon={menuIcon} />
    </main>
  );
}

export default ContactView;