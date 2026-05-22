type MessageTopMenuProps = {
    threadName: string;
    menuIcon: string;
  };
  
  function MessageTopMenu({ threadName, menuIcon }: MessageTopMenuProps) {
    return (
      <div className="message-top-menu">
        <h2>{threadName}</h2>
  
        <button type="button">
          <img src={menuIcon} alt="menu icon" />
        </button>
      </div>
    );
  }
  
  export default MessageTopMenu;