import React from 'react'
import logo from "../assets/logo2.png"

const Navbar = () => {
    return (
        <div className="flex bg-[#F9A825] h-20 justify-between p-8 items-center ">
            <img
                src={logo}
                alt="TripIn Logo"
                className="h-50"
            />
        </div>
    )
}

export default Navbar