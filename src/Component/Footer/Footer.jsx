
import { NavLink } from "react-router";
import logo from "../../assets/logo.png"
import { FaFacebook, FaInstagram, FaGithub, FaTwitter} from "react-icons/fa";
const Footer = () => {
    return (
        <div className="bg-base-200 py-10 mt-5">
            <div className='flex items-center justify-center'>
                <img className='size-10' src={logo} alt="" />
                <a className="btn btn-ghost text-xl">Phudo </a>
            </div>
            <div className="mt-5">
                <ul className="flex gap-4 font-bold justify-center">
                    <li><NavLink>Home</NavLink></li>
                    <li><NavLink>My-Bookings</NavLink></li>
                    <li><NavLink>Blogs</NavLink></li>
                    <li><NavLink>Contact-Us</NavLink></li>
                </ul>
            </div>
            <div className="flex justify-center gap-5 text-3xl mt-5">
                <a href=""><FaFacebook /></a>
                <a href=""><FaInstagram /></a>
                <a href=""><FaGithub /></a>
                <a href=""><FaTwitter /></a>
            </div>
        </div>
    );
};

export default Footer;