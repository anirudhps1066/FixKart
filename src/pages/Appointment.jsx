import React, { useContext, useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import { AppContext } from '../context/AppContext'

const Appointment = () => {
  const { docId } = useParams()
  const { doctors, currencySymbol } = useContext(AppContext)
  const daysOfWeek = ['SUN', 'MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT']

  const [docInfo, setDocInfo] = useState(null)
  const [docSlots, setDocSlots] = useState([])
  const [slotIndex, setSlotIndex] = useState(0)
  const [slotTime, setSlotTime] = useState('')
  const [showAllReviews, setShowAllReviews] = useState(false)

  const reviews = [
    {
      initials: 'T', name: 'Trisha', rating: 5.0, comment: 'He was very good job 👍 👍 thanks excellent ✌ service', date: '09 April 2025', bgColor: '#fde68a'
    },
    {
      initials: 'NT', name: 'Nivedita tripathi', rating: 5.0, comment: 'He is very good', date: '09 April 2025', bgColor: '#d6ccc2'
    },
    {
      initials: 'AG', name: 'Abdulkadar godil', rating: 2.0, comment: 'Not interested in the work. He Was only interested in gas filling.', date: '09 April 2025', bgColor: '#e0bbf4'
    },
    {
      initials: 'R', name: 'Rubeena', rating: 5.0, comment: 'Professional kam achcha hai Kam se main santusht hun Thank you urban', date: '09 April 2025', bgColor: '#fca5a5'
    }
  ]

  const fetchDocInfo = async () => {
    const docInfo = doctors.find((doc) => doc._id === docId)
    setDocInfo(docInfo)
  }

  const getAvailableSlots = async () => {
    setDocSlots([])

    let today = new Date()

    for (let i = 0; i < 7; i++) {
      let currentDate = new Date(today)
      currentDate.setDate(today.getDate() + i)

      let endTime = new Date()
      endTime.setDate(today.getDate() + i)
      endTime.setHours(21, 0, 0, 0)

      if (today.getDate() === currentDate.getDate()) {
        currentDate.setHours(currentDate.getHours() > 10 ? currentDate.getHours() + 1 : 10)
        currentDate.setMinutes(currentDate.getMinutes() > 30 ? 30 : 0)
      } else {
        currentDate.setHours(10)
        currentDate.setMinutes(0)
      }

      let timeSlots = []

      while (currentDate < endTime) {
        let formattedTime = currentDate.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        timeSlots.push({ datetime: new Date(currentDate), time: formattedTime })
        currentDate.setMinutes(currentDate.getMinutes() + 30)
      }

      setDocSlots(prev => ([...prev, timeSlots]))
    }
  }

  useEffect(() => {
    if (doctors.length > 0) fetchDocInfo()
  }, [doctors, docId])

  useEffect(() => {
    if (docInfo) getAvailableSlots()
  }, [docInfo])

  return docInfo ? (
    <div>
      <div className='flex flex-col sm:flex-row gap-4'>
        <div>
          <img className='bg-primary w-full sm:max-w-72 rounded-lg' src={docInfo.image} alt="" />
        </div>

        {/* About & Review Section Side by Side */}
        <div className='flex flex-col sm:flex-row gap-4 flex-1'>
          {/* About Section */}
          <div className='flex-1 border border-gray-400 rounded-lg p-8 py-7 bg-white'>
            <p className='flex items-center gap-2 text-2xl font-medium text-gray-900'>{docInfo.name}</p>
            <div className='flex items-center gap-2 text-sm mt-1 text-gray-600'>
              <p>{docInfo.speciality}</p>
            </div>
            <div>
              <p className='flex items-center gap-1 text-sm font-medium text-gray-900 mt-3'>About</p>
              <p className='text-sm text-gray-500 max-w-[700px] mt-1'>{docInfo.about}</p>
            </div>
            <p className='text-gray-500 font-medium mt-4'>Booking fee: <span className='text-gray-600'>{currencySymbol}{docInfo.fees}</span></p>
          </div>

          {/* Reviews Section */}
          <div className='flex-1 bg-white border border-gray-300 rounded-lg p-6'>
            <h3 className="text-lg font-semibold text-gray-800 mb-4">Recently Added Reviews</h3>
            {(showAllReviews ? reviews : reviews.slice(0, 3)).map((review, index) => (
              <div key={index} className="flex items-start gap-3 border-b last:border-b-0 py-4">
                <div className="w-10 h-10 flex items-center justify-center rounded-full text-white font-semibold" style={{ backgroundColor: review.bgColor }}>{review.initials}</div>
                <div className="flex-1">
                  <div className="flex justify-between items-center">
                    <p className="font-semibold text-gray-800">{review.name}</p>
                    <span className="text-sm text-gray-400">{review.date}</span>
                  </div>
                  <div className="flex items-center gap-2 mt-1">
                    <span className={`text-xs font-semibold px-2 py-1 rounded ${review.rating >= 4 ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'}`}>{review.rating.toFixed(1)} ★</span>
                  </div>
                  <p className="text-sm text-gray-600 mt-1">{review.comment}</p>
                </div>
              </div>
            ))}
            {reviews.length > 3 && (
              <button className="mt-4 text-sm text-primary font-medium" onClick={() => setShowAllReviews(!showAllReviews)}>
                {showAllReviews ? 'Show Less' : 'Load More'}
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Booking slots */}
      <div className='sm:ml-72 sm:pl-4 mt-4 font-medium text-gray-700'>
        <p>Booking slots</p>
        <div className='flex gap-3 items-center w-full overflow-x-scroll mt-4'>
          {docSlots.length && docSlots.map((item, index) => (
            <div onClick={() => setSlotIndex(index)} key={index} className={`text-center py-6 min-w-16 rounded-full cursor-pointer ${slotIndex === index ? 'bg-primary text-white' : 'border border-gray-200'}`}>
              <p>{item[0] && daysOfWeek[item[0].datetime.getDay()]}</p>
              <p>{item[0] && item[0].datetime.getDate()}</p>
            </div>
          ))}
        </div>

        <div className='flex items-center gap-3 w-full overflow-x-scroll mt-4'>
          {docSlots.length && docSlots[slotIndex].map((item, index) => (
            <p onClick={() => setSlotTime(item.time)} key={index} className={`text-sm font-light flex-shrink-0 px-5 py-2 rounded-full cursor-pointer ${item.time === slotTime ? 'bg-primary text-white' : 'text-gray-400 border border-gray-300'}`}>
              {item.time.toLowerCase()}
            </p>
          ))}
        </div>

        <button disabled className='bg-gray-300 text-white text-sm font-light px-14 py-3 rounded-full my-6'>Book Service</button>

        <div className="bg-white border border-gray-300 rounded-lg p-6 max-w-md mt-4">
          <p className="text-sm font-semibold text-gray-900 mb-1">Account</p>
          <p className="text-sm text-gray-600 mb-4">To book the service, please login or sign up</p>
          <button className="w-full bg-primary text-white py-3 rounded-md font-semibold">Login</button>
        </div>
      </div>
    </div>
  ) : null
}

export default Appointment
