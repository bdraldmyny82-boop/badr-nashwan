window.onload = function () {

    // معرفة اسم الصفحة الحالية
    var currentPage = window.location.pathname.split('/').pop() || '1.html';

    // محتوى الرسالة
    var messageContent = '';
    var autoHide = false;

    // تحديد المحتوى حسب الصفحة
    if (currentPage === '1.html') {
        messageContent = `
            <h2>مستقبل الذكاء الاصطناعي أقرب مما تتخيل</h2>`;
        autoHide = true;

    } else if (currentPage === '2.html') {
        messageContent = `
            <h2>مرحبًا بكم في رحلة الذكاء الاصطناعي</h2>
            <p>
            سنأخذكم في جولة ممتعة لفهم كيف بدأ الذكاء الاصطناعي
            وكيف تطور ليغير العالم من حولنا.
            </p>`;
        autoHide = true;

    } else if (currentPage === '3.html') {
        messageContent = `
            <h2>استخدامات الذكاء الاصطناعي اليوم</h2>`;
        autoHide = true;

    } else if (currentPage === '4.html') {
        messageContent = `
            <h2>الإيجابيات </h2>`;
        autoHide = true;

    } else if (currentPage === '5.html') {
        messageContent = `
            <h2>ختام الرحلة – شكرًا لزيارتكم</h2>
            <p>
            نتمنى أن يكون الموقع قد أضاف لكم معرفة جديدة
            حول عالم الذكاء الاصطناعي ومستقبله.
            </p>
        `;
        autoHide = true;
    }

    // إنشاء الرسالة
    var messageDiv = document.createElement('div');
    messageDiv.innerHTML = messageContent;

    // ستايل فخم
    messageDiv.style.position = 'fixed';
    messageDiv.style.top = '10%';
    messageDiv.style.left = '50%';
    messageDiv.style.transform = 'translate(-50%, -50%) scale(0.8)';
    messageDiv.style.width = '85%';
    messageDiv.style.maxWidth = '720px';
    messageDiv.style.background = 'linear-gradient(135deg, #0f2027, #203a43, #2c5364)';
    messageDiv.style.color = '#fff';
    messageDiv.style.padding = '35px';
    messageDiv.style.borderRadius = '22px';
    messageDiv.style.boxShadow = '0 25px 60px rgba(0,0,0,0.6)';
    messageDiv.style.fontFamily = 'Tajawal, Arial, sans-serif';
    messageDiv.style.textAlign = 'center';
    messageDiv.style.lineHeight = '1.9';
    messageDiv.style.zIndex = '9999';
    messageDiv.style.opacity = '0';
    messageDiv.style.transition = 'all 0.9s ease';

    // تنسيق النص
    messageDiv.querySelectorAll('h2').forEach(h2 => {
        h2.style.fontSize = '26px';
        h2.style.marginBottom = '15px';
        h2.style.color = '#00eaff';
    });

    messageDiv.querySelectorAll('p').forEach(p => {
        p.style.fontSize = '18px';
        p.style.opacity = '0.92';
    });

    // زر إغلاق
    var closeBtn = document.createElement('span');
    closeBtn.innerHTML = '✖';
    closeBtn.style.position = 'absolute';
    closeBtn.style.top = '18px';
    closeBtn.style.right = '22px';
    closeBtn.style.cursor = 'pointer';
    closeBtn.style.fontSize = '20px';
    closeBtn.style.color = '#fff';

    closeBtn.onclick = function () {
        messageDiv.style.opacity = '0';
        messageDiv.style.transform = 'translate(-50%, -50%) scale(0.7)';
        setTimeout(() => messageDiv.remove(), 500);
    };

    messageDiv.appendChild(closeBtn);

    // إضافة للصفحة
    document.body.appendChild(messageDiv);

    // أنيميشن الظهور
    setTimeout(() => {
        messageDiv.style.opacity = '1';
        messageDiv.style.transform = 'translate(-50%, -50%) scale(1)';
    }, 100);

    // إخفاء تلقائي
    if (autoHide === true) {
        setTimeout(() => {
            messageDiv.style.opacity = '0';
            messageDiv.style.transform = 'translate(-50%, -50%) scale(0.7)';
            setTimeout(() => messageDiv.remove(), 600);
        }, 6000);
    }
};