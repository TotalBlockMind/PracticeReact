import { Link } from 'react-router-dom';
import { useEffect, useState } from 'react';
export default function Home(){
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
                
                <Link to="" className="opacity-60">Home</Link>
                
                <Link to="/this-is-us" className='hover:text-[#60695D] ease-in-out duration-300'>This Is Us</Link>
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
        
        <div className="w-full bg-[url('/img/3.avif')] bg-cover bg-fixed text-white">
       
        <div className="p-40 ml-[-90px] pt-[250px] backdrop-brightness-75 font-serif">
            
            <p className="text-[22px] mb-10">Cafe & Restaurant Est. 2035</p>
            <h1 className="text-7xl font-bold">
                Your Go-to Spot for 
            </h1>
            <h1 className="text-7xl font-bold mt-5">Delicious Eats & Coffee</h1>
            <div className="flex items-center gap-8 mt-10">
                <a href="" className="border border-white p-3 pl-10 pr-10 hover:bg-[#60695D] ease-in-out duration-300">Order Online</a>
                <a href="" className="border border-white p-3 pl-10 pr-10 hover:bg-[#60695D] ease-in-out duration-300">Our Menu</a>
            </div>
        </div>
        </div>

<div className=" h-[58px] flex justify-center bg-[#60695D] text-white">
        <div className="w-[15%] flex items-center">
            <a href=""><i class="fa-solid fa-less-than"></i></a>
        </div>
        <div className="w-[60%] items-center flex justify-center text-xl gap-5">
            <p>Daily Deal</p>
            <p>|</p>
            <p>Coffee & Pastry $3.99</p>
        </div>
        <div className="w-[20%] flex items-center justify-end">
            <a href=""><i class="fa-solid fa-greater-than"></i></a>
            
        </div>
</div>
<div className="h-[550px] flex">
        <div className="w-[50%] p-[100px]">
            <h1 class="text-[70px] font-bold  font-serif">Eat.</h1>
            <p class="text-[20px]">Breakfast, Lunch and Artisanal Pastries</p>
            <p className="text-[16px] mt-10 mb-10 opacity-80 w-[420px]">I'm a paragraph. Click here to add your own text and edit me. I’m a great place for you to tell a story and let your users know a little more about you.</p>
            <a href="" class="border border-black pt-3 pb-3 pl-9 pr-9 hover:bg-[#60695D] hover:text-white ease-in-out duration-300 ">See More</a>
        </div>
        <div className="w-[50%] ">
        <img src="/img/4.avif" alt="" className="bg-cover w-full h-full"/>
        </div>
</div>

<div className=" h-[550px] flex">
    <div className="w-[50%] ">
        <img src="/img/4.avif" alt="" className="bg-cover w-full h-full"/>
    </div>
    <div className="w-[50%] p-[100px]">
            <h1 class="text-[70px] font-bold  font-serif">Drink.</h1>
            <p class="text-[20px]">The Freshest Cup in Town </p>
            <p className="text-[16px] mt-10 mb-10 opacity-80 w-[420px]">I'm a paragraph. Click here to add your own text and edit me. I’m a great place for you to tell a story and let your users know a little more about you.</p>
            <a href="" class="border border-black pt-3 pb-3 pl-9 pr-9 hover:bg-[#60695D] hover:text-white ease-in-out duration-300 ">See More</a>
    </div>
</div>

<div className="h-[550px] flex">
        <div className="w-[50%] p-[100px]">
            <h1 class="text-[70px] font-bold  font-serif">Enjoy.</h1>
            <p class="text-[20px]">Make Yourself at Home</p>
            <p className="text-[16px] mt-10 mb-10 opacity-80 w-[420px]">I'm a paragraph. Click here to add your own text and edit me. I’m a great place for you to tell a story and let your users know a little more about you.</p>
            <a href="" class="border border-black pt-3 pb-3 pl-9 pr-9 hover:bg-[#60695D] hover:text-white ease-in-out duration-300 ">See More</a>
        </div>
        <div className="w-[50%] ">
        <img src="/img/4.avif" alt="" className="bg-cover w-full h-full"/>
        </div>
</div>

<div class="bg-[#fbf2e8] py-10">
        <div class="w-full h-[150px] flex justify-center items-center items-end">
            <h1 class="text-[55px] font-bold font-serif">Drop By for a Bite.</h1>
    </div>
    
    <div className="mt-[-50px] h-[250px] flex justify-center gap-[100px]">
       <div class="w-110 mt-[70px]">
        <p class="text-center font-light font-serif text-3xl mb-5">Address</p>
        <p class="text-center font-thin w-[170px]">500 Terry Francine St. San Francisco, CA 94158</p>
       </div>

          <p class="m-5 text-[130px] font-[100] opacity-60">|</p>

        <div class="w-110 mt-[65px] ">
        <p class="text-center font-light font-serif text-3xl mb-6">Opening Hours</p>
        <p class="text-center font-thin w-[200px]">Mon - Fri: 9am - 6pm Saturday: 10am - 2pm Sunday: Closed</p>
       </div>
    </div>
       
</div>

<div className=" h-[350px] flex w-full">
    <div className="w-[20%] h-full">
        <img src="/img/3.avif" alt="" className="bg-cover h-full w-full"/>
    </div>
    <div className="w-[20%] h-full">
        <img src="/img/2.avif" alt="" className="bg-cover h-full w-full"/>
    </div>
    <div className="w-[20%] h-full">
        <img src="/img/4.avif" alt="" className="bg-cover h-full w-full"/>
    </div>
    <div className="w-[20%] h-full">
        <img src="/img/2.avif" alt="" className="bg-cover h-full w-full"/>
    </div>
    <div className="w-[20%] h-full">
        <img src="/img/1~mv2.avif" alt="" className="bg-cover h-full w-full"/>
    </div>
</div>

<div class="h-[60px]"></div>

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