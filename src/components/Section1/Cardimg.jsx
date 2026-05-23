import React from 'react'

const card = (props) => {
  return (
    <div className='h-full w-80 shrink-0 rounded-4xl relative overflow-hidden bg-black'>
      <img className=' h-full w-full object-cover mask-b-from-55% ' src={props.img} alt="" />
      <div className=' absolute top-0 left-0 h-full w-full text-white p-8 flex flex-col justify-between'>
        <h2 className='bg-white text-black rounded-full h-12 w-12 flex justify-center items-center'>{props.id}</h2>
        <div>
          <p className='text-lg leading-normal pb-6'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Provident excepturi tempore vel autem quidem deserunt.</p>
          <div className='gap-6 flex justify-between'>
            <button className='bg-blue-600 font-bold rounded-full px-7 py-2'>{props.tag}</button>
            <button className='bg-blue-600 font-bold rounded-full px-5 py-2'>i</button>
          </div>
        </div>

      </div>
    </div>
  )
}

export default card
