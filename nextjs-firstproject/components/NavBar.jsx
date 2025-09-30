import Link from "next/link";
function NavBar(){
return (
    <nav className="bg-slate-300 mb-4 flex justify-between items-center px20 p-3 font-bold text-black">
    <Link href="/">
    HOME
    </Link>
    <ul>
        <li>
            <Link href="/about">
            About
            </Link>
        </li>
    </ul>
</nav>);
}
export default NavBar;