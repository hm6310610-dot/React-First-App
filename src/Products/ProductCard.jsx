import React from 'react'
import Button from '../Shared/Button'


const ProductCard = ({ data }) => {
    return (
        <div className='mb-10'>
            <div className='grid  grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-5 place-items-center'>
                {/* Card section  */}
                {
                    data.map((data) => (
                        <div data-aos="fade-up" data-aos-delay={data.aosDelay} className='group' key={data.id}>
                            <div className='relatives'>
                                <img src={data.img} alt="" className='h-[200px] w-[300px] object-cover rounded-md' />
                                {/* hover button  */}
                                <div className='absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 group-hover:backdrop-blur-sm transition-all duration-200'>
                                    <Button text={"Add to Cart"} bgColor={'bg-primary'} textColor={"text-white"} />
                                </div>
                            </div>
                            <div className='leading-7'>
                                <h2 className='font-semibold'>{data.title}</h2>
                                <h2 className='font-bold'>${data.price}</h2>
                            </div>
                        </div>
                    ))
                }
            </div>
        </div>
    )
}

export default ProductCard
