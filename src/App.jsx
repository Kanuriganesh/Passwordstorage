import React,{useState} from 'react'  
import { v4 as uuidv4 } from "uuid"; 
import PasswordListItems from './PasswordListItems';
import "./index.css"
const App = () => { 
  const [passwordsList,setPasswordList] = useState([])    
  const [showPasswords , setShowPasswords] = useState(false)   
  const [duplicatedList , setDuplicatedList] = useState(passwordsList)
  const formSubimmison=(e)=>{
     e.preventDefault()
     //console.log("from subimteed")  
     const formData = new FormData(e.target)
     const website = formData.get("website"); 
    // console.log(website)
    const username = formData.get("username"); 
    //console.log(username)
    const password = formData.get("password"); 
    if(website !== undefined &&  username !== undefined && password !== undefined){
        const new_obj = { 
             id: uuidv4(),
            website:website , 
            username:username, 
            password:password , 
            isPasswordShow :false
        }  
        console.log(new_obj)
        setPasswordList([...passwordsList,  new_obj])    
      setDuplicatedList([...duplicatedList , new_obj])
    }   
   e.target.reset()
  }   
  const deleteThePasswordItem =(id)=>{
      const filteredListItems = passwordsList.filter(eachItem => eachItem?.id !== id)   
      setPasswordList(filteredListItems)
  } 
  const searchThePasswordItems=(e)=>{
      const filteredPasswordItems = passwordsList.filter(each => each.website.toLowerCase().includes(e.target.value.toLowerCase()))   
      setDuplicatedList(filteredPasswordItems)
  }
  console.log(passwordsList,showPasswords , duplicatedList)
  return (
     <div>
         <header>
            <img className='passwordManager' src="https://assets.ccbp.in/frontend/react-js/password-manager-logo-img.png" alt="passwordMangeIcon"/>
         </header> 
         <main>
            <form onSubmit={formSubimmison}>
                 <h1 className='passwordHeading'>Add New Password</h1>
                 <div className='inputContainer'>  
                    <img className='iconImage' alt="website" src="https://assets.ccbp.in/frontend/react-js/password-manager-website-img.png"/>
                    <input name="website" placeholder='Enter Website' type="text"/>
                 </div> 
                 <div className='inputContainer'> 
                      <img className='iconImage'  alt="website" src="https://assets.ccbp.in/frontend/react-js/password-manager-username-img.png"/>
                    <input name="username" placeholder='Enter Username' type="text"/>
                 </div> 
                 <div className='inputContainer'>
                      <img className='iconImage' alt="website" src="https://assets.ccbp.in/frontend/react-js/password-manager-password-img.png"/>
                    <input  name="password" placeholder='Enter Password' type="password"/>
                 </div>  
                 <button>Add</button>
            </form> 
            <img className='passwordImage' alt='password manager' src="https://assets.ccbp.in/frontend/react-js/password-manager-sm-img.png"/>
         </main>   
         <footer>
              <div className='footerHeaderContainer'>
                <h1 className='passwordCount'>Your Passwords {passwordsList.length}</h1>    
                 <div className='inputContainer'>  
                    <img className='iconImage' alt="search" src="https://assets.ccbp.in/frontend/react-js/password-manager-search-img.png"/>
                    <input onChange={(e)=>searchThePasswordItems(e)} name="website" placeholder='Search' type="search"/>
                 </div> 
              </div>  
              <div>
                  <input onChange={(e)=>setShowPasswords(e.target.checked)} type='checkbox'/> 
                  <label>Show Passwords</label>
              </div> 
              <ul>
                  {
                 duplicatedList.length > 0 && 
                    duplicatedList.map(eachItem =>{
                       return <PasswordListItems  showPasswords={showPasswords} deleteThePasswordItem={deleteThePasswordItem} key={eachItem?.id} eachItem={eachItem}/>
                    })
              }
              </ul>
         </footer>
     </div>
  )
}
export default App