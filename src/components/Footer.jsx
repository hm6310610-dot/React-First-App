import React from 'react'
import { FaMobileAlt } from 'react-icons/fa';
import { FaFacebook, FaInstagram, FaLinkedin, FaLocationArrow } from 'react-icons/fa6';
import { Link, NavLink } from "react-router"

const FooterLinks = [
    {
        id: 1,
        name: "Home",
        link: "/",
    },
    {
        id: 2,
        name: "About",
        link: "/about",
    },
    {
        id: 3,
        name: "Contact",
        link: "/contact",
    },
    {
        id: 4,
        name: "Blog",
        link: "/blog",
    },
];
const Footer = () => {
    return (
        <div className='dark:bg-gray-950'>
            <div className="container">
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 pb-20 pt-5">                    {/* company details  */}
                    <div className='py-8 px-4'>
                        <Link onClick={() => window.scrollTo({
                            top: 0,
                            behavior: "smooth"
                        })}
                            to="/"
                            className='text-primary font-semibold tracking-widest text-2xl uppercase sm:text-3xl'
                        >
                            Eshop
                        </Link>
                        <p className='text-gray-600 lg:pr-24 pt-3'>
                            Lorem ipsum dolor sit amet consectetur adipisicing elit. Animi amet fugit nobis eligendi id?
                        </p>
                        <p className='text-gray-500 font-semibold text-[16px]  mt-14 items-end'>Made with ❤️ by Hasan Mahmud</p>
                    </div>
                    {/* footer links  */}
                    <div className='py-8 px-4 '>
                        <h2 className='text-xl font-bold sm:text-left  mb-4'>Important Links</h2>

                        <ul className='flex flex-col gap-3 space-y-1/2'>
                            {
                                FooterLinks.map((data) => (
                                    <li key={data.id}>
                                        <NavLink
                                            to={data.link}
                                            className=" text-gray-600 hover:text-black duration-300 dark:hover:text-gray-200"
                                        >
                                            {data.name}
                                        </NavLink>
                                    </li>
                                ))
                            }
                        </ul>
                    </div>
                    {/* secend col links  */}
                    <div className='py-8 px-4 '>
                        <h2 className='text-xl font-bold sm:text-left  mb-4'>Quick Links</h2>

                        <ul className='flex flex-col gap-3 space-y-1/2'>
                            {
                                FooterLinks.map((data) => (
                                    <li key={data.id}>
                                        <NavLink
                                            to={data.link}
                                            className=" text-gray-600 hover:text-black duration-300 dark:hover:text-gray-200"
                                        >
                                            {data.name}
                                        </NavLink>
                                    </li>
                                ))
                            }
                        </ul>
                    </div>

                    {/* Company address  */}
                    <div className='px-4 py-8 whitespace-nowrap '>
                        <h2 className='text-xl font-bold sm:text-left  mb-4'>Address</h2>
                        <div>
                            <div className="flex items-center gap-3">
                                <FaLocationArrow className="shrink-0" />
                                <p>Dhaka, Bonsree, Bangladesh</p>
                            </div>
                            <div className="flex items-center gap-3 mt-4 ">
                                <FaMobileAlt />
                                <p>+88 0123456789</p>
                            </div>
                            {/* social links  */}
                            <div className='flex items-center justify-start gap-4 mt-6'>
                                <Link><FaInstagram className='text-3xl hover:text-primary duration-300 ' /></Link>
                                <Link><FaFacebook className='text-3xl hover:text-primary duration-300' /></Link>
                                <Link><FaLinkedin className='text-3xl hover:text-primary duration-300' /></Link>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Footer
