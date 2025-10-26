import React from 'react'
import { assets } from '../assets/assets'

const Header = () => {
    return (
        <div className='flex flex-col md:flex-row flex-wrap bg-black rounded-lg px-4 md:px-8 lg:px-16'>

            {/* --------- Header Left --------- */}
            <div className='md:w-1/2 flex flex-col items-start justify-center gap-3 py-8 m-auto md:py-[8vw] md:mb-[-20px]'>
                <p className='text-2xl md:text-3xl lg:text-4xl text-white font-semibold leading-snug md:leading-snug lg:leading-snug'>
                    Get it Fixed <br /> at your Door Step
                </p>
                <div className='flex flex-col md:flex-row items-center gap-2 text-white text-xs font-light'>
                    <img className='w-24' src={assets.group_profiles} alt="" />
                    <p>Browse our extensive list of Services, <br className='hidden sm:block' /> schedule your Work Now.</p>
                </div>
                <a href='#speciality' className='flex items-center gap-2 bg-white px-6 py-2 rounded-full text-gray-600 text-xs m-auto md:m-0 hover:scale-105 transition-all duration-300'>
                    Book Services <img className='w-3' src={assets.arrow_icon} alt="" />
                </a>
            </div>

            {/* --------- Header Right --------- */}
            <div className='md:w-1/2 relative flex items-center justify-center'>
                <img className='w-3/4 md:w-2/3 h-auto rounded-lg' src={assets.header_img} alt="" />
            </div>
        </div>
    )
}

export default Header