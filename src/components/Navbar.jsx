import React from "react";

const Navbar = () => {
  return (
    <nav className="bg-blue-500 bg-transparent flex justify-between mx-24 items-center py-2 ">

    <div className="w-40 flex">
      <span className="py-2"> <img src="\src\assets\logo.png" width={50} height={50} alt="" /></span>
      <h3 className="text-purple-400 text-xl font-bold mx-2">AIRFLEX</h3>
    </div>

    <div>
      <span> <img src="src\assets\OIP.jpg" width={30} height={10} alt="" /></span>

    </div>
    </nav>
  );
};

export default Navbar;
