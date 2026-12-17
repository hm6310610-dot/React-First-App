
import React from 'react'
import {
    FaCarSide,
    FaHeadphones,
    FaWallet,
    FaCircleCheck
} from "react-icons/fa6";

const ServicesData = [
    {
        id: 1,
        icon: <FaCarSide className='text-4xl md:text-5xl text-primary' />,
        title: "Free Shipping",
        description: "Free Shipping On All Order"
    },
    {
        id: 2,
        icon: <FaCircleCheck className='text-4xl md:text-5xl text-primary' />,
        title: "Safe Money",
        description: "30 Days Money Back"
    },
    {
        id: 3,
        icon: <FaWallet className='text-4xl md:text-5xl text-primary' />,
        title: "Secure Payment",
        description: "All Payment Secure"
    },
    {
        id: 4,
        icon: <FaHeadphones className='text-4xl md:text-5xl text-primary' />,
        title: "Online Support 24/7",
        description: "Technical Support 24/7"
    },
];

const Services = () => {
    return (
        <div>
            <div className="container my-14 md:my-20">
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 gap-y-8">
                    {
                        ServicesData.map((Data) => (
                            <div key={Data.id} className="flex flex-col items-start sm:flex-row gap-4">
                                {Data.icon}
                                <div>
                                    <h1 className='lg:text-xl font-bold'>{Data.title}</h1>
                                    <h1 className='text-gray-400 text-sm'>{Data.description}</h1>
                                </div>
                            </div>
                        ))
                    }
                </div>
            </div>
        </div>
    )
}

export default Services
