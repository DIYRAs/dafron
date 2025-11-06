'use client'
import React, { useEffect, useState } from 'react'

const PostContent = () => {
    const text: string = `Lorem ipsum dolor sit amet consectetur adipisicing elit.
    Atque expedita accusamus quibusdam assumenda et, iure necessitatibus
    fugit ratione dicta dolorum tempore itaque vel deserunt voluptatem
    cupiditate dignissimos aliquid nisi possimus!
    Atque expedita accusamus quibusdam assumenda et, iure necessitatibus
    fugit ratione dicta dolorum tempore itaque vel deserunt voluptatem
    cupiditate dignissimos aliquid nisi possimus!
    Atque expedita accusamus quibusdam assumenda et, iure necessitatibus
    fugit ratione dicta dolorum tempore itaque vel deserunt voluptatem
    cupiditate dignissimos aliquid nisi possimus!
    Atque expedita accusamus quibusdam assumenda et, iure necessitatibus
    fugit ratione dicta dolorum tempore itaque vel deserunt voluptatem
    cupiditate dignissimos aliquid nisi possimus!
    Atque expedita accusamus quibusdam assumenda et, iure necessitatibus
    fugit ratione dicta dolorum tempore itaque vel deserunt voluptatem
    cupiditate dignissimos aliquid nisi possimus!
    Atque expedita accusamus quibusdam assumenda et, iure necessitatibus
    fugit ratione dicta dolorum tempore itaque vel deserunt voluptatem
    cupiditate dignissimos aliquid nisi possimus!
    Atque expedita accusamus quibusdam assumenda et, iure necessitatibus
    fugit ratione dicta dolorum tempore itaque vel deserunt voluptatem
    cupiditate dignissimos aliquid nisi possimus!
    Atque expedita accusamus quibusdam assumenda et, iure necessitatibus
    fugit ratione dicta dolorum tempore itaque vel deserunt voluptatem
    cupiditate dignissimos aliquid nisi possimus!`

    const [newText, setNewText] = useState<string[]>([])
    const [isShowMore, setIsShowMore] = useState(false)

    const letterFilter = (text: string) => {
        const textLength = text.replace(/\s/g, "").length

        if (textLength > 300) {
            const textCut = text.slice(0, 300)
            setNewText(prev => [...prev, textCut])
        }
    }

    const showText = () => {
        setIsShowMore(prev => !prev)
    }

    useEffect(() => {
        letterFilter(text)
    }, [])

    return (
        <div id={`post-user`}
            className='box-border flex flex-col px-5 py-3 rounded-lg shadow-lg max-w-6/12 gap-y-2 bg-slate-200'>
            <div className='flex items-end gap-5'>
                <h3 className='text-lg font-bold'>
                    Username
                </h3>
                <span className='font-mono text-[9px] font-light'>
                    11/06/2025
                </span>
            </div>

            <p className='leading-tight text-[15px] text-justify'>
                {isShowMore ? (
                    <>
                        {text} <span onClick={showText} className='text-[10px] text-blue-800 tracking-tighter cursor-pointer'>show less</span>
                    </>
                ) : (
                    <>
                        {newText}
                        <span onClick={showText} className='tracking-widest text-blue-800 cursor-pointer'>
                            ...
                        </span>
                    </>
                )}
            </p>
        </div>
    )
}

export default PostContent