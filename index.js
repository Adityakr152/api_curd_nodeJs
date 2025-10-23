const express=require("express");
const app=express();
app.use(express.json());

const hospitalList=[];

app.get("/hospital",(req,res)=>{
    res.status(200).json(hospitalList);

});

app.post("/hospital",(req,res)=>{
    const name=req.body.hospitalName;
    const address=req.body.hospitalAddress;
    const contact=req.body.hospitalContact;
    const department=req.body.departmentName;
    const allData={nameKey:name,addressKey:address,contactKey:contact,departmentKey:department,idKey:hospitalList.length+1}

     hospitalList.push(allData);
     res.status(201).json(allData);
});

app.put("/hospital/:id",(req,res)=>{
   const name=req.body.hospitalName;
    const address=req.body.hospitalAddress;
    const contact=req.body.hospitalContact;
    const department=req.body.departmentName;
    const id=req.params.id;
    const allData={nameKey:name,addressKey:address,contactKey:contact,departmentKey:department,idKey:id}

    const hospitalIndex=hospitalList.findIndex(e=>e.idKey==id);
    hospitalList[hospitalIndex]=allData;
    res.status(200).json(allData);

});

app.delete("/hospital/:id",(req,res)=>{
    const id=req.params.id;
    const hospitalIndex=hospitalList.findIndex(e=>e.idKey==id);
    hospitalList.splice(hospitalIndex,2);
    res.status(200).json(id); 
})

app.listen(3000,()=>{
    console.log("sever is runing on port 3000");
});