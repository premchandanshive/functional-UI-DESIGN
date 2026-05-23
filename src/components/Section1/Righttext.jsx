import React from 'react'

const righttext = (props) => {
  console.log(props.user);

  return (
    <div className=' text-black w-[400px] flex flex-col justify-between'>
      <div className="herotext text-black p-6 ">
        <h1 className='font-bold text-5xl p-6 text-black '>prospective costomer segmentation</h1>
        <h4 className=' p-6 t'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Et sed nostrum libero soluta, ad ullam doloremque officiis excepturi quidem quisquam!</h4>
      </div>
      <div className="icon">
        <svg width={45} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512">
          <path
            d="M352 176V96c0-17.7-14.3-32-32-32H128c-35.3 0-64 28.7-64 64v192c0 35.3 28.7 64 64 64h192c35.3 0 64-28.7 64-64v-64"
            fill="none"
            stroke="black"
            stroke-width="32"
            stroke-linecap="round"
            stroke-linejoin="round"
          />
          <path
            d="M256 256c0-70.7 57.3-128 128-128h64"
            fill="none"
            stroke="black"
            stroke-width="48"
            stroke-linecap="round"
            stroke-linejoin="round"
          />
          <path
            d="M384 64l128 128-128 128"
            fill="none"
            stroke="black"
            stroke-width="48"
            stroke-linecap="round"
            stroke-linejoin="round"
          />
        </svg>
      </div>
    </div>
  )
}

export default righttext
