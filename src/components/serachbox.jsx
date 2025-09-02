import React from "react";
function Serachbox({ city, setCity, handleSearch }) {

    return (
        <div>
            <div className="bg-black/60  h-22 w-250 flex justify-between items-center rounded mt-5">
                <input type="text" value={city} placeholder="Enter city" onChange={(e) => setCity(e.target.value)} className="pl-4 mx-4 h-12 w-180 border-amber-50 border-2 rounded text-amber-50 placeholder:pl-3  text:pl-3" />
                <button onClick={handleSearch} className="bg-white w-33 h-12 rounded mr-3 cursor-pointer">Serach</button>
            </div>
        </div>

    );
}
export default Serachbox;