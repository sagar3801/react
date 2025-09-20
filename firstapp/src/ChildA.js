function ChildA({ onIncrement }) {
  return (
    <div>
      <h3>Child A</h3>
      <button onClick={onIncrement}>Increment Count</button>
    </div>
  );
}

export default ChildA;
