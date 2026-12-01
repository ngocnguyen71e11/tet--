
// Lấy nút chuyển đổi ngôn ngữ
const languageButton = document.getElementById("language-btn");

// Mặc định là tiếng Nga
let currentLanguage = "ru";

// Hàm cập nhật ngôn ngữ
function updateLanguage() {
    const elements = document.querySelectorAll("[data-vi]");

    elements.forEach(element => {
        element.textContent = element.getAttribute(`data-${currentLanguage}`);
    });

    // Hiển thị ngôn ngữ có thể chuyển sang
    languageButton.textContent = currentLanguage === "ru" ? "VI" : "RU";

    // Cập nhật ngôn ngữ của trang
    document.documentElement.lang = currentLanguage;
}

// Chuyển đổi ngôn ngữ khi click
function changeLanguage() {
    currentLanguage = currentLanguage === "ru" ? "vi" : "ru";
    updateLanguage();
}

languageButton.addEventListener("click", changeLanguage);

// Tự động hiển thị tiếng Nga ngay khi mở trang
updateLanguage();


// =========================
// FULLSCREEN IMAGE VIEWER
// =========================

const lightbox = document.getElementById("image-lightbox");
const lightboxImage = document.getElementById("lightbox-image");
const closeButton = document.getElementById("close-lightbox");

// Lấy tất cả ảnh trên website
const allImages = document.querySelectorAll("img");

// Click vào bất kỳ ảnh nào
allImages.forEach(image => {

    image.addEventListener("click", () => {

        lightboxImage.src = image.src;
        lightboxImage.alt = image.alt;

        lightbox.classList.add("active");

        document.body.style.overflow = "hidden";

    });

});

// Hàm đóng ảnh
function closeLightbox() {

    lightbox.classList.remove("active");

    document.body.style.overflow = "";

}

// Click nút X
closeButton.addEventListener("click", closeLightbox);

// Click vùng nền tối
lightbox.addEventListener("click", (event) => {

    if (event.target === lightbox) {
        closeLightbox();
    }

});

// Nhấn ESC để đóng
document.addEventListener("keydown", (event) => {

    if (event.key === "Escape") {
        closeLightbox();
    }

});
