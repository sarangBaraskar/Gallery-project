import React from 'react'

const Card = (props) => {
    return (
        <>
            <a href={props.url} target='_blank'>
                <div className='h-40 w-44 bg-white overflow-hidden rounded-xl'>
                    <img className="h-[90%] w-full object-cover" src={props.download_url} alt="" />

                </div>
                <h2 className='font-bold text-lg '>{props.author}</h2>
            </a>
        </>
    )
}

export default Card
