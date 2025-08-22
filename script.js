const displaydata=(data)=>{
    const display=document.getElementById("val")
    display.value+=data
}
const allclear=()=>{  
const ac=document.getElementById('val')
ac.value=""
 ac.placeholder=0
}
const re=()=>{
    const ac=document.getElementById('val')
    ac.value=ac.value.slice(0,-1)
}
const result=()=>{
    const re=document.getElementById('val')
    try {
        re.value=eval(re.value)
    } catch (error) {
        re.value=""
        re.placeholder="invalid statement"
    }
    finally{
        console.log("inside finally :task completed");
        
    }
    
}