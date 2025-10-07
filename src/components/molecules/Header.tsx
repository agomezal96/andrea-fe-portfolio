import Logo from "../atoms/Logo";
import Menu from "./Menu";

export default function Header() {
    return (
    <header className="py-4 flex justify-between items-center">
        <Logo/>
        <Menu className="hidden md:block" />
    </header>
    )
}