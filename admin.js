


async function fetchData()
{

  let res=  await fetch("https://login-portal-api.onrender.com/student");
    try{
       if(!res.ok)
       {
       throw new error("something went wrong") 
       }
     
    let data=await res.json();
   showData(data);
    }

    catch(error)
    {
       console.log(error.message);
    }
    

}


async function showData(data)
{
let container=document.getElementById("container");
let item=document.createElement("div");
item.innerHTML=data.map((student)=>
{
  return `
  <p>Id:${student.id}</p>
  <p>name:${student.name}</p>
  <p>Image:${student.image}</p>
  <button id="deleteData${student.id}">Delete</button>
  <button id="editData${student.id}">Edit</button>
  `
 
}).join(" ")
 container.appendChild(item)


 data.forEach(student => {
    

    let delbtn=document.getElementById(`deleteData${student.id}`);
    let editbtn=document.getElementById(`editData${student.id}`);
    delbtn.onclick=()=>
    {
       deleteData(student.id);
    }

    editbtn.ondblclick=() =>
    {
        editData(student.id);
    }
});

} 


async function deleteData(id)
{
   let res= await fetch(`https://login-portal-api.onrender.com/student/${id}`,{"method":"DELETE"})

    try {
        if(!res.ok)
        {
            throw new error("Something went wrong ......");
        }
        alert("data deleted successfully")



    } catch (error) {
       console.log(error.message);  
    } 
}

async function editData(id)
 {
      let studentId=document.getElementById("id");
      let studentName=document.getElementById("name");
      let image=document.getElementById("image");

     let res= await fetch(`https://login-portal-api.onrender.com/student/${id}`)
      try {
        if(!res.ok)
        {
            throw new Error("Data not getting into input fields......")
        }
        alert("data entered successfully");
        let data=await res.json();
       studentId.value=data.id;
       studentName.value=data.name;
       image.value=data.image;
      } 
      catch (error) {
        console.log(error.message);
      }
    }


  async function saveData()
  {

    studentId=document.getElementById("id").value;
    studentName=document.getElementById("name").value;
    image=document.getElementById("image").value;
  

    let  obj=
    {
     "name":studentName,
      "image":image,
     
    }

    let stMethod= studentId? "PUT":"POST";
    let URL=studentId?`https://login-portal-api.onrender.com/student/${studentId}`:
  "https://login-portal-api.onrender.com/student";
   let res= await fetch(URL,
        {
        "method":stMethod,
        "headers":{
              "content-type":"application/json"
        },
          "body":JSON.stringify(obj)
    });
  
    try {
        if(!res.ok)
        {
            throw new error("Data is not Updated.........")
        }
     alert("data is updated successfully");


    } catch (error) {
        console.log(error.message);
        
    }

  }
   







document.addEventListener("DOMContentLoaded",fetchData)