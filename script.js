
const galleryImages = document.querySelectorAll(".gallery-image");
const lightboxImage = document.getElementById("lightboxImage");

galleryImages.forEach(function (image) {
    image.addEventListener("click", function () {
        lightboxImage.src = image.src;

        const imageModal = new bootstrap.Modal(
            document.getElementById("imageModal")
        );

        imageModal.show();
    });
});
