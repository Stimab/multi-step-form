import { useState } from "react";

export default function PersonalInfo() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  return (
    <div>
      <div className="heading">Personal info</div>

      <p className="heading-p">
        Please provide your name, email address and phone number
      </p>

      <form action="" className="mt-3 flex flex-col gap-3">
        <span>
          <p className="form-p">Name</p>
          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            type="text"
            placeholder="e.g. Shoga Oluwaseye"
            className="form-input"
            required
          />
        </span>

        <span>
          <p className="form-p">Email Address</p>
          <input
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            type="text"
            placeholder="e.g. shogaoluwaseye@gmail.com"
            className="form-input"
            required
          />
        </span>

        <span>
          <p className="form-p">Phone Number</p>
          <input
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            type="text"
            placeholder="e.g. +234 9154 607 329"
            className="form-input"
            required
          />
        </span>
      </form>
    </div>
  );
}
