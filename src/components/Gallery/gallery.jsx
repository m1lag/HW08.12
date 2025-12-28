import React from "react";
import "./Gallery.css";

export default function Gallery() {
    const photos = ["/images/gallery1.jpg", "/images/gallery2.jpg"];
    return (
        <section className="gallery">
            <h2>Галерея</h2>
            <div className="gallery-grid">
                {photos.map((p, i) => <img key={i} src={p} alt={`Фото ${i+1}`} />)}
            </div>
        </section>
    );
}