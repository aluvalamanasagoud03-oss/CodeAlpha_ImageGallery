
const images = document.querySelectorAll(".gallery img");
const filterButtons = document.querySelectorAll(".filter-btn");

const lightbox = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightbox-img");
const closeBtn = document.getElementById("close");
const prevBtn = document.getElementById("prev");
const nextBtn = document.getElementById("next");

let currentIndex = 0;
let visibleImages = Array.from(images);

// Open an image when clicked
images.forEach(function(image) {
    image.addEventListener("click", function() {
        visibleImages = Array.from(images).filter(function(img) {
            return img.style.display !== "none";
        });

        currentIndex = visibleImages.indexOf(image);
        showImage();
    });
});

// Display the selected image
function showImage() {
    lightbox.style.display = "flex";
    lightboxImg.src = visibleImages[currentIndex].src;
}

// Close the image
closeBtn.addEventListener("click", function() {
    lightbox.style.display = "none";
});

// Previous image
prevBtn.addEventListener("click", function() {
    currentIndex--;

    if (currentIndex < 0) {
        currentIndex = visibleImages.length - 1;
    }

    showImage();
});

// Next image
nextBtn.addEventListener("click", function() {
    currentIndex++;

    if (currentIndex >= visibleImages.length) {
        currentIndex = 0;
    }

    showImage();
});

// Filter images
filterButtons.forEach(function(button) {
    button.addEventListener("click", function() {
        const selectedCategory = button.dataset.filter;

        images.forEach(function(image) {
            if (
                selectedCategory === "all" ||
                image.dataset.category === selectedCategory
            ) {
                image.style.display = "";
            } else {
                image.style.display = "none";
            }
        });

        filterButtons.forEach(function(btn) {
            btn.classList.remove("active");
        });

        button.classList.add("active");
    });
});

// Keyboard controls
document.addEventListener("keydown", function(event) {
    if (lightbox.style.display === "flex") {
        if (event.key === "Escape") {
            lightbox.style.display = "none";
        }

        if (event.key === "ArrowRight") {
            nextBtn.click();
        }

        if (event.key === "ArrowLeft") {
            prevBtn.click();
        }
    }
});
