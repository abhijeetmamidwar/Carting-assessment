import React from 'react'
import { X } from 'lucide-react'

const BuyAllModal = ({ isOpen, onClose, onConfirm, totalPrice, loading }) => {
  if (!isOpen) return null

  return (
    <div className='fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4'>
      <div className='bg-white rounded-2xl p-6 max-w-md w-full mx-4 transform transition-all duration-300 scale-100'>
        {/* Header */}
        <div className='flex justify-between items-center mb-6'>
          <h2 className='text-2xl font-bold text-gray-900'>Confirm Purchase</h2>
          <button
            onClick={onClose}
            className='p-2 hover:bg-gray-100 rounded-full transition-colors duration-200'
            disabled={loading}
          >
            <X className='w-5 h-5 text-gray-500' />
          </button>
        </div>

        {/* Content */}
        <div className='mb-8'>
          <p className='text-gray-600 mb-4'>
            Are you sure you want to purchase all items in your cart?
          </p>
          
          <div className='bg-gradient-to-r from-green-50 to-teal-50 rounded-xl p-4 border-2 border-green-200'>
            <div className='flex justify-between items-center'>
              <span className='text-gray-700 font-semibold'>Total Amount:</span>
              <span className='text-2xl font-bold text-green-600'>
                ${totalPrice.toFixed(2)}
              </span>
            </div>
          </div>
        </div>

        {/* Actions */}
        <div className='flex gap-4'>
          <button
            onClick={onClose}
            disabled={loading}
            className='flex-1 py-3 px-4 bg-gray-100 hover:bg-gray-200 text-gray-700 font-semibold rounded-xl transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed'
          >
            No
          </button>
          <button
            onClick={onConfirm}
            disabled={loading}
            className='flex-1 py-3 px-4 bg-gradient-to-r from-green-500 to-teal-600 hover:from-green-600 hover:to-teal-700 text-white font-semibold rounded-xl transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed transform hover:scale-105 focus:outline-none focus:ring-4 focus:ring-green-300'
          >
            {loading ? (
              <div className='flex items-center justify-center'>
                <svg className='animate-spin -ml-1 mr-3 h-5 w-5 text-white' fill='none' viewBox='0 0 24 24'>
                  <circle className='opacity-25' cx='12' cy='12' r='10' stroke='currentColor' strokeWidth='4'></circle>
                  <path className='opacity-75' fill='currentColor' d='M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z'></path>
                </svg>
                Processing...
              </div>
            ) : (
              'Yes, Buy All'
            )}
          </button>
        </div>
      </div>
    </div>
  )
}

export default BuyAllModal
