import React from 'react'
import Section1 from './components/Section1/Page1'
import Section2 from './components/Section2/Page2'

const App = () => {



  const users = [

    {
      img: 'https://i.pinimg.com/736x/7a/ea/08/7aea08c5323513c0a4c28ff5cb4d5d14.jpg',
      intro: '',
      tag: 'satisfied',
    },
    {
      img: 'https://i.pinimg.com/1200x/9d/f4/b8/9df4b87d1010a38a19a0234f99235029.jpg',
      intro: '',
      tag: 'underserved',
    },
    {
      img: 'https://i.pinimg.com/736x/3f/58/60/3f58607b8b46ababef647c1d232be578.jpg',
      intro: '',
      tag: 'unique',
    },
    {
      img: 'https://i.pinimg.com/736x/c4/d8/f8/c4d8f8f64e1f00a5ca02253f5ecc27d0.jpg',
      intro: '',
      tag: 'satisfied',
    },
    {
      img: 'https://i.pinimg.com/736x/bf/6f/ae/bf6fae56b12baa3a4354f1a62f732f3f.jpg',
      intro: '',
      tag: 'underserved',
    },
  ]

  return (
    <div>
      <Section1 users={users} />
      <Section2 />
    </div>
  )
}

export default App
