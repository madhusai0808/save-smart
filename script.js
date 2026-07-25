let total = 0;

let saved = 0;

function addExpense() {

let title = document.getElementById("title").value;
let amount = parseFloat(document.getElementById("amount").value);
let category = document.getElementById("category").value;

if(title=="" || isNaN(amount) || amount<=0){
alert("Please enter valid details");
return;
}

total = total + amount;

document.getElementById("total").innerHTML="₹"+total;
document.getElementById("week").innerHTML="₹"+(total*7);
document.getElementById("month").innerHTML="₹"+(total*30);
document.getElementById("year").innerHTML="₹"+(total*365);

let message="";

if(category=="Junk Food"){
message="🍔 If you spend ₹"+amount+" every day on junk food, you'll spend ₹"+(amount*365)+" in one year. Think before you spend!";
}
else if(category=="Shopping"){
message="🛍 Saving ₹"+amount+" every day gives you ₹"+(amount*365)+" in one year.";
}
else if(category=="Travel"){
message="🚗 Reduce unnecessary travel and you could save ₹"+(amount*365)+" every year.";
}
else if(category=="Entertainment"){
message="🎬 Entertainment is good, but balance is better. Saving this daily becomes ₹"+(amount*365)+" yearly.";
}
else{
message="💰 Every rupee saved today builds a better tomorrow.";
}

document.getElementById("message").innerHTML=message;

let li=document.createElement("li");

li.innerHTML=`
<div>
<b>${title}</b><br>
${category} - ₹${amount}
</div>

<button class="delete">Delete</button>
`;

li.querySelector("button").onclick=function(){

saved = saved + amount;
document.getElementById("saved").innerHTML = "₹" + saved;

total = total - amount;

document.getElementById("total").innerHTML="₹"+total;
document.getElementById("week").innerHTML="₹"+(total*7);
document.getElementById("month").innerHTML="₹"+(total*30);
document.getElementById("year").innerHTML="₹"+(total*365);

li.remove();

};

document.getElementById("history").appendChild(li);

document.getElementById("title").value="";
document.getElementById("amount").value="";
}
function checkGoal(){

let goal=document.getElementById("goalAmount").value;

if(goal==""){
alert("Enter your savings goal");
return;
}

let remain=goal-total;

if(remain<=0){

document.getElementById("goalMessage").innerHTML=
"🎉 Congratulations! You have achieved your goal.";

}
else{

document.getElementById("goalMessage").innerHTML=
"💰 Save ₹"+remain+" more to achieve your goal.";

}

}