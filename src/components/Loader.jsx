import { profile } from '../data.js';

export default function Loader({ hidden }) {
  return (
    <div id="loader" className={hidden ? 'hidden' : ''}>
      <div className="loader-logo">{profile.logo}</div>
      <div className="loader-bar"><div className="loader-fill" /></div>
    </div>
  );
}
