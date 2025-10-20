
import { useLoaderData } from 'react-router';
import Banner from './Banner';
import Doctors from './Doctors';

const HomePage = () => {
    const doctorsData = useLoaderData();

    return (
        <div>
            <Banner></Banner>
            <Doctors doctorsData={doctorsData}></Doctors>
        </div>
    );
};

export default HomePage;