import React, { useContext } from 'react';
import { Menu, Bell } from 'lucide-react';
import { AuthContext } from '../context/AuthContext';

const Navbar = ({ toggleSidebar }) => {
  const { user } = useContext(AuthContext);

  return (
    <header className="h-16 bg-white border-b border-slate-200 flex items-center justify-between px-4 sm:px-6 lg:px-8 shrink-0">
      <div className="flex items-center">
        <button
          onClick={toggleSidebar}
          className="md:hidden text-slate-500 hover:text-slate-700 focus:outline-none focus:ring-2 focus:ring-primary rounded-md p-1"
        >
          <Menu size={24} />
        </button>
        <h1 className="ml-4 md:ml-0 text-xl font-semibold text-slate-800 md:hidden">TeamTask</h1>
      </div>

      <div className="flex items-center space-x-4">
        <button className="text-slate-400 hover:text-slate-600 relative p-2 rounded-full hover:bg-slate-100 transition-colors">
          <Bell size={20} />
          <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full border-2 border-white"></span>
        </button>
        
        <div className="md:hidden flex items-center">
           <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-primary to-purple-500 flex items-center justify-center text-white font-bold text-sm">
            {user?.name?.charAt(0).toUpperCase()}
          </div>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
