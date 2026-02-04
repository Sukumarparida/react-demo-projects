const Item =({fooditem})=>{ // destructuring props to get fooditem
    return(
        <li className='list-group-item'>{fooditem}</li> // displaying fooditem prop
    )
}

export default Item;