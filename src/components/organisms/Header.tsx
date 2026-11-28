import { Link, NavLink } from 'react-router-dom';
import type { Config } from '../../types';
import { CallButton } from '../molecules/CallButton';
export function Header({ config, menu, setMenu }: { config: Config; menu: boolean; setMenu: (value: boolean) => void }) {
  return (
    <header>
      <Link className="brand" to="/"><span className="mark">M<span>M</span></span><span>MIRROR MILE<small>AUTO DETAILING</small></span></Link>
      <button className="menu" onClick={() => setMenu(!menu)} aria-expanded={menu}>Menu</button>
      <nav className={menu ? 'open' : ''}>
        <NavLink to="/services">Services</NavLink><NavLink to="/gallery">Our work</NavLink><NavLink to="/reviews">Reviews</NavLink><NavLink to="/contact">Contact</NavLink>
        <CallButton config={config} label="Call us" />
      </nav>
    </header>
  );
}
