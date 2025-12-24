import { useState } from 'react'
import './App.css'
import { MoveLeft, MoveRight } from 'lucide-react';


export const months = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December"
];
export const weeks = [

  "Sun",
  "Mon",
  "Tue",
  "Wed",
  "Thur",
  "Fri",
  "Sat"
];

function App() {

  const [seletedDate, setSelectedDate] = useState(new Date())

  const dayInMonth = () => {
    const daysArray = [];

    const firstDay = new Date(seletedDate.getFullYear(), seletedDate.getMonth(), 1)

    const lastDay = new Date(seletedDate.getFullYear() , seletedDate.getMonth() + 1, 0)

    for ( let i = 0 ; i < firstDay.getDay(); i++) {
      daysArray.push(null)
    }
    for (let i = 1; i <= lastDay.getDate(); i++)
     {
       daysArray.push(new Date(seletedDate.getFullYear(), seletedDate.getMonth(), i))

      }
            // console.log(`${daysArray}`);

      return daysArray;

  }
  dayInMonth();
  // console.log(dayInMonth.getDay());
  
   const handleMonthChange = (e) => {
    const newMonth = parseInt(e.target.value, 10)
    setSelectedDate(new Date(seletedDate.getFullYear(), newMonth , 1 ))
   }

   const handleChangeYear = (e) => {
    const newYear = parseInt(e.target.value,10)
    setSelectedDate(new Date( newYear ,  seletedDate.getMonth(), 1 ))

   }
  return (
    <>
      <div className='calender'>
        <div className="header">
          <button onClick={() => {
            setSelectedDate(new Date(seletedDate.getFullYear(), seletedDate.getMonth() + 1 ,  1))
          }}>{<MoveLeft />}</button>
         
          <select value={seletedDate.getMonth()} onChange={handleMonthChange}>
            {months.map((months, index) => (
              <option key={index} value={index}>{months}</option>
            ))}
          </select>
   
   
          <select onChange={handleChangeYear}>{Array.from({ length: 10 }, (_, i) => seletedDate.getFullYear() - 5 + i).map((year) => <option key={year} value={year}>{year}</option>)}</select>
          <button   onClick={() => {
            setSelectedDate(new Date(seletedDate.getFullYear(), seletedDate.getMonth()  - 1 , 1))
          }}>{<MoveRight />}</button>
        </div>
        <div className="daysOfWeek">
          {weeks.map((day) =>
            <div key={day}>{day}
            </div>
          )}
        </div>
        <div className='day'>
          {dayInMonth().map((day, index) => {
            return(
         <div key={index} className={day ? "days" : "empty"}>
          {day ? day.getDate() : ""} 
          </div>

           )})}
        </div>
      </div>

    </>
  )
}

export default App
