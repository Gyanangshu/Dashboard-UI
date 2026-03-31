import { NavLink } from 'react-router-dom';
import { MyProjectNavLinks, OrchestratorNavLinks, AdminNavLinks } from '../../data/mockData.js';

const Sidebar = ({ onNavClick }) => {

  const linkClass = ({ isActive }) =>
    `flex items-center gap-4 p-3 rounded-xl text-sm font-medium 
     transition-colors duration-150 group
     ${isActive
      ? 'bg-[#edecfa] text-(--color-primary) border-l-4 border-(--color-secondary)'
      : 'hover:bg-[#edecfa] hover:text-(--color-primary)'
    }`;

  return (
    <aside className="flex flex-col h-full w-64 shrink-0 border-r-2 border-(--color-border)  py-8 px-4 gap-4 overflow-y-auto">
      {/* PROJECT NavLinks */}
      <nav>
        <p className="text-xs font-semibold uppercase text-(--text-foreground) mb-2.5">
          My Projects
        </p>
        {MyProjectNavLinks.map((item) => (
          <NavLink
            key={item.href}
            to={item.href}
            className={linkClass}
            onClick={onNavClick}
          >
            <item.icon
              size={18}
              className="shrink-0 transition-colors duration-150"
            />
            <p>{item.label}</p>
          </NavLink>
        ))}
      </nav>

      {/* ORCHESTRATOR NavLinks */}
      <nav>
        <p className="text-xs font-semibold uppercase text-(--text-foreground) mb-2.5">
          Orchestrator
        </p>
        {OrchestratorNavLinks.map((item) => (
          <NavLink
            key={item.href}
            to={item.href}
            className={linkClass}
            onClick={onNavClick}
          >
            <item.icon
              size={18}
              className="shrink-0 transition-colors duration-150"
            />
            <p>{item.label}</p>
          </NavLink>
        ))}
      </nav>

      {/* ADMIN NavLinks */}
      <nav>
        <p className="text-xs font-semibold uppercase text-(--text-foreground) mb-2.5">
          Admin
        </p>
        {AdminNavLinks.map((item) => (
          <NavLink
            key={item.href}
            to={item.href}
            className={linkClass}
            onClick={onNavClick}
          >
            <item.icon
              size={18}
              className="shrink-0 transition-colors duration-150"
            />
            <p>{item.label}</p>
          </NavLink>
        ))}
      </nav>

    </aside>
  )
}

export default Sidebar
