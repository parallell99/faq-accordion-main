import bgmb from "./assets/image/background-pattern-mobile.svg";
import bgdt from './assets/image/background-pattern-desktop.svg'
import star from "./assets/image/icon-star.svg";
import min from "./assets/image/icon-minus.svg";
import plus from "./assets/image/icon-plus.svg";
import "./App.css";

function App() {
  return (
    <>
      <div className="bg-[#f9f0ffff]  w-screen h-screen flex flex-col items-center  z-0 ">
        <img src={bgmb} alt="" className=" w-screen z-10 relative min-[1200px]:hidden" />
        <img src={bgdt} alt="" className=" w-screen max-[1200px]:hidden" />
        <div className="bg-white w-85 p-5 mx-auto z-20  absolute top-40 rounded-xl min-[1200px]:w-150">
          
            <div className="flex gap-6 items-center pt-5 pb-7 ">
              <img src={star} alt="" className="w-8" />
              <div className="text-center text-5xl font-bold ">FAQs</div>
            </div>
            <div className="flex justify-between gap-2 items-center pb-6">
              <div className="font-semibold text-lg leading-6 w-60 min-[120px]:w-150">
                What is Frontend Mentor, and how will it help me?
              </div>
              <img src={min} alt="" className="" />
            </div>
            <div className="text-[16px] font-light pb-10 text-gray-500 text-start">
              Fromtend Mentor offers realistic coding challenges to help
              developers improve their frontend coding skills with projects in HTML, CSS, and JavaScript.
              it's suitble for all levels and ideal for portfolio building.
            </div>
            <div className="flex justify-between items-center pb-7 gap-5 hover:text-purple-700 hover:cursor-pointer">
              <div className="font-semibold text-lg">is Frontend Mentor free?</div>
              <img src={plus} alt="" className="" />
            </div>
            <div className="flex justify-between items-center pb-7 gap-5">
              <div className="font-semibold text-lg">Can iuse Frontend Mentor projects in my portfolio?</div>
              <img src={plus} alt="" className="" />
            </div>
            <div className="flex justify-between items-center pb-4 gap-5">
              <div className="font-semibold text-lg">How can i get help if i'm stuck on a challenge?</div>
              <img src={plus} alt="" className="" />
            </div>
          </div>
        </div>
      
    </>
  );
}

export default App;
