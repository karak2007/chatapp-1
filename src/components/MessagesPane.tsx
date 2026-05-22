import MessageTopMenu from './MessageTopMenu';
import MessageList from './MessageList';
import NewMessageForm from './NewMessageForm';

type Message = {
  id: number;
  from: 'me' | 'them';
  text: string;
};

type Thread = {
  id: number;
  name: string;
  title: string;
  date: string;
  messages: Message[];
};

type MessagesPaneProps = {
  thread: Thread;
  menuIcon: string;
  onAddMessage: (text: string) => void;
};

function MessagesPane({ thread, menuIcon, onAddMessage }: MessagesPaneProps) {
  return (
    <section className="messages-pane">
      <MessageTopMenu threadName={thread.name} menuIcon={menuIcon} />
      <MessageList messages={thread.messages} />
      <NewMessageForm onAddMessage={onAddMessage} />
    </section>
  );
}

export default MessagesPane;