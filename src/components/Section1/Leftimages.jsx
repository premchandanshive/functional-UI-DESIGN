import React from 'react'
import Cards from './Cardimg.jsx'

const Leftimages = (props) => {
  console.log(props.users);
  
  return (
    <div id='xyz' className=' overflow-x-auto p-4 rounded-3xl w-[1000px] flex gap-5'>
      {props.users.map(function(user, index){

        return <Cards key={index} id={index +1}  img={user.img} tag={user.tag} />

      })}
     

    </div>
  )
}

export default Leftimages
