const principal=document.getElementById("principal");
const rate=document.getElementById("rate");
const years=document.getElementById("years");
const months=document.getElementById("months");

const form=document.getElementById("fd-form")
form.addEventListener("submit",function(event){
    event.preventDefault();
    const principalamount=parseFloat(principal.value);
    const intrestrate=parseFloat(rate.value);
    const totalyears=parseInt(years.value);
    const totalmonths=parseInt(months.value);

    if(isNaN(principalamount) || isNaN(intrestrate) || isNaN(totalyears) || isNaN(totalmonths)){
        document.getElementById("error-message").textContent="please fill in principal,rate,years and months";
        return;
    }
    document.getElementById("error-message").textContent="";
    const Tenure=totalyears+(totalmonths/12);
    const interestEarned=principalamount*intrestrate*Tenure/100;
    const maturityAmount=principalamount+interestEarned;
    document.getElementById("interest-earned").textContent=interestEarned.toFixed(2);
    document.getElementById("maturity-amount").textContent=maturityAmount.toFixed(2);
});
