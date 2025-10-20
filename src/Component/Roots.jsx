
import Footer from './Footer/Footer';
import { Outlet } from 'react-router';
import Navbar from './Header_part/Navbar';

const Roots = () => {
    return (
        <div>
            <Navbar></Navbar>
            <Outlet></Outlet>
            <Footer></Footer>
        </div>
    );
};

export default Roots;