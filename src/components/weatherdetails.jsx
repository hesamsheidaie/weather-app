import React from "react";



function WeatherDetails({ x, title }) {


    return (
        <div className="bg-black/60 w-70 h-26 rounded mx-6 my-7 flex justify-center items-center text-amber-50">
            <div className="flex flex-col justify-center items-center" >
                <h1>{title}</h1>
                <p>{x}</p>
            </div>

        </div>
    )
}

export default WeatherDetails;