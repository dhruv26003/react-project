
import { Trash } from 'lucide-react'

const Backerycard = (props) => {
    return (
        <div className="card">
            <div className='postion'>
                <img src={props.photo} alt="" className='item-img' />
                <div className="card-content">
                    <div className="top-row">
                        <h3>{props.name}</h3>
                        <span className='stock in-stock'>{props.stock}</span>
                    </div >
                    <p className="desc">{props.ingredients} </p>
                    <div className="bottom-row">
                        <span className="price">{props.price}</span>
                        <button className="delete-btn">
                            <i className="fa-solid fa-trash"><Trash /></i>
                        </button>
                    </div>
                </div >

            </div>
        </div >
    )
}

export default Backerycard
