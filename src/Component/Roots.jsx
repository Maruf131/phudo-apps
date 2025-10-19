
import Footer from './Footer/Footer';
import Header from './Header_part/Header';
import { Outlet } from 'react-router';

const Roots = () => {
    return (
        <div>
            <Header></Header>
            <Outlet></Outlet>
            <Footer></Footer>
        </div>
    );
};

export default Roots;