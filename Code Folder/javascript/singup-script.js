/*
    هون بيسأل المستخدم عن عمره وبيظهرله رسالة حسب عمره
*/
var age = prompt("كم عمرك؟");
if (age >= 18) {
    alert("You are eligible to sign up. \n يمكنك التسجيل في الموقع");
} else {
    alert("You must be at least 18 years old to sign up.\n يجب ان تكون 18 سنة على الاقل للتسجيل.");
}

/*
    On the signup page, ensure that the email field is not empty before form submission. 
    If the email is empty, show an alert asking the user to fill the email field
    دالة بتتحقق من اذا كان بيانات البريد المدخلة فاضية ولا لأ
    اذا فاضية يظهر رسالة انو لازم يدخل قيمة
*/
function isValid() {
    var email = document.getElementById("email").value.trim();
    if (email === "") {
        alert("من فضلك ادخل بريدك الالكتروني");
        return false;
    }
    return true;
}

/*
    دالة اضافية للتأكد ان كلمة المرور المدخلة مطابقة للأولى
*/
function passwordisValid() {
    var password = document.getElementById("password").value.trim();
    var confirm_password = document.getElementById("confirm_password").value.trim();
    if (password != confirm_password) {
        alert("من فضلك ادخل كلمة مرور مطابقة");
        return false;
    }
    return true;
}

//زر بيغير لون الصفحة للوضع الليلي
function changeColor() {
    document.body.classList.toggle('dark-mode');

    var darkButton = document.querySelector('#dark_mode-button');
    if (darkButton.innerHTML === 'الوضع الليلي') {
        darkButton.innerHTML = 'الوضع العادي';
    } else {
        darkButton.innerHTML = 'الوضع الليلي'
    }
}

//دالة بتطلع لأول الصفحة لما نضغط على الزر
function goToTop() {
    window.scrollTo({ top: 0, behavior: "smooth" });
}