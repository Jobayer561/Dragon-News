import React from 'react'
import Marquee from 'react-fast-marquee'

const LatestNews = () => {
  return (
    <div className="flex items-center gap-5 bg-base-200 p-3 rounded">
      <p className="text-base-100 bg-secondary btn">Latest</p>
      <Marquee className='flex gap-5' pauseOnHover={true} speed={100} >
        <p className="font-bold" >
          Lorem, ipsum dolor sit amet consectetur adipisicing elit. Expedita
          aliquam sapiente, odit illo officiis ipsa cum recusandae ducimus qui
       
        </p>
        <p className="font-bold" >
          Lorem, ipsum dolor sit amet consectetur adipisicing elit. Expedita
          aliquam sapiente, odit illo officiis ipsa cum recusandae ducimus qui
          voluptas explicabo,
        </p>
        <p className="font-bold" >
          Lorem, ipsum dolor sit amet consectetur adipisicing elit. Expedita
          aliquam sapiente, odit illo officiis ipsa cum recusandae ducimus qui
          voluptas explicabo, soluta ab molestias error, perferendis veniam
          consectetur accusamus ratione.
        </p>
      </Marquee>
    </div>
  );
}

export default LatestNews