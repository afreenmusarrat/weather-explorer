function ErrorMessage({ message }) {
  if (!message) return null;

  return (
    <div style={{ backgroundColor: '#ffebee', color: '#c62828', padding: '15px', borderRadius: '5px', marginBottom: '20px' }}>
      <strong>Error: </strong> {message}
    </div>
  );
}

export default ErrorMessage;