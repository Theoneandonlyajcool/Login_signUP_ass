import React, { useState, useEffect } from "react";

const Signup = () => {
  const [form, setForm] = useState({
    username: "",
    email: "",
    password: "",
  });

  const [errors, setErrors] = useState({});
  const [isValid, setIsValid] = useState(false);

  // Validation function
  const validate = () => {
    let newErrors = {};

    if (!form.username.trim()) {
      newErrors.username = "Username is required";
    }

    if (!form.email) {
      newErrors.email = "Email is required";
    } else if (!/\S+@\S+\.\S+/.test(form.email)) {
      newErrors.email = "Email format is invalid";
    }

    if (!form.password) {
      newErrors.password = "Password is required";
    } else if (form.password.length < 6) {
      newErrors.password = "Password must be at least 6 characters";
    }

    setErrors(newErrors);
    setIsValid(Object.keys(newErrors).length === 0);
  };

  useEffect(() => {
    validate();
  }, [form]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!isValid) return;
    alert("Signup successful! (You can integrate API here)");
  };

  return (
    <form onSubmit={handleSubmit} className="signup-form">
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
      <button type="submit" disabled={!isValid}>
        Signup
      </button>
    </form>
  );
};

export default Signup;
