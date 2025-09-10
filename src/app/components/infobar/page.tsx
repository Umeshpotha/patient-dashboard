


const Infobar = () => { 
    return (
        <header className="bg-blue-600 text-white p-8 relative overflow-hidden">
            

            <div className="absolute top-0 right-0 w-100 z-0 opacity-25 origin-right  ">
                <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
                    <defs>
                        <pattern id="crosses" patternUnits="userSpaceOnUse" width="80" height="80" >
                        <path d="M10 -5 v25 M-10 10 h30" stroke="white" strokeWidth="10"  />
                        <path d="M40 25 v30 M25 40 h30" stroke="white" strokeWidth="13" />
                        <path d="M25 50 v50 M15 60 h30" stroke="white" strokeWidth="0" />
                    </pattern>
                    </defs>
                    <rect width="100%" height="100%" fill="url(#crosses)" />
                </svg>
            </div>
            <div className="relative z-10">
                <h1 className="text-3xl font-bold">Patient Directory</h1>
                <p className="text-white mt-1">{ }Patients Found</p>
            </div>
        </header>
    );
}




export default Infobar;