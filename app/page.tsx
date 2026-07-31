"use client";

import { useState } from "react";

export default function Home() {
  const [form, setForm] = useState({
    name: "",
    phone: "",
    address: "",
    comment: "",
  });

  async function sendRequest() {
    const res = await fetch("/api/requests", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(form),
    });

    if (res.ok) {
      alert("✅ Заявка успешно отправлена!");

      setForm({
        name: "",
        phone: "",
        address: "",
        comment: "",
      });
    } else {
      alert("❌ Ошибка при отправке");
    }
  }

  return (
    <main
      style={{
        maxWidth: 700,
        margin: "50px auto",
        display: "flex",
        flexDirection: "column",
        gap: 15,
      }}
    >
      <h1>🚛 Green Country CRM</h1>

      <input
        placeholder="Имя клиента"
        value={form.name}
        onChange={(e) =>
          setForm({ ...form, name: e.target.value })
        }
      />

      <input
        placeholder="Телефон"
        value={form.phone}
        onChange={(e) =>
          setForm({ ...form, phone: e.target.value })
        }
      />

      <input
        placeholder="Адрес"
        value={form.address}
        onChange={(e) =>
          setForm({ ...form, address: e.target.value })
        }
      />

      <textarea
        placeholder="Комментарий"
        value={form.comment}
        onChange={(e) =>
          setForm({ ...form, comment: e.target.value })
        }
      />

      <button onClick={sendRequest}>
        Отправить заявку
      </button>
    </main>
  );
}