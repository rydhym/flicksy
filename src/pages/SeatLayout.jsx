import React, { useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { dummyDateTimeData, dummyShowsData } from "../assets/assets";

const SeatLayout = () => {

  const{id,date} = useParams()
  const[selectedSeats,setSelectedSeats] = useState([])
  const[selectedTime,setSelectedTime ] = useState(null)
  const[show,setShow ] = useState(null)

  const navigate = useNavigate()
  
  const getShow = async()=>{
    const show = dummyShowsData.find(show=>show._id===id)


    if(show){
      setShow({
        movie:show,
        dateTime:dummyDateTimeData
      })
    }
  }
  useEffect(()=>{
      getShow()
    },[])

  return shoe ? (
    <div className="flex flex-col md:flex-row px-6 md:px-6 bg:px-40 py-30 md:pt-50">

         {/* available timings  */}
              <div></div>
          {/* seat layout */}
              <div></div>
    </div>
  ): (
  <Loading/>
)
};
export default SeatLayout;
