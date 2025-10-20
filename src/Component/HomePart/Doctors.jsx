
import Doctor from './Doctor';

const Doctors = ({doctorsData}) => {
    
    return (
        <div className='md:max-w-5/6 mx-auto grid md:grid-cols-3 gap-5'>
            {
                doctorsData.map(doctor => <Doctor key={doctor.id} doctor ={doctor}></Doctor>)
            }
        </div>
    );
};

export default Doctors;