import reactLogo from '../assets/react.svg';

type Contact = {
  id: number;
  name: string;
  email: string;
  phone: string;
  status: string;
};

type ContactDetailProps = {
  contact: Contact;
  menuIcon: string;
};

function ContactDetail({ contact, menuIcon }: ContactDetailProps) {
  return (
    <section className="contact-detail">
      <div className="message-top-menu">
        <h2>{contact.name}</h2>

        <button type="button">
          <img src={menuIcon} alt="menu icon" />
        </button>
      </div>

      <div className="contact-card">
        <img src={reactLogo} className="large-avatar" alt="contact avatar" />

        <h3>{contact.name}</h3>
        <p>Email: {contact.email}</p>
        <p>Phone: {contact.phone}</p>
        <p>Status: {contact.status}</p>

        <div className="detail-buttons">
          <button type="button">Update Contact</button>
          <button type="button">Reset Info</button>
        </div>
      </div>
    </section>
  );
}

export default ContactDetail;