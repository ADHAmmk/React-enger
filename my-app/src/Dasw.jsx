
import photo from "./assets/WhatsApp Image 2026-11-25 at 9.48.00 PM.jpeg";


function Hallo(){
    return(
        <>
        <section className="bg-[linear-gradient(135deg,#0f172a_0%,#1e3a5f_100%)] py-[35px] pt-[60px]"> 
            
            <div className=" flex  items-center gap-[44px] items-center max-w-[1060px] justify-content ml-20 p-10 px-[24px]">
                <div>
         <img  className=" rounded-[10px] shadow-[30px] translate-y-0  shadow-[rgba(0, 0, 0, 0.3)] hover:translate-y-[-5px] transition duration-300 object-cover h-[265px] border-[3px] border-zinc-700 w-[500px]" src={photo}  />
         </div>


         <div className="item-center" >
            <span className="bg-[#2563eb40] text-[#93c5fd] px-[12px] py-[8px] rounded-full  text-[13.12px] font-bold  border-[1px]  border-[#60a5fa66]">ISEF Participant & Young Innovator</span>
         <h1 className=" font-bold text-white  text-blue-950 text-[2.3rem]  tracking-[0.5px] mb-[8px] mt-[14px]" >Eng. Adham Mohamed Ibrahim</h1>
         <p className="text-[#94a3b8] text-[15.2px]  ">Professional Web Developer & Designer</p>
         <p className="text-[#94a3b8] text-[15.2px] mb-[14px] ">Lorem ipsum dolor sit amet consectetur adipisicing elit. Optio eligendi omnis quam laborum delectus aut molestias consequatur magni, voluptatibus quaerat dolorum sed ullam nam veritatis tenetur unde eaque illo enim?</p>
        <div className="flex gap-5 justify-center mt-5 item-center">
            <button className="bg-white text-black rounded-[999px] item-center border-[1.5px] border-black m-0  hover:shadow-zinc-950/20 shadow-xl h-[45px] w-[110px]  hover:bg-black shadow-taupe-900/50 hover:text-white    font-bold duration-300 hover:translate-y-[-5px]   "><a className="" href="https://github.com/ADHAmmk"><i class="fa-brands fa-github"></i> github</a></button>
            <button className="bg-white m-0 text-black font-bold text-[0.92rem] rounded-[999px] border-[1.3px] border-black shadow-xl shadow-zinc-900/10 h-[45px] w-[110px] hover:text-white hover:bg-[#0a66c2] hover:shadow-blue-500/20 hover:shadow-xl shadow-[ rgba(23, 20, 18, 0.2)]  transition duration-300 hover:translate-y-[-5px]  "><i class="fa-brands fa-linkedin"></i> <a className="" href="https://www.linkedin.com/in/eng-adham-mohamed-16ab2240a/"> LinkedIn</a> </button>
        <button className="bg-white text-black rounded-[999px] item-center border-none   m-0  hover:shadow-zinc-950/20 shadow-xl h-[45px] w-[110px]  hover:bg-[#ff4829] shadow-taupe-900/50 hover:text-white    font-bold duration-300 hover:translate-y-[-5px]   "> <a className="text-[14px] " href="https://khamsat.com/user/farget_1142"><span className="bg-[#ff4829] text-white py-[4px] px-[6px] mr-[3px] rounded-[5px] font-900 text-center  items-center  text-[0.74rem] ">5</span>Khamsat</a></button>
        </div>
         </div>
         </div>
        </section>
        </>
    )
}

export default Hallo