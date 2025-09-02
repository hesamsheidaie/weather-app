import React from "react";

function Descriptions({ x, name }) {
    return (
        <div className="bg-black/70 h-51 w-250 mt-8 text-white flex justify-between items-center p-4 rounded-lg shadow-md">
            <h2 className="text-8xl font-extrabold mx-6">{name}</h2>
            <p className="text-8xl  mx-6">{x}</p>
        </div>
    );
}

export default Descriptions;
