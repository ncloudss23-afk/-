
// ننتظر تحميل الصفحة بالكامل
window.onload = function() {
    const viewer = document.getElementById("fullScreenViewer");
    const imgDisplay = document.getElementById("imgDisplay");
    const caption = document.getElementById("viewerCaption");
    const closeBtn = document.querySelector(".close-viewer");
    
    // نختار كل الصور الموجودة داخل المعرض
    const allGalleryImages = document.querySelectorAll('.gallery-item img');

    console.log("عدد الصور التي تم العثور عليها:", allGalleryImages.length);

    allGalleryImages.forEach(img => {
        img.onclick = function() {
            console.log("تم النقر على صورة:", this.src);
            viewer.style.display = "flex"; // نستخدم flex للتوسط
            imgDisplay.src = this.src;
            
            // محاولة جلب العنوان
            const titleElement = this.closest('.gallery-item').querySelector('h3');
            if (titleElement) {
                caption.innerHTML = titleElement.innerText;
            }
        };
    });

    // إغلاق النافذة
    closeBtn.onclick = function() {
        viewer.style.display = "none";
    };

    // إغلاق عند النقر في الخارج
    viewer.onclick = function(event) {
        if (event.target === viewer || event.target === closeBtn) {
            viewer.style.display = "none";
        }
    };
};