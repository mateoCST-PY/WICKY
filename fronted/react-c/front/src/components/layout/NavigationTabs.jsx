import { NavLink } from "react-router-dom";

//here we are creating a navigation bar with three tabs: "Mesas", "Domicilios", and "Venta rápida". Each tab is a link that navigates to a different route in the application. The NavLink component from react-router-dom is used to create the links, which allows for styling the active link.
function NavigationTabs() {
    return (
        <nav className="navigation-tabs">
            <NavLink to="/">Mesas</NavLink>

            <NavLink to="/domicilios">Domicilios</NavLink>

            <NavLink to="/venta-rapida">Venta rápida</NavLink>
        </nav>
    );
}

export default NavigationTabs;
