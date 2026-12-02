function calculatePrice(){
 var meal=document.getElementById("meal").value,qty=Number(document.getElementById("quantity").value);
 if(meal===""||qty<=0)window.alert("يرجى اختيار صنف وكتابة كمية صحيحة موجبة.");
 else window.alert("إجمالي الطلب: "+Number(meal)*qty+" ريال");
 return false;
}
function validateDelivery(){
 var n=document.getElementById("customerName").value,p=document.getElementById("password").value,m=document.getElementById("deliveryMeal").value,a=document.getElementById("address").value;
 if(n===""||p===""||m===""||a==="")window.alert("يرجى تعبئة جميع الحقول واختيار وجبة فعلية.");
 else window.alert("اكتملت بيانات طلب التوصيل التجريبي");
 return false;
}