function Navbar(){
    return(
        <nav className="flex justify-between bg-violet-700 text-white py-2 ">
            <div className="logo">
                <span className="font-bold text-xl mx-9">iTask</span>
            </div>
            <ul className="flex gap-5 mx-9">
                <li className="cursor-pointer hover:font-bold transition-all transition-duration-50">home</li>
                <li className="cursor-pointer hover:font-bold transition-all transition-duration-50">tasks</li>
            </ul>
        </nav>
    )
}
export default Navbar