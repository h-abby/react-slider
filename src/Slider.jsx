import React,{useState} from 'react'
import "./Slider.css";
import arrow from "./assets/arrow.png";

export default function Slider() {
    const [translate, setTranslste] = useState(0);

    const itemsList = [
        {
            id: 1,
            title: 'item-1'
        },
        {
            id: 2,
            title: 'item-2'
        },
        {
            id: 3,
            title: 'item-3'
        },
        {
            id: 4,
            title: 'item-4'
        },
       
    ];
  
  return (
    <div className='works'>
    
      <div className='slider'  style={{transform: `translateX(-${translate * 100}vw)`}}>
          {itemsList.map((item)=> {
              const {id, title} =item;
  
           return <div className={`container `} key={id}  >
                    <div className='item' >
                        {title}
                    </div>
                  </div>
          
          })}
      </div>
  
          <img src={arrow} 
          alt=''
          className='right arrow' 
          onClick={()=> setTranslste(translate < itemsList.length - 1 ? translate + 1 : 0)}/>
          <img src={arrow} alt='' 
          className='left arrow' 
          onClick={()=> setTranslste(translate > 0 ? translate - 1 : (itemsList.length - 1))}/>
    </div>
  )
}
