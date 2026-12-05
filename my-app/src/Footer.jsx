import'./Fod.css'

function Moon() {
    return (
        <footer className="px-[80px] py-[70px] h-[300px] border-t-[1px] bg-[#142235] border-[#e2e8f0]">
            <div className="flex gap-[50px] justify-between max-w-[1060px] mx-auto">
                <div className="w-[450px] ">
                 <h1 className="text-[1.80rem] font-bold text-[#93c5fd] mb-[8px] ">Eng. Adham</h1>
                 <p className="text-white mb-[8px]">Eng. Adham Mohamed — Crafting modern, fast, interactive websites with clean code and editorial design, mentored by</p>
                <p className="text-[#93c5fd] ">Eng. Eabd Alrahman.</p>
                </div>

                <div className="w-[200px] ">
                    <h2 className="text-[1.5rem] font-bold text-[#93c5fd] mb-[8px]">Sections</h2>
                    <ul className="text-white  flex flex-col gap-[8px] text-[1.05rem]">
                        <li className="hover:text-[#93c5fd] cursor-pointer">Home</li>
                        <li className="hover:text-[#93c5fd] cursor-pointer">About</li>
                        <li className="hover:text-[#93c5fd] cursor-pointer">Services</li>
                        <li className="hover:text-[#93c5fd] cursor-pointer">Contact</li>
                    </ul>
                </div>

                <div className="w-[450px] ">
                    <h2 className="text-[1.5rem] font-bold text-[#93c5fd] mb-[8px]">Profiles</h2>
                    <ul className="text-white  flex flex-col gap-[8px] text-[1.05rem]">
                        <li className="hover:text-[#93c5fd] cursor-pointer"> <a className="" href="https://github.com/ADHAmmk" target="_blank" rel="noopener noreferrer">GitHub (@ADHAmmk)</a></li>
                        <li className="hover:text-[#93c5fd] cursor-pointer"> <a className="" href="https://www.linkedin.com/in/eng-adham-mohamed-16ab2240a/" target="_blank" rel="noopener noreferrer">LinkedIn</a></li>
                        <li className="hover:text-[#93c5fd] cursor-pointer"> <a className="" href="https://khamsat.com/user/farget_1142" target="_blank" rel="noopener noreferrer">Khamsat (@farget_1142)</a></li>
                        <li className="hover:text-[#93c5fd] cursor-pointer">Full Gallery</li>
                    </ul>
                </div>
            </div>
        </footer>
    )
}

export default Moon