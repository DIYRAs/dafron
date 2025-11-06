'use client'
import React, { Suspense, useEffect, useState } from 'react'
import PostContent from '../post-content'

const Home = () => {
  return (
    <div id='home'
      className='flex flex-col items-start justify-start w-full min-h-screen gap-10 py-10 bg-gray-100 px-14'>

      <section id='main-content'>
        {/* <Suspense fallback={'Loading...'}>
        </Suspense> */}
        <PostContent />
      </section>
    </div>
  )
}

export default Home