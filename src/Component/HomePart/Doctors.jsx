import React, { useEffect, useState } from 'react';
import Doctor from './Doctor';

const Doctors = () => {
    const [doctors, setDoctors] = useState([]);
    useEffect(() => {
        fetch('public/doctors.json')
            .then(res => res.json())
            .then(data => setDoctors(data))
    }, []);


    return (
        <div className='md:max-w-5/6 mx-auto grid md:grid-cols-3 gap-5'>
            {
                doctors.map(doctor => <Doctor key={doctor.id} doctor ={doctor}></Doctor>)
            }
        </div>
    );
};

export default Doctors;