import React from "react";
import "./Albums.css";
import AlbumCover from "../AlbumCover/AlbumCover";

export default function Albums() {
    const albums = [
        { title: "Всё, что вокруг", year: 2012, cover: "/images/album1.jpg" },
        { title: "Я живой", year: 2013, cover: "/images/album2.jpg" }
    ];
    return (
        <section className="albums">
            <h2>Альбоми</h2>
            <div className="album-list">
                {albums.map((a, i) => <AlbumCover key={i} album={a} />)}
            </div>
        </section>
    );
}