import React from "react";
import "./Members.css";

export default function Members() {
    const members = ["Євген Мільковський", "Роман Булахов", "Олексій Бочкарьов", "Дмитро Клочков"];
    return (
        <section className="members">
            <h2>Учасники</h2>
            <ul>
                {members.map((m, i) => <li key={i}>{m}</li>)}
            </ul>
        </section>
    );
}