import React from "react";
import Navbar from "./Navbar";
import Footer from "./Footer";

const shoe5 = () => {
  return (
    <>
      <Navbar />
      <div className="my-4 items-center flex justify-around">
        <div className="flex w-auto">
          <a href="src/assets/shoe5/shoe5.avif">
            {" "}
            <img
              className="ml-10 rounded-2xl hover:border-purple-400 border-black border-[3px]"
              src="src/assets/shoe5/shoe5.avif"
              alt=""
              width={700}
            />
          </a>
        </div>

        <div className="flex flex-wrap gap-24 items-center justify-center ml-36 py-4 w-auto">
          <span className="rounded-2xl bg-purple-200">
            <a href="src/assets/shoe5/shoe5back.avif">
              <img
                className="hover:border-purple-400 border-black border-[3px] rounded-3xl"
                src="src/assets/shoe5/shoe5back.avif"
                alt=""
                width={250}
                height={300}
              />
            </a>
          </span>
          <span className="rounded-2xl bg-purple-200">
            <a href="src/assets/shoe5/shoe5down.avif">
              <img
                className="hover:border-purple-400 border-black border-[3px] rounded-3xl"
                src="src/assets/shoe5/shoe5down.avif"
                alt=""
                width={250}
                height={300}
              />
            </a>
          </span>
          <span className="rounded-2xl bg-purple-200">
            <a href="src/assets/shoe5/shoe5left.avif">
              <img
                className="hover:border-purple-400 border-black border-[3px] rounded-3xl"
                src="src/assets/shoe5/shoe5left.avif"
                alt=""
                width={250}
                height={300}
              />
            </a>
          </span>
          <span className="rounded-2xl bg-purple-200">
            <a href="src/assets/shoe5/shoe5up.avif">
              <img
                className="hover:border-purple-400 border-black border-[3px] rounded-3xl"
                src="src/assets/shoe5/shoe5up.avif"
                alt=""
                width={250}
                height={300}
              />
            </a>
          </span>
          <span className="rounded-2xl bg-purple-200">
            <a href="src/assets/shoe5/shoe5pair.avif">
              <img
                className="hover:border-purple-400 border-black border-[3px] rounded-3xl"
                src="src/assets/shoe5/shoe5pair.avif"
                alt=""
                width={250}
                height={300}
              />
            </a>
          </span>
        </div>
      </div>

      <div className="flex h-auto w-full justify-center  pt-12">
        <div className="flex-col h-[180vh] px-16 py-4 ">
          <span className="text-4xl">
            <span className="text-2xl">Nike P-6000</span>
            <br />
            <span className="text-xl text-slate-500">Shoe </span>
            <br />
            <span className="text-2xl">MRP : ₹ 7 995.00</span>
            <br />

            <div className="flex-col justify-start w-[50vvh]">
              <div className="text-xl text-black flex-col mb-20 ">
                incl. of all taxes
                <br />
                (Also includes all applicable duties)
                <div className="my-6 text-2xl ">
                  Sizes are available from UK 2.5 - 9.5{" "}
                </div>
                <p>
                  Blending retro running aesthetics with everyday comfort,{" "}
                  <br />
                  the Nike P-6000 draws inspiration from early 2000s <br />
                  Pegasus models to deliver a bold streetwear staple.
                </p>
                <p className="my-12">
                  Its mesh and synthetic leather upper creates a layered, <br />
                  fast-paced look while offering breathability and structure.{" "}
                  <br />
                  The cushioned foam midsole and rubber outsole ensure <br />
                  support and durability throughout the day.
                </p>
                <p className="my-12">
                  Whether you’re running errands or styling a techwear fit,{" "}
                  <br />
                  the P-6000 combines athletic performance heritage with <br />
                  bold lines and nostalgic flair for a standout everyday option.
                </p>
                <p className="my-12">SKU: CD6404-102</p>
                <p className="my-12">Product Information: </p>
                <p className="my-12">Country of Origin: Vietnam</p>
                <p className="my-12">
                  Declaration of Importer: Direct import by the individual{" "}
                  <br />
                  customer
                </p>
                <p className="my-12">
                  Marketed by: <br />
                  Nike Global Trading B.V. Singapore Branch <br />
                  30 Pasir Panjang Road, #10-31/32, Mapletree Business City,{" "}
                  <br />
                  117440, Singapore
                </p>
                <p>Net Quantity: 1 Pair</p>
              </div>
            </div>
          </span>
        </div>

        <div className="flex-wrap w-2/4 ml-28 py-40 ">
          <h1 className="mt-20 flex justify-center text-3xl h-auto">
            Size Guide
          </h1>
          <div className="mt-24">
            <span className="px-20 text-slate-400 border-slate-300 border-2 text-6xl hover:bg-slate-400 hover:text-white">
              {" "}
              UK 2.5
            </span>
            <span className="px-20 ml-3 text-slate-400 border-slate-300 border-2 text-6xl hover:bg-slate-400 hover:text-white">
              {" "}
              UK 3.5
            </span>
          </div>

          <div className="mt-12">
            <span className="px-20  text-slate-400 border-slate-300 border-2 text-6xl hover:bg-slate-400 hover:text-white">
              {" "}
              UK 4.0
            </span>
            <span className="px-20 ml-3 text-slate-400 border-slate-300 border-2 text-6xl hover:bg-slate-400 hover:text-white">
              {" "}
              UK 4.5
            </span>
          </div>

          <div className="mt-12">
            <span className="px-20  text-slate-400 border-slate-300 border-2 text-6xl hover:bg-slate-400 hover:text-white">
              {" "}
              UK 5.0
            </span>
            <span className="px-20 ml-3 text-slate-400 border-slate-300 border-2 text-6xl hover:bg-slate-400 hover:text-white">
              {" "}
              UK 5.5
            </span>
          </div>

          <div className="mt-12">
            <span className="px-20  text-slate-400 border-slate-300 border-2 text-6xl hover:bg-slate-400 hover:text-white">
              {" "}
              UK 6.0
            </span>
            <span className="px-20 ml-3 text-slate-400 border-slate-300 border-2 text-6xl hover:bg-slate-400 hover:text-white">
              {" "}
              UK 6.5
            </span>
          </div>
          <div className="mt-12">
            <span className="px-20  text-slate-400 border-slate-300 border-2 text-6xl hover:bg-slate-400 hover:text-white">
              {" "}
              UK 7.0
            </span>
            <span className="px-20 ml-3 text-slate-400 border-slate-300 border-2 text-6xl hover:bg-slate-400 hover:text-white">
              {" "}
              UK 7.5
            </span>
            <div className="mt-12">
              <span className="px-20  text-slate-400 border-slate-300 border-2 text-6xl hover:bg-slate-400 hover:text-white">
                {" "}
                UK 8.0
              </span>
              <span className="px-20 ml-3 text-slate-400 border-slate-300 border-2 text-6xl hover:bg-slate-400 hover:text-white">
                {" "}
                UK 8.5
              </span>
            </div>
            <div className="mt-12">
              <span className="px-20  text-slate-400 border-slate-300 border-2 text-6xl hover:bg-slate-400 hover:text-white">
                {" "}
                UK 9.0
              </span>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
};
export default shoe5;
