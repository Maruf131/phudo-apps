import React from 'react';
import { useLoaderData, useNavigate, useParams } from 'react-router';
import { FaBackward } from "react-icons/fa";

const DoctorDetails = () => {
    const navigate = useNavigate();
    const { id } = useParams();
    const doctorsId = parseInt(id);

    const Doctors = useLoaderData();

    const doctorInformation = Doctors.find(doctor => doctor.id === doctorsId);
    const { image, name, education, registrationNumber } = doctorInformation;

    return (
        <div className='md:w-5/6 mx-auto'>
            <div className='text-center mt-5 bg-base-200 p-10'>
                <h1 className='text-3xl font-bold'>Doctor’s Profile Details</h1>
                <p className='text-gray-600 mt-2 '><span>Lorem ipsum dolor sit amet consectetur. Sit enim blandit orci tortor amet ut. Suscipit sed est fermentum magna. Quis vitae tempus facilisis turpis imperdiet mattis donec dignissim volutpat.</span></p>
            </div>
            <div className='md:flex items-center gap-5 bg-base-200 p-10 mt-5'>
                <div>
                    <img className='w-full' src={image} alt="" />
                </div>
                <div>
                    <h1 className="text-2xl font-bold">{name}</h1>
                    <p className='mt-3'>{education}</p>
                    <p className='font-bold mt-2'>Working at: <br />
                        <span className='text-gray-700 font-light'>AMZ Hospital, Hossain market, badda, dhaka-1212</span>
                    </p>
                    <p className='border-y-1 border-dashed p-2 mt-2'>@ Reg No.{registrationNumber}</p>
                    <p className='mt-2'>Availability :
                        <span><button className='bg-amber-300 px-2 rounded-2xl ml-2'>Saturday</button></span>
                        <span><button className='bg-amber-300 px-2 rounded-2xl ml-2'>Monday</button></span>
                        <span><button className='bg-amber-300 px-2 rounded-2xl ml-2'>Wednesday</button></span>
                        <span><button className='bg-amber-300 px-2 rounded-2xl ml-2'>Friday</button></span>
                    </p>
                    <p className='mt-2 font-bold'>Consultation Fee: <span className='text-blue-700'> 500 Tk</span> (including vat) <span className='text-blue-700'>Per consultation</span></p>
                    <div className='mt-10'>
                        <button onClick={()=>(navigate(-1))} className='btn btn-wide btn-primary'><FaBackward />Go back</button> 
                    </div>
                </div>
            </div>
        </div>
    );
};
export default DoctorDetails;