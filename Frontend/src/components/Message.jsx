function Message({ message }) {
  if (!message.text) {
    return null
  }

  const className =
    message.type === 'success' ? 'app-message app-message-success' : 'app-message app-message-error'

  return <div className={className}>{message.text}</div>
}

export default Message