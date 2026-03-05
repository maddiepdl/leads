import React, { useRef, useEffect } from "react";

export default function ProductLanding() {
  // refs for product select, name & email input
  const nameRef = useRef(null);   
  const emailRef = useRef(null);
  const productRef = useRef(null);

  useEffect(() => {
    if (nameRef.current) {
      nameRef.current.focus(); // cursor jumps into full name
    }
  }, []);

  function handleCapture(e) { // reads inputs with .current.value & shows my alert
    e.preventDefault();

    const name = nameRef.current ? nameRef.current.value : "";
    const email = emailRef.current ? emailRef.current.value : "";
    const product = productRef.current ? productRef.current.value : "";

    alert("Name: " + name + "  Email: " + email + "  Product: " + product);

    if (nameRef.current) nameRef.current.value = "";   // clears inputs
    if (emailRef.current) emailRef.current.value = "";
    if (productRef.current) productRef.current.value = "Standard";
    if (nameRef.current) nameRef.current.focus(); // cursor jumps back to name
  }

  return (   // refs attached to inputs 
    <form onSubmit={handleCapture}>
      <label>Full Name</label>
      <input type="text" ref={nameRef} />

      <label>Email</label>
      <input type="email" ref={emailRef} />

      <label>Product Model</label>
      <select ref={productRef} defaultValue="Standard">
        <option>Standard</option>
        <option>Pro</option>
        <option>Ultra</option>
      </select>

      <button type="submit">Submit</button>
    </form>
  );
}
