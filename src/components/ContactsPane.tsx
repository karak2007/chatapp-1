import ContactTopMenu from './ContactTopMenu';
import ContactList from './ContactList';

type Contact = {
  id: number;
  name: string;
  email: string;
  phone: string;
  status: string;
};

type ContactsPaneProps = {
  contacts: Contact[];
  selectedContactId: number;
  onSelectContact: (id: number) => void;
};

function ContactsPane({ contacts, selectedContactId, onSelectContact }: ContactsPaneProps) {
  return (
    <section className="contacts-pane">
      <ContactTopMenu />
      <ContactList
        contacts={contacts}
        selectedContactId={selectedContactId}
        onSelectContact={onSelectContact}
      />
    </section>
  );
}

export default ContactsPane;