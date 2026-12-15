import { useState } from "react"
import axios from "axios"
import * as XLSX from"xlsx"


function App() {
  const[msg,setmsg]=useState("")
  const[status,setstatus]=useState(false)
  const[emaillist,setemaillist]=useState([])
function handlemsg(evt){
  setmsg(evt.target.value)
 }
 function send(){
  setstatus(true)
axios.post("https://bulkmail-backend-zeta.vercel.app/sendmail",{msg:msg,emaillist:emaillist})
.then(function(data){
  if(data.data===true){
    alert("Email sent successfully")
    setstatus(false)
  }
  else{
    alert("Sorry email not sent")
  }
})
 }
 function handlefile(evt){
  const file =evt.target.files[0]
    console.log(file)
    const reader = new FileReader();
    reader.onload = function(e){
        const data = e.target.result;
        const workbook = XLSX.read(data,{type:'binary'})
        const sheetname = workbook.SheetNames[0]
        const worksheet = workbook.Sheets[sheetname]
        const emaillist = XLSX.utils.sheet_to_json(worksheet,{header:'A'})
        const totalemaillist = emaillist.map(function(item){return item.A})
        setemaillist(totalemaillist)
    }
    reader.readAsBinaryString(file)

 }
 
  return (<div><div className="bg-green-900 text-white text-center ">
    <h1 className="p-2 font-medium text-2xl">Bulk Email  </h1></div>
    <div className="bg-green-700 text-white text-center ">
    <p className="p-2 font-medium">We can help you in sending in multiple emails at once.</p></div>
    <div className="bg-green-600 text-white text-center ">
    <p className="p-2 font-medium">Drag and Drop</p></div>
    <div className="bg-green-500 flex flex-col items-center text-black px-5 py-3"><textarea onChange={handlemsg} value={msg} className="w-[60%] h-40 py-2 px-2 outline-none border border-black rounded-md" placeholder="Enter your message...."></textarea>
    <div><input type="file" className="px-3 py-5 mt-3" onChange={handlefile}></input>
    </div>
    <p className="text-center">Total emails in the file:{emaillist.length}</p>
    <button onClick={send} className="bg-green-950 text-white px-3 font-medium mt-4 mb-4 rounded-md hover:bg-green-700 hover:scale-110 transition duration-300">{status?"sending...":"send"}</button>
    </div>
    <div className="bg-green-400 text-white p-8">
    </div>
    <div className="bg-green-300 text-white p-8">
    </div>
    
    </div>)
}
export default App