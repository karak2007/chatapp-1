import { useState } from 'react';

type NewMessageFormProps = {
  onAddMessage: (text: string) => void;
};

function NewMessageForm({ onAddMessage }: NewMessageFormProps) {
  const [message, setMessage] = useState('');

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    onAddMessage(message);
    setMessage('');
  }

  return (
    <form className="new-message-form" onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="Please enter a message..."
        value={message}
        onChange={(event) => setMessage(event.target.value)}
      />

      <button type="submit">Send</button>
    </form>
  );
}

export default NewMessageForm;