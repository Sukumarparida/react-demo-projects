import Item from './item.jsx';
function Fooditems({items}) { // destructuring props to get items
    return(
        <ul className='list-group'>
            {items.map((fooditem,index)=>( // iterating over items array using map
                <Item key={index} fooditem={fooditem}/>     // passing each fooditem as prop to Item component
            ))}
        </ul>
    )
}
export default Fooditems;