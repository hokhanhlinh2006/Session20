import React, { useState } from "react";

function UserProfile() {
  // State để lưu tên và email
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  // Hàm xử lý khi submit form
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault(); // Ngăn reload trang
    setSubmitted(true);
  };

  return (
    <div style={{ maxWidth: "400px", margin: "20px auto", fontFamily: "Arial" }}>
      <h3>Thông tin người dùng</h3>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Nhập tên"
          value={name}
          onChange={(e) => setName(e.target.value)}
          style={{ width: "100%", padding: "8px", marginBottom: "10px" }}
        />
        <input
          type="email"
          placeholder="Nhập email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          style={{ width: "100%", padding: "8px", marginBottom: "10px" }}
        />
        <button type="submit" style={{ padding: "8px 16px", background: "green", color: "white" }}>
          Gửi
        </button>
      </form>

      {/* Hiển thị kết quả sau khi submit */}
      {submitted && (
        <div style={{ marginTop: "20px", padding: "10px", background: "#e6f7e6" }}>
          <p><b>Tên:</b> {name}</p>
          <p><b>Email:</b> {email}</p>
        </div>
      )}
    </div>
  );
}

export default UserProfile;
