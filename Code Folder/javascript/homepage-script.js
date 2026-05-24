/*
  function that displays a welcome message (alert) when the homepage loads 
  دالة بتظهر رسالة ترحيب لما تحمل الصفحة
*/
window.onload = function () {
  alert("اهلا بك في منصة التعليم الالكتروني");
};12

/*
  Declare and initialize three variables of different data types, and print their values in the browser console
  عرف 3 متغيرات بعدين اطبع قيمتهم بالكونسول تبع الصفحة
*/
console.log("Variables and Data Types:")
var myName = "Arwa Hany Abo Zaida";
var myID = 220210902;
var isGraduate = false;

console.log("My Name:", myName, ",Data Type:", typeof (myName));
console.log("My ID:", myID, ",Data Type:", typeof (myID));
console.log("Am i Graduate?", isGraduate, ",Data Type:", typeof (isGraduate));

/*
  Declare an array containing at least 4 items, then use a loop to print each item in the array to the browser console
  اعمل مصفوفة وحط فيها 4 عناصر على الأقل, بعدين اطبع قيمها باستخدام لوب
*/
console.log("Arrays (Subjects):")
var subjects = ["Arabic", "Mathematics", "Sciences", "English"];
for (var i = 0; i < subjects.length; i++) {
  console.log("Item", (i + 1), ":", subjects[i]);
}

/*
  Perform basic arithmetic operations (+, -, *, /) using variables and display the results on the homepage
  اطبع العمليات الرياضية في الصفحة, انا هون عملت قسم كامل الهم ونسقته
*/
function showOperations() {
  var operationsSection = document.querySelector('.operations-continer');
  var buttonElement = document.querySelector('#arithmetic_operations-button');
  if (buttonElement.innerHTML === 'عرض العمليات الرياضية') {
    buttonElement.innerHTML = 'اخفاء العمليات الرياضية';
    var num1 = document.getElementById("num-1").value
    var num2 = document.getElementById("num-2").value

    var x = parseInt(num1);
    var y = parseInt(num2);
    if (Number.isNaN(x) || Number.isNaN(y)) {
      x = 0;
      y = 0;
    }
    operationsSection.innerHTML = '<ul><li><h3>عملية الجمع</h3><p> ' +
      x + ' + ' + y + '</br>' + (x + y) + '</p></li><li><h3>عملية الطرح</h3><p> ' +
      x + ' - ' + y + '</br>' + (x - y) + '</p></li><li><h3>عملية الضرب</h3><p> ' +
      x + ' × ' + y + '</br>' + (x * y) + '</p></li><li><h3>عملية القسمة</h3><p> ' +
      x + ' ÷ ' + y + '</br>' + (Math.round(x / y)) + '</p></li></ul>';
  } else if (buttonElement.innerHTML === 'اخفاء العمليات الرياضية') {
    buttonElement.innerHTML = 'عرض العمليات الرياضية';
    operationsSection.innerHTML =
      '<p>سيتم عرض العمليات الرياضية عند الضغط على الزر</p>'
      + '<input type="text" id="num-1" placeholder="الرقم الاول">' +
      '<input type="text" id="num-2" placeholder="الرقم الثاني"></br>';
  }
}

/*
  Use a loop to print the numbers from 1 to 10 on the console
  اطبع الارقام من 1 الى 10 باستخدام لوب على الكونسول للصفحة
*/
console.log("Loops (Print the numbers from 1 to 10):")
for (var i = 1; i <= 10; i++) {
  console.log(i);
}

/*
  Add a button to the homepage. When clicked, the button should change the background color of the page
  اعمل زر بيغير لون الصفحة
*/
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