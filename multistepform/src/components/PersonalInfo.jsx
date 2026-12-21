import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function PersonalInfo({ dispatch }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [hasSubmitted, setHasSubmitted] = useState(false);
  const navigate = useNavigate();

  const trimmedEmail = email.trim();
  const trimmedPhone = phone.trim();
  const phoneDigits = trimmedPhone.replace(/\D/g, "");
  const errors = {
    name: name.trim() ? "" : "This field is required",
    email: !trimmedEmail
      ? "This field is required"
      : /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)
        ? ""
        : "Invalid email address",
    phone: !trimmedPhone
      ? "This field is required"
      : /^\+?[\d\s()-]+$/.test(trimmedPhone) &&
          phoneDigits.length >= 7 &&
          phoneDigits.length <= 15
        ? ""
        : "Invalid phone number",
  };

  function handleSubmit(event) {
    event.preventDefault();
    setHasSubmitted(true);

    if (Object.values(errors).every((error) => !error)) {
      navigate("/select-plan");
      dispatch({ type: "2", payload: "2" });
    }
  }

  return (
    <div>
      <div className="heading">Personal info</div>

      <p className="heading-p">
        Please provide your name, email address and phone number
      </p>

      <form
        id="personal-info-form"
        noValidate
        onSubmit={handleSubmit}
        className="mt-3 flex flex-col gap-3 md:mt-8 md:gap-6.5"
      >
        <div>
          <div className="flex items-center justify-between">
            <label htmlFor="name" className="form-p">
              Name
            </label>
            {hasSubmitted && errors.name && (
              <span
                id="name-error"
                role="alert"
                className="text-[12px] font-medium text-red-500"
              >
                {errors.name}
              </span>
            )}
          </div>
          <input
            id="name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            type="text"
            placeholder="e.g. Shoga Oluwaseye"
            className={`form-input ${
              hasSubmitted && errors.name ? "form-input-error" : ""
            }`}
            required
            aria-invalid={Boolean(hasSubmitted && errors.name)}
            aria-describedby={
              hasSubmitted && errors.name ? "name-error" : undefined
            }
          />
        </div>

        <div>
          <div className="flex items-center justify-between">
            <label htmlFor="email" className="form-p">
              Email Address
            </label>
            {hasSubmitted && errors.email && (
              <span
                id="email-error"
                role="alert"
                className="text-[12px] font-medium text-red-500"
              >
                {errors.email}
              </span>
            )}
          </div>
          <input
            id="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            type="email"
            placeholder="e.g. shogaoluwaseye@gmail.com"
            className={`form-input ${
              hasSubmitted && errors.email ? "form-input-error" : ""
            }`}
            required
            aria-invalid={Boolean(hasSubmitted && errors.email)}
            aria-describedby={
              hasSubmitted && errors.email ? "email-error" : undefined
            }
          />
        </div>

        <div>
          <div className="flex items-center justify-between">
            <label htmlFor="phone" className="form-p">
              Phone Number
            </label>
            {hasSubmitted && errors.phone && (
              <span
                id="phone-error"
                role="alert"
                className="text-[12px] font-medium text-red-500"
              >
                {errors.phone}
              </span>
            )}
          </div>
          <input
            id="phone"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            type="tel"
            placeholder="e.g. +234 9154 607 329"
            className={`form-input ${
              hasSubmitted && errors.phone ? "form-input-error" : ""
            }`}
            required
            aria-invalid={Boolean(hasSubmitted && errors.phone)}
            aria-describedby={
              hasSubmitted && errors.phone ? "phone-error" : undefined
            }
          />
        </div>
      </form>
    </div>
  );
}
