import { useState } from 'react';
import reactLogo from './assets/react.svg';
import contactIcon from './assets/icon-contact.svg';
import messageIcon from './assets/icon-message.svg';
import ChatView from './components/ChatView';
import ContactView from './components/ContactView';
import './App.css';

function App() {
  const [activeView, setActiveView] = useState<'chat' | 'contact'>('chat');

  return (
    <div className="root">
      <nav className="nav-pane">
        <img src={reactLogo} className="my-avatar" alt="my avatar" />

        <ul className="nav">
          <li className={activeView === 'chat' ? 'activeView' : undefined}>
            <a href="#" onClick={() => setActiveView('chat')}>
              <img src={messageIcon} alt="message icon" />
            </a>
          </li>

          <li className={activeView === 'contact' ? 'activeView' : undefined}>
            <a href="#" onClick={() => setActiveView('contact')}>
              <img src={contactIcon} alt="contact icon" />
            </a>
          </li>
        </ul>
      </nav>

      {activeView === 'chat' ? <ChatView /> : <ContactView />}
    </div>
  );
}

export default App;