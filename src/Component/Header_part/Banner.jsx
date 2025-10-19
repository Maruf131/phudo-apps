
import banner from '../../assets/banner-img-1.png'

const Banner = () => {
    return (
        <div className='bg-base-200 md:border-2 md:border-indigo-300 rounded-2xl p-5 md:my-10 md:mx-10'>
            <div className='text-center md:w-4/6 mx-auto mt-5'>
                <h1 className='text-4xl font-bold'>Dependable Care, Backed by Trusted <br />
                    Professionals.</h1>
                <p className='mt-5 text-gray-600'><span>Our platform connects you with verified, experienced doctors across various specialties — all at your convenience. Whether it's a routine checkup or urgent consultation, book appointments in minutes and receive quality care you can trust.</span></p>
                <div className='flex gap-5 justify-center md:w-3/6 mx-auto mt-5'>
                    <input className='border-1 rounded-4xl px-3 w-full' type="text" placeholder='Search any doctor...' />
                    <button className='btn btn-primary rounded-4xl px-10'>Search Now</button>
                </div>
                <div>
                    <div className='md:flex space-x-5 space-y-5 md:space-y-0 justify-center mt-5'>
                        <img src={banner} alt="" />
                        <img src={banner} alt="" />
                    </div>
                </div>
            </div>
        </div>
    ); 
};

export default Banner;