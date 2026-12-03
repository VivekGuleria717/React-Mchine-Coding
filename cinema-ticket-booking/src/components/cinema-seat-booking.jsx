/* eslint-disable no-unused-vars */
import React, { useMemo, useState } from 'react'
const [seats, setSeats] = useState(initializeSeats);
const [selectedSeats, setSelectedSeats] = useState([]);
const CinemaSeatBooking = ({
    layout = {
        rows: 8,
        seatsPerRow: 12,
        aislePosition: 5
    },
    seatTypes = {
        regular: { name: "Regular", price: 150, rows: [0, 1, 2] },
        premium: { name: "Premium", price: 250, rows: [3, 4, 5] },
        vip: { name: "VIP", price: 350, rows: [6, 7] },
    },
    bookedSeats = [],
    currency = "₹",
    onBookingComplete = () => { },
    title = "Cinema Hall Booking",
    subtitle = "Select your preferred seats"
}) => {
    //colors
    const colors = ["blue", "purple", "yellow", "green", "red", "indigo", "pink", "gray"];
    //type of seat
    const getSeatType = (row) => {
        const seatTypeEntries = Object.entries(seatTypes);
        for (let i = 0; i < seatTypeEntries.length; i++) {
            const [type, config] = seatTypeEntries[i];
            if (config.rows.includes(row)) {
                const color = colors[i % colors.length];
                return { type, color, ...config }
            }
        }
    };

    //
    const getColorClass = (colorName) => {
        const colorMap = {
            blue: "bg-blue-100 border-blue-300 text-blue-800 hover:bg-blue-200",
            purple: "bg-purple-100 border-purple-300 text-purple-800 hover:bg-purple-200",
            yellow: "bg-yellow-100 border-yellow-300 text-yellow-800 hover:bg-yellow-200",
            green: "bg-green-100 border-green-300 text-green-800 hover:bg-green-200",
            red: "bg-red-100 border-red-300 text-red-800 hover:bg-red-200",
            indigo: "bg-indigo-100 border-indigo-300 text-indigo-800 hover:bg-indigo-200",
            pink: "bg-pink-100 border-pink-300 text-pink-800 hover:bg-pink-200",
            gray: "bg-gray-100 border-gray-300 text-gray-800 hover:bg-gray-200",
        }
        return colorMap[colorName] || colorMap.blue
    }

    // design whole layout 
    const initializeSeats = useMemo(() => {
        const seats = [];
        for (let row = 0; row < layout.rows; row++) {
            const seatRow = [];
            const seatTypeInfo = getSeatType(row);
            for (let seat = 0; seat < layout.seatsPerRow; seat++) {
                const seatId = `${String.fromCharCode(65 + row)}${seat + 1}`; // A1,A2,...,B1,B2...
                seatRow.push({
                    id: seatId,
                    row, //idx
                    seat,
                    type: seatTypeInfo?.type || "regular",
                    price: seatTypeInfo?.price || 150,
                    color: seatTypeInfo?.color || "blue",
                    status: bookedSeats.includes(seatId) ? "booked" : "available",
                    selected: false,
                });
            }
            seats.push(seatRow);
        }
        return seats;
    }, [layout, seatTypes, bookedSeats]);
    //
    const uniqSeatTypes = Object.entries(seatTypes).map(([type, config], index) => {
        return {
            type,
            color: colors[index % colors.length],
            ...config
        }
    });
    
    // to define seat color based on seattype and status
    const getSeatClassName = (seat) => {
        const baseClass = "w-8 h-8 sm:w-10 sm:h-10 lg:w-12 lg:h-12 m-1 rounded-t-lg border-2 cursor-pointer transition-all duration-200 flex items-center justify-center text-xs sm:text-sm font-bold border-blue-300 text-blue-800"
        if (seat.status === "booked") {
            return `${baseClass} bg-gray-400 border-gray-500 text-gray-600 cursor-not-allowed`
        }

        if (seat.selected) {
            return `${baseClass} bg-green-500 border-green-600 text-white transform scale-110`
        }

        return `${baseClass} ${getColorClass(seat.color)}`;
    };

    //
    const handleClick = (rowIdx, seatIdx) => { 
        const seat=seats[rowIdx][seatIdx];
        if(seat.status==="booked") return;
        const isCurrentlySelected=seat.selected;
        setSeats((prevSeats)=>{
            return prevSeats.map((row,rIdx)=>row.map((s,sIndx)=>{
                if(rIdx===rowIdx && seatIdx===sIndx){
                    return {...s,selected:!seat.selected};
                }
                return s;
            })
        )
        });
        if(isCurrentlySelected){
            setSelectedSeats((prev)=>prev.filter((s)=>s.id!==seat.id))
        }
        else{
            setSelectedSeats((prev)=>[...prev,seat]);
        }
    }
    // rendering riht and left section of rows(spliting seats into 2 sections)
    const renderSeatSection = (seatRow, startIdx, endIdx) => {
        return <div className='flex'>
            {seatRow.slice(startIdx, endIdx).map((seat, index) => {
                return (
                    <div
                        key={seat.id} className={getSeatClassName(seat)}
                        title={`${seat.id} - ${getSeatType(seat.row)?.name || "Regular"} - ${currency}${seat.price}`}
                        onClick={() => handleClick(seat.row, startIdx + index)}>
                        {startIdx + index + 1}
                    </div>
                )
            })}
        </div>
    }

    const getTotalPrice=()=>{
        return selectedSeats.reduce((total,seat)=>
            total=total + seat.price,0)
    }

    const handleBooking=()=>{
        if(selectedSeats.length===0){
            alert("Please select atleast one seat");
            return;
        }

         setSeats((prevSeats)=>{
            return prevSeats.map((row)=>
                row.map((seat)=>{
                if(selectedSeats.some((selected)=>selected.id===seat.id)){
                    return {...seat, status:"booked", selected:false};
                }
                return seat;
            })
        )
        });

        // 
        onBookingComplete({
            seats:selectedSeats,
            totalPrice:getTotalPrice(),
            seatsIds:selectedSeats.map((seat)=>seat.id)
        });
        setSelectedSeats([])
    }
    return (
        <div className='w-full min-h-screen bg-gray-50 p-4'>
            {/* title */}
            <div className='max-w-6xl mx-auto bg-white rounded-lg shadow-lg p-6'>
                <h1 className='text-2xl lg:text-3xl font-bold text-center mb-2 text-gray-800'>{title}</h1>
                <p className='text-center text-gray-600 mb-6'>{subtitle}</p>

                {/* screen */}
                <div className='mb-8'>
                    <div className="w-full h-4 bg-linear-to-r from-gray-300 via-gray-400 to-gray-300 rounded
                mb-2 shadow-inner"/>
                    <p className='text-center text-sm text-gray-500 font-medium'>SCREEN</p>
                </div>
                {/* Seat map whole layout */}
                <div className='mb-6 overflow-x-auto'>
                    <div className='flex flex-col items-center min-w-max'>
                        {
                            seats.map((row, rowIdx) => {
                                return (
                                    <div key={rowIdx} className="flex items-center mb-2">
                                        {/* diplay row alphabet A B C.. */}
                                        <span className='w-8 text-center font-bold text-gray-600 mr-4'>
                                            {String.fromCharCode(65 + rowIdx)}
                                        </span>
                                        {/* render each row */}
                                        {renderSeatSection(row, 0, layout.aislePosition)}

                                        {/* render aisle */}
                                        <div className='w-8'></div>

                                        {/* render other row  section*/}
                                        {renderSeatSection(row, layout.aislePosition, layout.seatsPerRow)}

                                    </div>
                                );
                            })
                        }
                    </div>
                </div>
                {/* legend */}
                <div className='flex flex-wrap justify-center gap-6 mb-6 p-4 bg-gray-50 rounded-lg'>
                    {uniqSeatTypes.map((seatType) => {
                        return (
                            <div key={seatType.type} className='flex items-center'>
                                <div className={`w-6 h-6 border-2 rounded-t-lg mr-2
                               ${getColorClass(seatType.color) || "bg-blue-100 border-r-blue-300"
                                    }`}
                                ></div>
                                <span className='text-sm'>
                                    {seatType.name} ({currency}
                                    {seatType.price})
                                </span>
                            </div>
                        );
                    })}
                    <div className="flex items-center">
                        <div className='w-6 h-6 bg-green-500 border-2 border-green-600 rounded-t-lg mr-2'></div>
                        <span className='text-sm'>Selected</span>

                    </div>

                    <div className="flex items-center">
                        <div className='w-6 h-6 bg-gray-400 border-2 border-gray-600 rounded-t-lg mr-2'></div>
                        <span className='text-sm'>Booked</span>

                    </div>
                    </div>

                    {/* Booking Summary */}
                    <div className='bg-gray-50 rounded-lg p-4 mb-4'>
                    <h3 className='font-bold text-lg mb-2'>Booking Summary</h3>
                    {selectedSeats.length>0 ?(
                        <div>
                            <p className='mb-2'>
                                Selected seats:{" "}
                                <span className='font-medium'>
                                    {selectedSeats.map((s)=>s.id).join(",")}
                                </span>
                            </p>
                            {/*  */}
                            <p className='mb-2'>
                                Number of seats:{" "}
                                <span className='font-medium'>
                                    {selectedSeats.length}
                                </span>
                            </p>
                            {/*  */}
                            <p className='text-xl font-bold text-green-600'>
                                Total: {currency}
                                {getTotalPrice()}
                            </p>
                        </div>
                    ):(
                        <p className='text-gray-500'>No seats selected</p>
                    )}
                    </div>
                    {/* Book Button */}
                    <button onClick={handleBooking}
                    disabled={selectedSeats.length===0}
                    className={`w-full py-3 px-6 rounded-lg font-bold text-lg transistion-all duration-200 ${
                        selectedSeats.length>0
                        ? "bg-green-500 hover:bg-green-600 text-white transform hover:scale-105"
                        :"bg-gray-300 text-gray-500 cursor-not-allowed"
                    }`}>
                        {selectedSeats.length>0 ? `Book ${
                            selectedSeats.length
                        } Seat(S)- ${currency}${getTotalPrice()}`
                        : "Select seats to book"
                    }
                    </button>
                
            </div>
        </div>
    )
}

export default CinemaSeatBooking