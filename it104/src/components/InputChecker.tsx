import React, { useState } from "react";

function InputChecker() {
  const [text, setText] = useState("");

  const handleChange = (e) => {
    setText(e.target.value);
  };

  return (
    <div style={{ maxWidth: "400px", margin: "20px auto", fontFamily: "Arial" }}>
      <h3>Kiểm tra độ dài chuỗi nhập vào</h3>
      <input
        type="text"
        value={text}
        onChange={handleChange}
        placeholder="Nhập vào đây"
        style={{ width: "100%", padding: "8px", marginTop: "10px" }}
      />

      {}
      {text.length > 5 && (
        <p style={{ color: "red", marginTop: "10px" }}>
          Chuỗi nhập vào dài hơn 5 ký tự!
        </p>
      )}
    </div>
  );
}

export default InputChecker;
