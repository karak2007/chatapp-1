import ThreadTopMenu from './ThreadTopMenu';
import ThreadList from './ThreadList';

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

type ThreadsPaneProps = {
  threads: Thread[];
  selectedThreadId: number;
  onSelectThread: (id: number) => void;
};

function ThreadsPane({ threads, selectedThreadId, onSelectThread }: ThreadsPaneProps) {
  return (
    <section className="threads-pane">
      <ThreadTopMenu />
      <ThreadList
        threads={threads}
        selectedThreadId={selectedThreadId}
        onSelectThread={onSelectThread}
      />
    </section>
  );
}

export default ThreadsPane;