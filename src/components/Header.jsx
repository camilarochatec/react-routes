import { NavLink } from "react-router";

const Header = () => {
    const navLinkClasses = ({ isActive }) => {
        return (
            "px-3 py-2 rounded-md text-base font-medium transition-colors " +
            (isActive
                ? "text-gray-900 bg-gray-100" 
                : "text-gray-600 hover:bg-gray-100 hover:text-gray-900" 
            )
        );
    };
    return (
        <header className="bg-white shadow-sm border-b border-gray-200 w-full">
            <nav className="container mx-auto flex justify-between items-center p-4">

                <div className="flex items-center space-x-6">
                    <NavLink to={"/"} className={navLinkClasses}>Inicio</NavLink>
                    <NavLink to={"/produtos"} className={navLinkClasses}>Produtos</NavLink>
                    <NavLink to={"/saibaMais"} className={navLinkClasses}>Saiba Mais</NavLink>
                </div>
            </nav>
        </header>
    );
}

export default Header;