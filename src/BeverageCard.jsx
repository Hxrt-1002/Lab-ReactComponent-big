import React from 'react'

const BeverageCard = (props) => {
    return (
        <>
            <div className="beverage-card">
                <img src={`/images/${props.image}`} alt={props.name} />
                <h2 className="card-title mt-3">{props.name}</h2>
                <p className="card-description mt-2">{props.description}</p>
                <h4 className="card-price">{props.price}</h4>
            </div>
            <hr className='mt-4'/>
        </>
    )
}

export default BeverageCard