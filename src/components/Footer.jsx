import React from "react";

const Footer = () => {
  return (
    <>
      <main className="flex h-[55vh] gap-44 ml-44 mt-16 ">
        <div className=" text-black flex-col">
          <h1 className="my-2 text-xl cursor-pointer hover:text-black">Resources</h1>
          <div className="flex-col my-8 text-slate-500">
            <span className="text-[2vh] cursor-pointer hover:text-black font-bold ">Find A Store</span>
            <br />
            <br />
            <span className="text-[2vh] cursor-pointer hover:text-black font-bold ">Become A Member</span>
            <br />
            <br />
            <span className="text-[2vh] cursor-pointer hover:text-black font-bold ">Running Shoe Finder</span>
            <br />
            <br />
            <span className="text-[2vh] cursor-pointer hover:text-black font-bold ">Product Advice</span>
            <br />
            <br />
            <span className="text-[2vh] cursor-pointer hover:text-black font-bold ">Send Us Feedback</span>
          </div>
        </div>

        <div className=" text-black flex-col">
          <h1 className="my-2 text-xl cursor-pointer hover:text-black">Help</h1>
          <div className="flex-col my-8 text-slate-500">
            <span className="text-[2vh] cursor-pointer hover:text-black font-bold ">Get Help</span>
            <br />
            <br />
            <span className="text-[2vh] cursor-pointer hover:text-black font-bold ">Order Status</span>
            <br />
            <br />
            <span className="text-[2vh] cursor-pointer hover:text-black font-bold ">Delivery</span>
            <br />
            <br />
            <span className="text-[2vh] cursor-pointer hover:text-black font-bold ">Returns</span>
            <br />
            <br />
            <span className="text-[2vh] cursor-pointer hover:text-black font-bold">Payment Options</span>
            <br />
            <br />
            <span className="text-[2vh] cursor-pointer hover:text-black font-bold">
              Contact Us On Nike.com Inquiries
            </span>
            <br />
            <br />
            <span className="text-[2vh] cursor-pointer hover:text-black font-bold">
              Contact Us On All Other Inquiries
            </span>
          </div>
        </div>

        <div className=" text-black flex-col">
          <h1 className="my-2 text-xl cursor-pointer hover:text-black">Company</h1>
          <div className="flex-col my-8 text-slate-500">
            <span className="text-[2vh] cursor-pointer hover:text-black font-bold ">About Nike</span>
            <br />
            <br />
            <span className="text-[2vh] cursor-pointer hover:text-black font-bold ">News</span>
            <br />
            <br />
            <span className="text-[2vh] cursor-pointer hover:text-black font-bold ">Careers</span>
            <br />
            <br />
            <span className="text-[2vh] cursor-pointer hover:text-black font-bold ">Investors</span>
            <br />
            <br />
            <span className="text-[2vh] cursor-pointer hover:text-black font-bold">Sustainability</span>
            <br />
            <br />
            <span className="text-[2vh] cursor-pointer hover:text-black font-bold">Impact</span>
            <br />
            <br />
            <span className="text-[2vh] cursor-pointer hover:text-black font-bold">Report a Concern</span>
          </div>
        </div>

        <button className="h-8 px-6 text-[2vh] cursor-pointer hover:text-black ">
          @ INDIA
        </button>
      </main>

      <div className="flex gap-8 text-xl text-black py-10 h-40 mx-40">
        <span className="cursor-pointer hover:text-black">© 2025 Nike, Inc. All rights reserved</span>
        <span className="cursor-pointer hover:text-black">Guides</span>
        <span className="cursor-pointer hover:text-black">Terms of Sale</span>
        <span className="cursor-pointer hover:text-black">Terms of Use</span>
        <span className="cursor-pointer hover:text-black">Nike Privacy Policy</span>
        <span className="cursor-pointer hover:text-black">Privacy Settings</span>
      </div>
    </>
  );
};

export default Footer;
