// Dark Mode Function
//دالة مشان تفعل الوضع الليلي لما نضغط على الزر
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
