import { Link } from 'react-router-dom';
export function Footer() {
  return <footer className="wrap"><span>© {new Date().getFullYear()} Mirror Mile Auto Detailing</span><Link to="/admin">Gallery editor (local demo)</Link></footer>;
}
