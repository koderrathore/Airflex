import React from "react";
import Navbar from "./Navbar";
import { Link } from "react-router-dom";
import Footer from "./Footer";
import Shoe1 from "./Shoe1";
import Shoe2 from "./Shoe2";
import Shoe3 from "./Shoe3";
import Shoe4 from "./Shoe4";
import Shoe5 from "./Shoe5";
import Shoe6 from "./Shoe6";
import Shoe7 from "./Shoe7";
import shoe8 from "./Shoe8";
import shoe9 from "./Shoe9";
import shoe10 from "./Shoe10";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import Slider from "react-slick";

const Home = () => {
  const settings = {
    dots: true,
    arrows: true,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
  };

  {
    const settings = {
      dots: true,
      infinite: true,
      speed: 500,
      slidesToShow: 5,
      slidesToScroll: 1,
      autoplay: true,
      autoplaySpeed: 2000,
    };

    const settings2 = {
      dots: true,
      infinite: true,
      speed: 500,
      slidesToShow: 2,
      slidesToScroll: 1,
      swipe: true,
      draggable: true,
      autoplay: true,
      autoplaySpeed: 2000,
      arrows:false,
        accessibility:true// This enables keyboard arrow support

    };

    const items = [
      {
        img: (
          <Link to="/shoe1">
            <img src="src/assets/shoe1/shoe1.avif" alt="" />
          </Link>
        ),
      },
      { img: "src/assets/shoe2/shoe2.avif" },
      { img: "src/assets/shoe3/shoe3.avif" },
      { img: "src/assets/shoe4/shoe4.avif" },
      { img: "src/assets/shoe5/shoe5.avif" },
      { img: "src/assets/shoe6/shoe6.avif" },
      { img: "src/assets/shoe7/shoe7.avif" },
      { img: "src/assets/shoe8/shoe8.avif" },
      { img: "src/assets/shoe9/shoe9.avif" },
      { img: "src/assets/shoe10/shoe10.avif" },
    ];

    return (
      <>
        <main>
          <Navbar />
<section className="my-16 flex flex-col px-4 sm:px-8 md:px-16">
  <div className="my-10">
    <h2 className="text-purple-500 text-3xl sm:text-4xl md:text-5xl">
      Our Summer Collections
    </h2>
  </div>

  <div className="flex flex-col lg:flex-row items-center justify-between gap-10">
    {/* Left Content */}
    <div className="flex flex-col items-start justify-center font-sans text-center lg:text-left">
      <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-bold leading-tight">
        The New Arrival <br />
        <span className="text-purple-400">NIKE</span> Shoes
      </h1>

      <p className="my-6 text-base sm:text-lg md:text-xl">
        Discover stylish <span className="text-purple-500">NIKE</span> arrivals,
        quality comfort, and innovation for your active life.
      </p>

      <button className="py-2 px-6 rounded-3xl hover:bg-orange-700 text-white font-bold bg-orange-500 my-4 w-fit">
        Shop Now
      </button>

      <div className="flex flex-wrap gap-8 my-8 font-bold justify-center lg:justify-start">
        <div className="text-black text-2xl sm:text-3xl hover:bg-slate-300 p-2 rounded-xl">
          1k+ <br />
          <span className="text-base font-light">Brands</span>
        </div>
        <div className="text-black text-2xl sm:text-3xl hover:bg-slate-300 p-2 rounded-xl">
          500+ <br />
          <span className="text-base font-light">Shops</span>
        </div>
        <div className="text-black text-2xl sm:text-3xl hover:bg-slate-300 p-2 rounded-xl">
          250k+ <br />
          <span className="text-base font-light">Customers</span>
        </div>
      </div>
    </div>

    {/* Right Image */}
    <div className="w-full max-w-[500px]">
      <img
        src="src/assets/shoes.webp"
        className="w-full h-auto object-contain"
        alt="Nike Shoes"
      />
    </div>
  </div>
</section>


          <h1 className=" text-6xl my-12 flex justify-center"> Top Picks</h1>
          <div className="flex flex-wrap gap-1 ml-1">
            <Link to="/shoe6">
              <img
                className="rounded-[8vh] hover:w-[40vh] "
                src="src/assets/shoe6/shoe6.avif"
                alt=""
                width={300}
              />
            </Link>
            <Link to="/shoe2">
              <img
                className="rounded-[8vh] hover:w-[40vh]"
                src="src/assets/shoe2/shoe2.avif"
                alt=""
                width={300}
              />
            </Link>
            <Link to="/shoe3">
              <img
                className="rounded-[8vh] hover:w-[40vh]"
                src="src/assets/shoe3/shoe3.avif"
                alt=""
                width={300}
              />
            </Link>
            <Link to="/shoe4">
              <img
                className="rounded-[8vh] hover:w-[40vh]"
                src="src/assets/shoe4/shoe4.avif"
                alt=""
                width={300}
              />
            </Link>
            <Link to="/shoe5">
              <img
                className="rounded-[8vh] hover:w-[40vh]"
                src="src/assets/shoe5/shoe5.avif"
                alt=""
                width={300}
              />
            </Link>
            <Link to="/shoe7">
              <img
                className="rounded-[8vh] hover:w-[40vh]"
                src="src/assets/shoe7/shoe7.avif"
                alt=""
                width={300}
              />
            </Link>
            <Link to="/shoe8">
              <img
                className="rounded-[8vh] hover:w-[40vh]"
                src="src/assets/shoe8/shoe8.avif"
                alt=""
                width={300}
              />
            </Link>
            <Link to="/shoe1">
              <img
                className="rounded-[8vh] hover:w-[40vh]"
                src="src/assets/shoe1/shoe1.avif"
                alt=""
                width={300}
              />
            </Link>
            <Link to="/shoe9">
              <img
                className="rounded-[8vh] hover:w-[40vh]"
                src="src/assets/shoe9/shoe9.avif"
                alt=""
                width={300}
              />
            </Link>
            <Link to="/shoe10">
              <img
                className="rounded-[8vh] hover:w-[40vh]"
                src="src/assets/shoe10/shoe10.avif"
                alt=""
                width={300}
              />
            </Link>
          </div>

          <div className="flex-wrap flex my-24">
            <div className="flex ">
              <img
                className="z-[-10]"
                src="src/assets/4d/1st.webp"
                width={760}
                alt=""
              />

              <div className="z-40 absolute flex-col items-center h-auto my-80 mx-8">
                <div className="flex text-white text-2xl font-bold">
                  Spikes off, Style on <br />
                  nike air superfly
                </div>
                <button className=" text-black font-bold bg-white rounded-3xl hover:bg-slate-300 px-6 py-2 my-4">
                  Get Notified
                </button>
              </div>
            </div>

            <div className="flex items-end">
              <img
                className="z-10"
                src="src/assets/4d/2nd.avif"
                width={760}
                alt=""
              />
              <div className="z-40 absolute flex-col items-center h-auto my-8 mx-8">
                <div className="flex text-white text-2xl font-bold">
                  Nike Football <br />
                  Introducing Scary Good Pack
                </div>
                <button className="  text-black font-bold bg-white rounded-3xl hover:bg-slate-300 px-6 py-2 my-4">
                  Shop
                </button>
              </div>
            </div>

            <div className="flex items-end">
              <img
                className="z-10"
                src="src/assets/4d/3rd.jpg"
                width={760}
                alt=""
              />
              <div className="z-40 absolute flex-col items-center h-auto my-12 mx-8">
                <div className="flex text-white text-2xl font-bold mx-2">
                  Tennis
                </div>
                <button className=" text-black font-bold bg-white rounded-3xl hover:bg-slate-300 px-6 py-2 my-4">
                  Shop
                </button>
              </div>
            </div>

            <div className="flex">
              <img
                className="z-10"
                src="src/assets/4d/4th.webp"
                width={760}
                alt=""
              />
              <div className="z-40 absolute flex-col items-center h-auto my-80 mx-8">
                <div className="flex text-white text-2xl font-bold">
                  Jordan Streetwear <br />
                  Real Ones Knows
                </div>
                <button className=" text-black font-bold bg-white rounded-3xl hover:bg-slate-300 px-6 py-2 my-4">
                  Shop Apparel
                </button>
              </div>
            </div>
          </div>

          <div className="flex-col justify-center items-center bg-black bg-opacity-30  mb-24">
            <div className="z-10 flex gap-4 my-8 ml-4 w-3/5">
              <div className="w-[200vh] mx-4  gap-3">
                <Slider {...settings}>
                  <div>
                    {" "}
                    <Link to="/shoe1">
                      <img
                        src="src/assets/shoe1/shoe1.avif"
                        className="w-[50vh] rounded-[10vh] gap-2 hover:border-purple-400 border-black border-2"
                        alt=""
                      />
                    </Link>
                  </div>

                  <div className="hover:gap-2">
                    {" "}
                    <Link to="/shoe2">
                      <img
                        src="src/assets/shoe2/shoe2.avif"
                        className="w-[50vh] rounded-[10vh] gap-2 hover:border-purple-400 border-black border-2"
                        alt=""
                      />
                    </Link>
                  </div>

                  <div className="hover:gap-2">
                    {" "}
                    <Link to="/shoe3">
                      <img
                        src="src/assets/shoe3/shoe3.avif"
                        className="w-[50vh] rounded-[10vh] gap-2 hover:border-purple-400 border-black border-2"
                        alt=""
                      />
                    </Link>
                  </div>

                  <div className="hover:gap-2">
                    {" "}
                    <Link to="/shoe4">
                      <img
                        src="src/assets/shoe4/shoe4.avif"
                        className="w-[50vh] rounded-[10vh] gap-2 hover:border-purple-400 border-black border-2"
                        alt=""
                      />
                    </Link>
                  </div>

                  <div className="hover:gap-2">
                    {" "}
                    <Link to="/shoe5">
                      <img
                        src="src/assets/shoe5/shoe5.avif"
                        className="w-[50vh] rounded-[10vh] gap-2 hover:border-purple-400 border-black border-2"
                        alt=""
                      />
                    </Link>
                  </div>

                  <div className="hover:gap-2">
                    {" "}
                    <Link to="/shoe6">
                      <img
                        src="src/assets/shoe6/shoe6.avif"
                        className="w-[50vh] rounded-[10vh] gap-2 hover:border-purple-400 border-black border-2"
                        alt=""
                      />
                    </Link>
                  </div>

                  <div className="hover:gap-2">
                    {" "}
                    <Link to="/shoe7">
                      <img
                        src="src/assets/shoe7/shoe7.avif"
                        className="w-[50vh] rounded-[10vh] gap-2 hover:border-purple-400 border-black border-2"
                        alt=""
                      />
                    </Link>
                  </div>
                  <div className="hover:gap-2">
                    <Link to="/shoe8">
                      <img
                        src="src/assets/shoe8/shoe8.avif"
                        className="w-[50vh] rounded-[10vh] gap-2 hover:border-purple-400 border-black border-2"
                        alt=""
                      />
                    </Link>
                  </div>

                  <div className="hover:gap-2">
                    <Link to="/shoe9">
                      <img
                        src="src/assets/shoe9/shoe9.avif"
                        className="w-[50vh] rounded-[10vh] gap-2 hover:border-purple-400 border-black border-2"
                        alt=""
                      />
                    </Link>
                  </div>

                  <div className="hover:gap-2">
                    <Link to="/shoe10">
                      <img
                        src="src/assets/shoe10/shoe10.avif"
                        className="w-[50vh] rounded-[10vh] gap-2 hover:border-purple-400 border-black border-2"
                        alt=""
                      />
                    </Link>
                  </div>
                </Slider>
              </div>
            </div>
          </div>

          <div className="flex-col justify-center items-center mx-4 mb-24 slick-slider focus:outline-none">
            <div className="z-10 flex gap-4 my-8 ml-8  w-3/5 pt-5 slick-slider focus:outline-none">
              <div className="w-[170vh] mx-28  gap-3 slick-slider focus:outline-none">
                <Slider {...settings2}>
                  <div className="w-[150vh] flex overflow-hidden">
                    {" "}
                      <button className="z-50 bg-white text-black mx-10 my-72 hover:filter-none hover:bg-slate-300 absolute px-6 py-1 rounded-3xl font-bold">
                        Running
                      </button>
                      <img
                        src="\src\assets\slider\slide1.jpg"
                        className="z-10 w-[80vh] rounded-xl gap-2 blur-[0px] grayscale hover:filter-none"
                        alt=""
                      />
                  </div>

                  <div className="hover:gap-2">
                    {" "}
                      <button className="z-50 bg-white text-black mx-10 my-72 hover:bg-slate-300 absolute px-6 py-1 rounded-3xl font-bold">
                        Football
                      </button>

                      <img
                        width={300}
                        src="/src/assets/slider/slide2.jpg"
                        className="w-[80vh] rounded-xl gap-2 blur-[0px] grayscale hover:filter-none"
                        alt=""
                      />
                  </div>

                  <div className="hover:gap-2">
                    {" "}
                      <button className="z-50 bg-white text-black mx-10 my-72 hover:bg-slate-300 absolute px-6 py-1 rounded-3xl font-bold">
                        Basketball
                      </button>

                      <img
                        src="/src/assets/slider/slide3.jpg"
                        className="w-[78vh] rounded-xl gap-2 blur-[0px] grayscale hover:filter-none"
                        alt=""
                      />
                  </div>

                  <div className="hover:gap-2 border border-transparent w-0">
                    {" "}
                      <button className="z-50 bg-white text-black mx-10 my-72 hover:bg-slate-300 absolute px-6 py-1 rounded-3xl font-bold">
                        Training & Gym
                      </button>

                      <img
                        src="/src/assets/slider/slide4.jpg"
                        className="w-[75vh] rounded-xl gap-2 blur-[0px] grayscale hover:filter-none"
                        alt=""
                      />
                  </div>

                  <div className="hover:gap-2">
                    {" "}
                      <button className="z-50 bg-white text-black mx-10 my-72 hover:bg-slate-300 absolute px-6 py-1 rounded-3xl font-bold">
                        Tennis
                      </button>

                      <img
                        src="/src/assets/slider/slide5.jpg"
                        className="w-[80vh] rounded-xl gap-2 blur-[0px] grayscale hover:filter-none"
                        alt=""
                      />
                  </div>

                  <div className="hover:gap-2">
                    {" "}
                      <button className="z-50 bg-white text-black mx-10 my-72 hover:bg-slate-300 absolute px-6 py-1 rounded-3xl font-bold">
                        Yoga
                      </button>

                      <img
                        src="/src/assets/slider/slide6.avif"
                        className="w-[75vh] rounded-xl gap-2 blur-[0px] grayscale hover:filter-none"
                        alt=""
                      />
                  </div>

                  <div className="hover:gap-2">
                    {" "}
                      <button className="z-50 bg-white text-black mx-10 my-72 hover:bg-slate-300 absolute px-6 py-1 rounded-3xl font-bold">
                        Skateboarding
                      </button>

                      <img
                        src="/src/assets/slider/slide7.webp"
                        className="w-[75vh] rounded-xl gap-2 blur-[0px] grayscale hover:filter-none"
                        alt=""
                      />
                  </div>

                  <div className="hover:gap-2">
                      <button className="z-50 bg-white text-black mx-10 my-72 hover:bg-slate-300 absolute px-6 py-1 rounded-3xl font-bold">
                        Dance
                      </button>

                      <img
                        src="/src/assets/slider/slide11.jpg"
                        className="w-[75vh] rounded-xl gap-2 blur-[0px] grayscale hover:filter-none"
                        alt=""
                      />
                  </div>
                </Slider>
              </div>
            </div>
          </div>
          <Footer />
        </main>
      </>
    );
  }
};

export default Home;
