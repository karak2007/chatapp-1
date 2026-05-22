type Message = {
    id: number;
    from: 'me' | 'them';
    text: string;
  };
  
  type MessageListProps = {
    messages: Message[];
  };
  
  function MessageList({ messages }: MessageListProps) {
    return (
      <div className="message-list">
        {messages.map((message) => (
          <div
            key={message.id}
            className={message.from === 'me' ? 'message sent' : 'message received'}
          >
            {message.text}
          </div>
        ))}
      </div>
    );
  }
  
  export default MessageList;