import Password from "antd/es/input/Password";
import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

const Signup = () => {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    username: "",
    email: "",
    password: "",
  });

  // Validation function
  const validate = () => {
    let newErrors = {};

    if (form.username == "") {
      newErrors.username = "Username is required";
    } else if (form.email == "") {
      if (!/\S+@\S+\.\S+/.test(form.email)) {
        newErrors.email = "Email format is invalid";
      } else {
        newErrors.email = "Email is required";
      }
    } else if (form.password == "") {
      newErrors.password = "Password is required";
    } else if (form.password == "") {
      if (form.password.length < 6) {
        newErrors.password = "Password must be at least 6 characters";
      } else {
        newErrors.password = "Password is required";
      }
    } else {
      console.log("Unexpected error");
    }
  };

  // useEffect(() => {
  //   validate();
  // }, [form]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    await e.preventDefault();

    const res = await fetch(
      "https://typescript-auth-d8zb.onrender.com/api/users",
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          userName: form.username,
          email: form.email,
          Password: form.password,
        }),
      }
    );
    const data = res.json();
    console.log(data);
  };

  return (
    <div
      style={{
        // border: "2px solid blue",
        width: "100%",
        height: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <form
        onSubmit={async (e) => {
          // e.preventDefault();
          await handleSubmit();
          // setForm({ username: "", email: "", password: "" });
        }}
        className="signup-form"
      >
        <h2>Signup</h2>

        {/* Username */}
        <input
          type="text"
          name="username"
          placeholder="Username"
          value={form.username}
          onChange={handleChange}
          className={errors.username ? "invalid" : ""}
        />
        {errors.username && <p className="error">{errors.username}</p>}

        {/* Email */}
        <input
          type="email"
          name="email"
          placeholder="Email"
          value={form.email}
          onChange={handleChange}
          className={errors.email ? "invalid" : ""}
        />
        {errors.email && <p className="error">{errors.email}</p>}

        {/* Password */}
        <input
          type="password"
          name="password"
          placeholder="Password"
          value={form.password}
          onChange={handleChange}
          className={errors.password ? "invalid" : ""}
        />
        {errors.password && <p className="error">{errors.password}</p>}

        {/* Signup Button */}
        <button type="submit">Signup</button>
      </form>
    </div>
  );
};

export default Signup;
