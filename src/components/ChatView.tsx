import { useState } from 'react';
import ThreadsPane from './ThreadsPane';
import MessagesPane from './MessagesPane';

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

const initialThreads: Thread[] = [
  {
    id: 1,
    name: 'Alice',
    title: 'The dream of the book is the design',
    date: '2025-11-04',
    messages: [
      { id: 1, from: 'them', text: 'Hello React!' },
      { id: 2, from: 'me', text: 'Welcome to learning React web app development.' },
    ],
  },
  {
    id: 2,
    name: 'Jim',
    title: 'Haha',
    date: '2025-11-04',
    messages: [
      { id: 1, from: 'them', text: 'Hi there!' },
      { id: 2, from: 'me', text: 'How are you today?' },
    ],
  },
  {
    id: 3,
    name: 'Harry',
    title: 'Modern React web app design',
    date: '2025-11-03',
    messages: [
      { id: 1, from: 'them', text: 'Does this app have a name?' },
      { id: 2, from: 'me', text: 'This is my Lab 8 React chat app.' },
    ],
  },
  {
    id: 4,
    name: 'Dia',
    title: 'No title',
    date: '2025-10-02',
    messages: [
      { id: 1, from: 'them', text: 'Can you see this message?' },
      { id: 2, from: 'me', text: 'Yes, it is working.' },
    ],
  },
];

type ChatViewProps = {
  menuIcon: string;
};

function ChatView({ menuIcon }: ChatViewProps) {
  const [threads, setThreads] = useState<Thread[]>(initialThreads);
  const [selectedThreadId, setSelectedThreadId] = useState<number>(1);

  const selectedThread = threads.find((thread) => thread.id === selectedThreadId) || threads[0];

  function addMessage(text: string) {
    const cleanText = text.trim();

    if (!cleanText) {
      return;
    }

    setThreads((currentThreads) =>
      currentThreads.map((thread) =>
        thread.id === selectedThreadId
          ? {
              ...thread,
              messages: [
                ...thread.messages,
                {
                  id: Date.now(),
                  from: 'me',
                  text: cleanText,
                },
              ],
            }
          : thread
      )
    );
  }

  return (
    <main className="chat-view">
      <ThreadsPane
        threads={threads}
        selectedThreadId={selectedThreadId}
        onSelectThread={setSelectedThreadId}
      />

      <MessagesPane
        thread={selectedThread}
        menuIcon={menuIcon}
        onAddMessage={addMessage}
      />
    </main>
  );
}

export default ChatView;