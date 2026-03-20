function ErrorLoadMessage() {
    return ( 
        <div className="col-span-4 text-center p-12"> 
            <p className="text-xl md:text-2xl lg:text-3xl font-bold text-accDark">Something isn't right</p>
            <br />
            <p className="text-gray-600">We are sorry for the inconvienience, something has gone wrong. Please try reloading, or try again later.</p>
        </div>
     );
}

export default ErrorLoadMessage;