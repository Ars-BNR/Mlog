import cl from "./Header.module.css";

const Header = () => {
    return (
        <div className={cl.Header}>
            <div className={cl.Header__container}>
                <div className={cl.Header__Logo}>
                    <img src="/LogoIcon.svg" alt="" />
                </div>
                <div className={cl.Header__profileIMG}>
                    <img src="/ProfileIcon.svg" alt="SQ" />
                </div>
            </div>
        </div>
    )
}

export default Header