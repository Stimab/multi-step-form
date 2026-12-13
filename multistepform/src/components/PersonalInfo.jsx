import { useState } from "react";

export default function PersonalInfo() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  return (
    <div>
      <div className="heading">Personal Info</div>
      <p>Please provide your name, email address and phone number</p>

      <form action="">
        <span>
          <p>Name</p>
          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            type="text"
            placeholder="e.g. Shoga Oluwaseye"
          />
        </span>

        <span>
          <p>Email Address</p>
          <input
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            type="text"
            placeholder="e.g. shogaoluwaseye@gmail.com"
          />
        </span>

        <span>
          <p>Phone Number</p>
          <input
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            type="text"
            placeholder="e.g. +234 9154 607 329"
          />
        </span>
      </form>
    </div>
  );
}
