// import React from 'react'
// interface ListProps{
//     items: string[];
// }

const ItemList = () => {
    const fruit = ['apple', 'mango', 'banan', 'cherry']
    fruit[0]='kiwi'
    return (
      <>
            <div className="border border-primary b">
                <h1>Fruit List</h1>
                <ul>
                    {fruit.map((item,index) => (
                       <li key={index}>{item}</li>
                   ))}
                    
                </ul>
            </div> 
            {/* <div className="border border-danger t">
                <h1>render the list using props</h1>
                <ul>
                    {items.map((item, index) => (
                        <li key={index}>{item}</li>
                    ))}
                </ul>
            </div> */}
      </>
  )
}
``
export default ItemList