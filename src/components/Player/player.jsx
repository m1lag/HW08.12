import React from "react";
import "./Player.css";

export default function Player() {
    return (
        <section className="player">
            <h2>Нервы - Муза</h2>
            <audio controls>
                <source src="/music/nervy-song.mp3" type="audio/mpeg" />
                Ваш браузер не підтримує аудіо.
            </audio>
        </section>
    );
}