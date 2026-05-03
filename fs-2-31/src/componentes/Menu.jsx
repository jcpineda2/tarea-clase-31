import { NavLink } from "react-router-dom"

export const Menu = () => {
    return <nav>
        <NavLink to="/">Inicio</NavLink>
        <NavLink to="/interna/5">Anime</NavLink>
    </nav>
}