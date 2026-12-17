// Closed teeth stay anchored to the fabric. The two open tapes meet at the pull.
export default function ZipTeeth() {
  return (
    <div className="zip-track" aria-hidden="true">
      <div className="zip-track__closed">
        <span className="zip-tape zip-tape--l" />
        <span className="zip-tape zip-tape--r" />
      </div>
      <div className="zip-track__open">
        <span className="zip-tape zip-tape--l" />
        <span className="zip-tape zip-tape--r" />
      </div>
    </div>
  );
}
