import React from 'react'
import Image1 from "../assets/category/gaming.png";
import Image2 from "../assets/category/vr.png";
import Image3 from "../assets/category/speaker.png";
import Button from '../Shared/Button';


const Category2 = () => {
    return (
        <div className='py-8'>
            <div className='container'>
                <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8'>
                    {/* 1st col  */}
                    <div className='sm:col-span-2 py-10 pl-8 bg-gradient-to-br from-gray-400/90 to-gray-100 text-white rounded-3xl relative h-[320px] flex items-center'>
                        <div>
                            <div className='mb-4'>
                                <p className='mb-[2px] text-white'>Enjoy</p>
                                <p className='text-2xl font-semibold mb-[2px]'>With</p>
                                <p className='text-4xl xl:text-5xl font-bold opacity-40 mb-3'>Laptop</p>
                                <Button text="Browser" bgColor={"bg-primary"} textColor="text-white" />
                            </div>
                        </div>
                        <img src={Image1} alt="" className='w-[250px] absolute top-1/2 -translate-y-1/2 right-8' />
                    </div>
                    {/* 2nd col  */}
                    <div className='overflow-hidden py-10 pl-5 bg-gradient-to-br from-brand-green to-brand-green/70 text-white rounded-3xl relative h-[320px] flex items-start '>
                        <div>
                            <div className='mb-4'>
                                <p className='mb-[2px] text-white'>Enjoy</p>
                                <p className='text-2xl font-semibold mb-[2px]'>With</p>
                                <p className='text-4xl xl:text-5xl font-bold opacity-40 mb-3'>Gadget</p>
                                <Button text="Browser" bgColor={"bg-white"} textColor="text-brand-green" />

                            </div>
                        </div>
                        <img src={Image2} alt="" className=' w-[200px] absolute right-0 bottom-0 overflow-hidden right-3' />
                    </div>
                    {/* 3rd col  */}
                    <div className='py-10 pl-5 bg-gradient-to-br from-brand-blue to-brand-blue/70 text-white rounded-3xl relative h-[320px] flex items-start '>
                        <div>
                            <div className='mb-4'>
                                <p className='mb-[2px] text-gray-400'>Enjoy</p>
                                <p className='text-2xl font-semibold mb-[2px]'>With</p>
                                <p className='text-4xl xl:text-5xl font-bold opacity-20 mb-3'>Earphon</p>
                                <Button text="Browser" bgColor={"bg-white"} textColor="text-brand-blue" />
                            </div>
                        </div>
                        <img src={Image3} alt="" className=' w-[200px] absolute bottom-0 overflow-hidden right-4' />
                    </div>

                </div>
            </div>
        </div>
    )
}

export default Category2
