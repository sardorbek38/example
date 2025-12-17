const Card = ({ item, index }) => {
    console.log(item);

    return (
        <div className='card_ikkinchi'>
            <img src={item?.img} alt="" />
            <p>{item?.title}</p>
            <p>{item?.price}$ -<span> {item?.price_all}$</span></p>
            <div className="position">
                {
                    item?.sale &&
                    <p style={{ background: 'green' }}>sale</p>

                }
                {
                    item?.new &&
                    <p style={{ background: 'pink' }}>new</p>

                }
            </div>
        </div>
    )
}

export default Card
