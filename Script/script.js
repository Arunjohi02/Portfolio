let user_first_Name = document.getElementById("user-f-name");
let user_Last_Name = document.getElementById("user-l-name");
let user_Email = document.getElementById("user-email");
let user_Subject = document.getElementById("user-subject");
let user_Custom_Messege = document.getElementById("user-messege");
let btn = document.getElementById("btn");
let DataBase=[];
btn.style.border='1px solid black'

const Sub = () => {
    let FullName=user_first_Name.value + " "+user_Last_Name.value;
   
    let Array=[
        {
            UserName:FullName,
            Email:user_Email.value,
            Subject:user_Subject.value,
            Messege:user_Custom_Messege.value
        }
    ]
    
    DataBase.push(Array)
    console.log(DataBase);
    
};