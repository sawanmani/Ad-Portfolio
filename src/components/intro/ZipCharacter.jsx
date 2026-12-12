export default function ZipCharacter({ straining = false }) {
  return <span className="zip-avatar" data-pose={straining ? 'pull' : 'hang'} aria-hidden="true" />;
}
