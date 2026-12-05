import  "./fod.css";

function Bog() {
    return (
        <section className="py-[64px] px-[80px] ">
           <h2 className="text-[1.65rem] font-bold text-[#142235] mb-[18px]">Featured Projects</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-[24px]">
        
        <div className="border-[1px] border-[#e2e8f0] overflow-hidden rounded-[10px] shadow-zinc-950/5 shadow-xl transition duration-150 hover:translate-y-[-4px] hover:shadow-zinc-950/10">
            <div className="bg-gradient-to-br from-[#142235] to-[#1e40af] text-white h-[130px] flex text-center items-center justify-center   font-[700] text-[1.05rem] spacing-[0.4px]">
                ISEF Research Project
            </div>
            <div className="p-[20px]">
        <h3 className="text-[1.12rem] font-bold text-[#142235] mb-[8px]">Smart Engineering & Science Solution</h3>
        <p className="text-[14.72px] text-[#64748b] mb-[16px]">
            An innovative scientific and engineering prototype presented at the Dakahlia ISEF Local Fair, designed to solve real-world technical challenges efficiently.
        </p>
        <div className="flex gap-[8px] flex-wrap">
         <span className="bg-[#f1f5f9] py-[4px] px-[10px] rounded-[5px] text-[0.78rem] font-[600] text-[#142235]">
            Research
         </span>

           <span className="bg-[#f1f5f9] py-[4px] px-[10px] rounded-[5px] text-[0.78rem] font-[600] text-[#142235]">
            Prototype
         </span>

           <span className="bg-[#f1f5f9] py-[4px] px-[10px] rounded-[5px] text-[0.78rem] font-[600] text-[#142235]">
            ISEF
         </span>
        </div>
            </div>
            </div>

   <div className="border-[1px] border-[#e2e8f0] overflow-hidden rounded-[10px] shadow-zinc-950/5 shadow-xl transition duration-150 hover:translate-y-[-4px] hover:shadow-zinc-950/10">
            <div className="bg-gradient-to-br from-[#0f172a] to-[#0284c7] text-white h-[130px] flex text-center items-center justify-center   font-[700] text-[1.05rem] spacing-[0.4px]">
                Web Application
            </div>
            <div className="p-[20px]">
        <h3 className="text-[1.12rem] font-bold text-[#142235] mb-[8px]">Personal Portfolio & Digital CV</h3>
        <p className="text-[14.72px] text-[#64748b] mb-[16px]">
           A clean, responsive personal website built from scratch using semantic HTML5, modern CSS3, and interactive JavaScript to showcase achievements and projects.
        </p>
        <div className="flex gap-[8px] flex-wrap">
         <span className="bg-[#f1f5f9] py-[4px] px-[10px] rounded-[5px] text-[0.78rem] font-[600] text-[#142235]">
            HTML5
         </span>

           <span className="bg-[#f1f5f9] py-[4px] px-[10px] rounded-[5px] text-[0.78rem] font-[600] text-[#142235]">
            CSS
         </span>

           <span className="bg-[#f1f5f9] py-[4px] px-[10px] rounded-[5px] text-[0.78rem] font-[600] text-[#142235]">
            JavaScript
         </span>
        </div>
            </div>
            </div>

               <div className="border-[1px] border-[#e2e8f0] overflow-hidden rounded-[10px] shadow-zinc-950/5 shadow-xl transition duration-150 hover:translate-y-[-4px] hover:shadow-zinc-950/10">
            <div className="bg-gradient-to-br from-[#1e293b] to-[#4f46e5] text-white h-[130px] flex text-center items-center justify-center   font-[700] text-[1.05rem] spacing-[0.4px]">
                Automation & Tools
            </div>
            <div className="p-[20px]">
        <h3 className="text-[1.12rem] font-bold text-[#142235] mb-[8px]">Smart Engineering & Science Solution</h3>
        <p className="text-[14.72px] text-[#64748b] mb-[16px]">
            A lightweight productivity web app helping students organize study schedules, track milestones, and manage competition deadlines seamlessly.
        </p>
        <div className="flex gap-[8px] flex-wrap">
         <span className="bg-[#f1f5f9] py-[4px] px-[10px] rounded-[5px] text-[0.78rem] font-[600] text-[#142235]">
            JavaScript
         </span>

           <span className="bg-[#f1f5f9] py-[4px] px-[10px] rounded-[5px] text-[0.78rem] font-[600] text-[#142235]">
        LocalStorage
         </span>

           <span className="bg-[#f1f5f9] py-[4px] px-[10px] rounded-[5px] text-[0.78rem] font-[600] text-[#142235]">
            UI Design
         </span>
        </div>
            </div>
            </div>


            

        </div>
        </section>
    )
}
 
export default Bog