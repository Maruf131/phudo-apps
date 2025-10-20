import React from 'react';
import { Link } from 'react-router';

const Doctor = ({ doctor }) => {
    const { id, image, name, education, registrationNumber } = doctor;

    return (
        <div>
            <div className="card bg-base-100 shadow-sm">
                <figure className="py-5">
                    <img
                        src={image}
                        className="rounded-xl h-[300px] w-[300px]" />
                </figure>
                <div className="card-body">
                    <h2 className="card-title">{name}</h2>
                    <p className='border-b-1 border-dotted'>{education}</p>
                    <p>{registrationNumber}</p>
                    <div>
                        <Link to={`/doctorDetails/${id}`}>
                            <button className="btn btn-outline btn-primary w-full">View Details</button>
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Doctor;