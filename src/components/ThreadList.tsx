import reactLogo from '../assets/react.svg';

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

type ThreadListProps = {
  threads: Thread[];
  selectedThreadId: number;
  onSelectThread: (id: number) => void;
};

function ThreadList({ threads, selectedThreadId, onSelectThread }: ThreadListProps) {
  return (
    <ul className="thread-list">
      {threads.map((thread) => (
        <li
          key={thread.id}
          className={thread.id === selectedThreadId ? 'active' : undefined}
        >
          <button type="button" onClick={() => onSelectThread(thread.id)}>
            <img src={reactLogo} className="avatar" alt="thread avatar" />

            <div className="thread-info">
              <strong>{thread.name}</strong>
              <span>{thread.title}</span>
            </div>

            <small>{thread.date}</small>
          </button>
        </li>
      ))}
    </ul>
  );
}

export default ThreadList;