import { Link } from 'react-router-dom';
import { useEffect, useState } from 'react';
export default function ThisIsUs(){
      const [showOrangeHeader, setShowOrangeHeader] = useState(true);

    useEffect(() => {
        let lastScrollY = window.scrollY;
        
        const handleScroll = () => {
            const currentScrollY = window.scrollY;
            
            // Hide when scrolling down past 50px, show when scrolling up
            if (currentScrollY > lastScrollY && currentScrollY > 50) {
                setShowOrangeHeader(false);
            } else {
                setShowOrangeHeader(true);
            }
            
            lastScrollY = currentScrollY;
        };

        window.addEventListener('scroll', handleScroll);
        
        return () => {
            window.removeEventListener('scroll', handleScroll);
        };
    }, []);
    return(
        <>  
         <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.7.2/css/all.min.css" />

         <div className="fixed top-0 h-[75px] flex bg-white z-50 shadow-md w-full">
           
            <div className=" w-[20%] pl-10 flex p-1 ">
                <h1 className=" text-[40px] font-bold">WIX</h1>
            </div>

            <div className=" w-[80%] flex justify-end items-center gap-5">
                <i className="fa-solid fa-desktop text-[22px] text-blue-700 "></i>
                <p className="text-2xl mt-[-7px] font-thin">|</p>
                <i className="fa-solid fa-mobile text-[22px] hover:text-blue-800 ease-in-out duration-300"></i>
                <p className="ml-12 text-[17px] font-[300]">
                    Click edit and create your own amazing website
                </p>
                <button className="ml-3 text-[18px] font-[300] underline hover:text-blue-700 ease-in-out duration-300">Read More</button>
                <div className="hover:bg-blue-800 ease-in-out duration-300 bg-black pl-6 pr-6 pt-1.5 pb-1.5 br-2 rounded-[6px] ml-3 mr-10">
                    <button className=" text-[17px] text-white "> Edit this site</button>
                </div>
            </div>
        </div>

         <div className={` h-[120px] flex bg-orange-100 left-0 top-[75px] relative z-40 w-full transition-transform duration-300 ${
                showOrangeHeader ? 'translate-y-0' : '-translate-y-full'
            }`}>

            <div className=" w-[20%] flex">
                <p className="font-serif text-[37px] ml-8">47</p>
                <p className="text-[20px] mt-1">th</p>
                <p className="font-serif text-[#60695D] text-[40px] mt-3 ml-[-28px]">cafe</p>
            </div>

            <div className=" w-[80%] flex justify-end items-center text-[15px] gap-12 pr-[30px] pb-[15px]">
                
                <Link to="/home" className="hover:text-[#60695D]">Home</Link>
                <Link to="/this-is-us" className='opacity-60'>This Is Us</Link>
                <a href="" className="hover:text-[#60695D]">Menu</a>
                <a href="" className="hover:text-[#60695D]">Order Online</a>
                <a href="" className="hover:text-[#60695D]">Contact Us</a>
                <a href="" className="opacity-60 flex gap-1 items-center"></a>

            <a href="" className="opacity-60 flex ml-[-60px] gap-1 items-center">
                <i className="fa-regular fa-user border rounded-full bg-gray-400 p-2"></i>
                <div className="hover:text-[#60695D]">
                    Log In
                </div>
            </a>
            <a href="" className="flex gap-1 ml-[-20px]">Cart <div class="opacity-60">(0)</div> </a>
            </div>
        </div>

        <div className="h-[420px] w-full flex justify-center items-center bg-[#fbf2e8]">
            <div className="mt-[30px]">
                <h1 className='flex items-center justify-center text-[60px] font-serif font-bold mb-[15px]'>This Is Us</h1>
                <p className='w-[700px] text-center text-[20px]'>We're big believers in the power of a good meal and a friendly place to eat it. Stop by for fresh, locally sourced food, served with a warm smile.</p>
            </div>
        </div>

        <div className="h-[600px] flex">
            <div className="w-[50%] ">
        <img src="/img/6.jpg" alt="" className="bg-cover w-full h-full"/>
        </div>
        <div className="w-[50%] p-[100px]">
            <h1 class="text-[45px] font-bold font-serif">The Best Bite in the Neighborhood</h1>
            
            <p className="text-[16px] mt-10 mb-10 opacity-80 w-[470px]">I'm an extra long title. Click here to add your own text and edit me. It’s easy. Just click “Edit Text” or double click me to add your own content and make changes to the font. I’m a great place for you to tell a story and let your users know a little more about you.</p>
            <a href="" class="border border-black pt-3 pb-3 pl-9 pr-9 hover:bg-[#60695D] hover:text-white ease-in-out duration-300 ">View Menu</a>
        </div>
        
</div>
<div className=" h-[140px] bg-[#60695d] flex items-center justify-center text-[35px] font-serif text-white">
    <h1>Real Food. No Secret Ingredients.</h1>
</div>

<div className="h-[600px] flex">
            
        <div className="w-[50%] p-[100px]">
            <h1 class="text-[45px] font-bold font-serif">From Our Hearts to Your Plate</h1>
            
            <p className="text-[16px] mt-10 mb-10 opacity-80 w-[470px]">I'm an extra long title. Click here to add your own text and edit me. It’s easy. Just click “Edit Text” or double click me to add your own content and make changes to the font. I’m a great place for you to tell a story and let your users know a little more about you.</p>
            <a href="" class="border border-black pt-3 pb-3 pl-9 pr-9 hover:bg-[#60695D] hover:text-white ease-in-out duration-300 opac">Visit Us</a>
        </div>
        <div className="w-[50%] ">
        <img src="/img/7.avif" alt="" className="bg-cover w-full h-full"/>
        </div>
</div>

<div class=" h-[450px] bg-[#404d3c] flex text-white">
    <div className=" w-[40%] px-[60px] py-[60px]">
        <p class="font-serif text-[25px] font-thin mb-10">News Letter</p>
        <p class="font-light mb-5">Stay up to date with all the latest from 47th Cafe</p>
        <p class="font-light mb-2">Email*</p>
        <input type="text" class="border border-white w-[350px] h-10"></input>
         <div class="flex gap-4 mt-10 items-center">
            <input type="checkbox" name="" id="" className="border"/>

            <p class="font-thin w-[150px]">Yes, subscribe me to your newsletter *</p>
           
            <a href="" class="border pt-3 pb-3 pl-10 pr-10 hover:bg-[#60695D] hover:text-white ease-in-out duration-300 font-thin ml-[50px]">Join</a>
        </div>
    </div>
    <div className=" w-[30%] py-[60px] ">
        <p class="font-serif text-[25px] font-thin">Talk to Us</p>
        <p class="font-thin mt-5">123-456-7890</p>
        <p class="font-thin">info@mysite.com</p>
        <p class="font-thin mt-8">500 Terry Francine St. </p>
        <p class="font-thin">San Francisco, CA 94158</p>
    </div>
    <div className=" w-[30%]  font-serif text-5xl font-semibold py-[60px]">
        <a href="" class="">Instagram</a>
        <div class="mb-5"></div>
        <a href="" class="">Facebook</a>
        <div class="mb-5"></div>
        <a href="">Twitter</a>
    </div>

</div>
<footer class="border h-9 bg-[#fbf2e8] flex justify-center items-center gap-1 font-thin text-[15px]">
    <p>© 2035 by 47th Cafe. Powered and secured by</p>
    <a href="" class="underline">Wix</a>

</footer>
</>
       

        
    )
}