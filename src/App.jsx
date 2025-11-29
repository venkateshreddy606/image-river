import { useState } from 'react'
import "./App.css"
import image_1 from "./assets/image_1.jpeg"
import image_2 from "./assets/image_2.jpeg"
import image_3 from "./assets/image_3.jpeg"
import image_4 from "./assets/image_4.jpeg"
import image_5 from "./assets/image_5.jpeg"
import image_6 from "./assets/image_6.jpeg"
import image_7 from "./assets/image_7.jpeg"
import image_8 from "./assets/image_8.jpeg"
import image_9 from "./assets/image_9.jpeg"





function App() {
  const [selectedImage,setSelectedImage] = useState(null)

 
  return (
    <>
      <div className='main'>
        <div className='box'>
          <div className='image'>
            {selectedImage && <img src={selectedImage} alt="" className='big-box' />}
            
           </div>
          
        </div>
        <div  onClick={()=>setSelectedImage(img)} className='box2'>
           <img src={image_1} onClick={()=>setSelectedImage(image_1)} alt=""/>
           <img src={image_2} onClick={()=>setSelectedImage(image_2)} alt=""/>
           <img src={image_3} onClick={()=>setSelectedImage(image_3)} alt=""/>
           <img src={image_4} onClick={()=>setSelectedImage(image_4)} alt=""/>
           <img src={image_5} onClick={()=>setSelectedImage(image_5)} alt=""/>
           <img src={image_6} onClick={()=>setSelectedImage(image_6)}alt=""/>
           <img src={image_7} onClick={()=>setSelectedImage(image_7)}alt=""/>
           <img src={image_8} onClick={()=>setSelectedImage(image_8)}alt=""/>
           <img src={image_9} onClick={()=>setSelectedImage(image_9)}alt=""/>
        </div>
        
      </div>
      
    </>
    
  )
}

export default App
