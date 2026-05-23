import React from 'react'
import Righttext from './righttext'
import Leftimages from './Leftimages'

const center = (props) => {
  return (
    <div className=' flex justify-between p-10 h-[94vh]'>
      <Righttext users={props.users}/>
      <Leftimages users= {props.users} />
    </div>
  )
}

export default center
