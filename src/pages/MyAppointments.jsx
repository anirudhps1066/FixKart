import React, { useContext, useState } from 'react'
import { AppContext } from '../context/AppContext'
import { Star } from 'lucide-react'

const MyAppointments = () => {
  const { doctors } = useContext(AppContext)
  const [showModal, setShowModal] = useState(false)
  const [reviewText, setReviewText] = useState('')
  const [rating, setRating] = useState(0)

  const handleReviewSubmit = () => {
    console.log('Rating:', rating)
    console.log('Review:', reviewText)
    setShowModal(false)
    setReviewText('')
    setRating(0)
  }

  const renderStars = () => {
    const stars = []
    for (let i = 1; i <= 5; i++) {
      stars.push(
        <Star
          key={i}
          size={24}
          className={`cursor-pointer ${
            i <= rating ? 'text-yellow-400 fill-yellow-400' : 'text-gray-400'
          }`}
          onClick={() => setRating(i)}
        />
      )
    }
    return stars
  }

  return (
    <div>
      <p className='pb-3 mt-12 font-medium text-zinc-700 border-b'>My Bookings</p>
      <div>
        {doctors.slice(0, 2).map((item, index) => (
          <div
            key={index}
            className='grid grid-cols-[1fr_2fr] sm:flex sm:gap-6 py-4 border-b'
          >
            <div>
              <img className='w-32 h-auto bg-indigo-50 rounded' src={item.image} alt={item.name} />
            </div>

            <div className='flex-1 text-sm text-zinc-600'>
              <p className='text-neutral-800 font-semibold'>{item.name}</p>
              <p className='text-zinc-600'>{item.speciality}</p>
              <p className='text-zinc-700 font-medium mt-1'>Address:</p>
              <p className='text-xs'>{item.address.line1}</p>
              <p className='text-xs'>{item.address.line2}</p>
              <p className='text-xs mt-1'>
                <span className='text-sm text-neutral-700 font-medium'>Date & Time:</span> 25, April, 2025 | 8:30 PM
              </p>
            </div>

            <div className='flex flex-col gap-2 justify-end'>
              {index === 0 ? (
                <>
                  <button className='text-sm text-stone-500 text-center sm:min-w-48 py-2 border rounded hover:bg-primary hover:text-white transition-all duration-300'>
                    Pay Online
                  </button>
                  <button className='text-sm text-stone-500 text-center sm:min-w-48 py-2 border rounded hover:bg-red-600 hover:text-white transition-all duration-300'>
                    Cancel Booking
                  </button>
                </>
              ) : (
                <>
                  <span className='text-sm text-green-600 font-medium text-center'>Completed</span>
                  <button
                    onClick={() => setShowModal(true)}
                    className='text-sm text-stone-500 text-center sm:min-w-48 py-2 border rounded hover:bg-primary hover:text-white transition-all duration-300'
                  >
                    Write a Review
                  </button>
                </>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Modal */}
      {showModal && (
        <div className='fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50'>
          <div className='bg-white p-6 rounded-lg w-11/12 max-w-md'>
            <h2 className='text-lg font-semibold mb-4'>Write a Review</h2>

            {/* Rating */}
            <div className='flex items-center mb-4 gap-1'>{renderStars()}</div>

            {/* Textarea */}
            <textarea
              className='w-full h-32 p-2 border rounded resize-none'
              placeholder='Write your review here...'
              value={reviewText}
              onChange={(e) => setReviewText(e.target.value)}
            />

            {/* Buttons */}
            <div className='flex justify-end mt-4 gap-2'>
              <button
                onClick={() => setShowModal(false)}
                className='px-4 py-2 border rounded text-sm hover:bg-gray-100'
              >
                Cancel
              </button>
              <button
                onClick={handleReviewSubmit}
                className='px-4 py-2 bg-primary text-white rounded text-sm hover:bg-indigo-600'
              >
                Submit
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default MyAppointments
