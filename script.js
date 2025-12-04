// گرفتن ورودی از تکست‌باکس با id مشخص
let inputbox = document.getElementById('inputBox');

// انتخاب تمام دکمه‌های صفحه‌کلید ماشین‌حساب
let buttons = document.querySelectorAll('button');

// متغیری برای نگه‌داری رشته‌ی ورودی فعلی
let string = '';

// حلقه برای افزودن رویداد کلیک روی هر دکمه
buttons.forEach(element => {
    element.addEventListener('click', (b) => {

        // اگر روی دکمه "=" کلیک شود، عبارت فعلی eval شده و نتیجه نمایش داده می‌شود
        if (b.target.innerText == '=') {
            string = String(eval(string));   // محاسبه مقدار رشته
            inputbox.value = string;         // نمایش نتیجه
        }

        // اگر روی دکمه "AC" کلیک شود، کل مقدار پاک می‌شود
        else if (b.target.innerText == 'AC') {
            string = '';                     // ریست کردن مقدار
            inputbox.value = string;         // خالی کردن نمایشگر
        }

        // اگر روی دکمه ± کلیک شود، علامت مقدار فعلی برعکس می‌شود
        else if (b.target.id == 'plusMinus') {
            string = String(-eval(string));  // تبدیل به مقدار منفی یا مثبت
            inputbox.value = string;         // نمایش مقدار جدید
        }

        // در بقیه حالات، مقدار دکمه به رشته اضافه می‌شود (اعداد یا عملگرها)
        else {
            string += b.target.innerText;    // اضافه کردن کاراکتر جدید
            inputbox.value = string;         // بروزرسانی نمایشگر
        }
    });
});
