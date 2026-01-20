import React from 'react'
import Image from 'next/image';
import Faq from '../FAQ/FAQ';

const Card = () => {
    return (
        <div className='relative w-230 max-w-[90%] h-127.25 lg:max-h-[90%] bg-[rgba(255,255,255,1)] shadow-[0px_50px_50px_-20px_rgba(53,18,122,0.4972)] flex rounded-[23px] max-lg:w-81.75 max-lg:flex-col max-lg:my-30'>
            <div className='hidden lg:block'>
                <div className='relative h-full overflow-hidden'>
                    <img src={'/image.svg'} className='relative z-20 top-[50%] left-0 -translate-y-[50%]' />
                    <img src={'/shadow.svg'} className='absolute top-0 bottom-0 z-10' />
                </div>
                <img src={'/box.svg'} className='absolute z-30 top-[40%] left-0 -translate-x-[48.4%]' />
            </div>

            <div className='lg:hidden w-full flex justify-center relative'>
                <img src="/mobile-image.svg" alt="" className='absolute max-w-full top-0 -translate-y-[60%] object-cover'/>
                <img src={'/box.svg'} className='absolute z-30 w-24 h-24 left-[13%] -top-10 ' />
            </div>

            <div className='flex-1 flex items-center lg:justify-center max-lg:p-6'>
                <Faq />
            </div>
        </div>
    )
}

export default Card