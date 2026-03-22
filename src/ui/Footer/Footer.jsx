import { Link, NavLink } from "react-router-dom";
import cl from "./Footer.module.css";

const Footer = () => {

    const footerLinks = [
        {
            path: "/",
            icon: "/MainIcon.svg",
            label: "Главная",
        },
        {
            path: "/market",
            icon: "/MarketIcon.svg",
            label: "Маркет",
        },
        {
            path: "/request",
            icon: "/Request.svg",
            label: "Заявки",
        },
        {
            path: "/balance",
            icon: "/Balance.svg",
            label: "Баланс",
        },
    ];
    return (
        <div className={cl.Footer}>
            <div className={cl.Footer_container}>
                {footerLinks.map((link) => (
                    <NavLink
                        key={link.path}
                        to={link.path}
                        className={({ isActive }) =>
                            `${cl.Footer_el} ${isActive ? cl.Footer_el_active : ""}`
                        }
                    >
                        <img className={cl.Footer_icon} src={link.icon} alt={link.label} />
                        <p className={cl.Footer_text}>{link.label}</p>
                    </NavLink>
                ))}
            </div>
        </div>
    )
}

export default Footer