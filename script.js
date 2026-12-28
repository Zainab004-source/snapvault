
async function loadGallery() {
    const gallery = document.getElementById("gallery");

    try {
        const response = await fetch("photos.json");

        if (!response.ok) {
            throw new Error("Could not load photos.");
        }

        const photos = await response.json();

        gallery.innerHTML = "";

        photos.forEach(photo => {
            const img = document.createElement("img");

            img.src = photo.url;
            img.alt = photo.name;

            gallery.appendChild(img);
        });

    } catch (error) {
        gallery.innerHTML = "<p>Unable to load photos. Please try again later.</p>";
        console.error(error);
    }
}

loadGallery();
