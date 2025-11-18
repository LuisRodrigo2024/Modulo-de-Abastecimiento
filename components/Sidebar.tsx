
import React from 'react';
import { UserIcon, ClientsIcon, TransportIcon, InventoryIcon, SupplyIcon, SalesIcon, LogoutIcon } from './icons/Icons';

interface NavItemProps {
  icon: React.ReactNode;
  label: string;
  active?: boolean;
}

const NavItem: React.FC<NavItemProps> = ({ icon, label, active = false }) => {
  const baseClasses = "flex items-center w-full p-3 my-1 rounded-lg text-white text-left text-sm";
  const activeClasses = "bg-green-600 font-bold";
  const hoverClasses = "hover:bg-green-700 transition-colors duration-200";
  
  return (
    <button className={`${baseClasses} ${active ? activeClasses : hoverClasses}`}>
      <div className="mr-3">{icon}</div>
      <span>{label}</span>
    </button>
  );
};


const Sidebar: React.FC = () => {
  return (
    <div className="w-64 bg-green-800 text-white flex flex-col p-4 shadow-lg">
      <div className="flex items-center mb-8">
        <div className="bg-green-600 rounded-full p-1 mr-3">
            <UserIcon className="h-10 w-10 text-green-300" />
        </div>
        <div>
          <p className="font-bold">Pablo,</p>
          <p>Torres</p>
        </div>
      </div>
      <nav className="flex-1">
        <NavItem icon={<ClientsIcon />} label="Clientes" />
        <NavItem icon={<TransportIcon />} label="Transporte" />
        <NavItem icon={<InventoryIcon />} label="Inventario" />
        <NavItem icon={<SupplyIcon />} label="Abastecimiento" active={true} />
        <NavItem icon={<SalesIcon />} label="Ventas" />
      </nav>
      <div className="mt-auto">
         <button className="flex items-center w-full p-3 rounded-lg text-white bg-red-600 hover:bg-red-700 transition-colors duration-200">
            <div className="mr-3"><LogoutIcon /></div>
            <span>Cerrar Sesion</span>
        </button>
      </div>
    </div>
  );
};

export default Sidebar;