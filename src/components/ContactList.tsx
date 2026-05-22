import reactLogo from '../assets/react.svg';

type Contact = {
  id: number;
  name: string;
  email: string;
  phone: string;
  status: string;
};

type ContactListProps = {
  contacts: Contact[];
  selectedContactId: number;
  onSelectContact: (id: number) => void;
};

function ContactList({ contacts, selectedContactId, onSelectContact }: ContactListProps) {
  return (
    <ul className="contact-list">
      {contacts.map((contact) => (
        <li
          key={contact.id}
          className={contact.id === selectedContactId ? 'active' : undefined}
        >
          <button type="button" onClick={() => onSelectContact(contact.id)}>
            <img src={reactLogo} className="avatar" alt="contact avatar" />
            <span>{contact.name}</span>
          </button>
        </li>
      ))}
    </ul>
  );
}

export default ContactList;