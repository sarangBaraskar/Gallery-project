import React from 'react'

const Card = ({elem}) => {
    return (
        <>
            <a href={elem.url} target='_blank'>
                <div className='h-40 w-44 bg-white overflow-hidden rounded-xl'>
                    <img className="h-[90%] w-full object-cover" src={elem.download_url} alt="" />

                </div>
                <h2 className='font-bold text-lg '>{elem.author}</h2>
            </a>
        </>
    )
}

export default Card
