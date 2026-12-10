import { NavLink } from 'react-router-dom';

export default function Sidebar() {
  return (
    <aside className="sidebar">
      <h6>Menu</h6>
      <NavLink to="/" end>Dashboard</NavLink>
      <NavLink to="/servers" end>Servers</NavLink>
      <NavLink to="/servers/add">Add Server</NavLink>
    </aside>
  );
}
