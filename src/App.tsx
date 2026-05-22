import { useState } from 'react';
import reactLogo from './assets/react.svg';
import contactIcon from './assets/icon-contact.svg';
import messageIcon from './assets/icon-message.svg';
import menuIcon from './assets/icon-menu.svg';
import ChatView from './components/ChatView';
import ContactView from './components/ContactView';
import './App.css';

type ActiveView = 'chat' | 'contact';

function App() {
  const [activeView, setActiveView] = useState<ActiveView>('chat');

  return (
    <div className="root">
      <nav className="nav-pane">
        <img src={reactLogo} className="my-avatar" alt="my avatar" />

        <ul className="nav">
          <li className={activeView === 'chat' ? 'activeView' : undefined}>
            <button type="button" onClick={() => setActiveView('chat')}>
              <img src={messageIcon} alt="message icon" />
            </button>
          </li>

          <li className={activeView === 'contact' ? 'activeView' : undefined}>
            <button type="button" onClick={() => setActiveView('contact')}>
              <img src={contactIcon} alt="contact icon" />
            </button>
          </li>
        </ul>
      </nav>

      {activeView === 'chat' ? (
        <ChatView menuIcon={menuIcon} />
      ) : (
        <ContactView menuIcon={menuIcon} />
      )}
    </div>
  );
}

export default App;