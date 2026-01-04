import React, { useState } from "react";
import "./App.css";

function Form() {
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [gender, setGender] = useState("");
  const [subject, setSubject] = useState("");
  const[file, setFile] = useState();
  const [about, setAbout] = useState("");
  const [url, setUrl] = useState("");
  const [choice, setChoice] = useState("");

  const [firstNameError, setFirstNameError] = useState("");
  const [emailError, setEmailError] = useState("");
  const [phoneError, setPhoneError] = useState("");
  const [genderError, setGenderError] = useState("");
  const [subjectError, setSubjectError] = useState("");

  const handleCheckbox = (e) => {
    const value = e.target.value;

    if (subjects.includes(value)) {
      setSubjects(subjects.filter((s) => s !== value));
    } else {
      setSubjects([...subjects, value]);
    }
  };
  const handleSubmit = (e) => {
    e.preventDefault();

    if (firstName == "") {
      setFirstNameError("First name is required");
      return;
    }

    if (email == "") {
      setEmailError("Email is required");
      return;
    }

    if (phone.length !== 10) {
      setPhoneError("Phone number must be 10 digits");
      return;
    }

    if (gender == "") {
      setGenderError("Select gender");
      return;
    }

    console.log(
      firstName,
      lastName,
      email,
      phone,
      gender,
      subject,
      file,
      url,
      choice,
      about
    );

    alert("Form Submitted");

    handleReset();
  };

  const handleReset = () => {
    setFirstName("");
    setLastName("");
    setEmail("");
    setPhone("");
    setGender("");
    setSubject("");
    setFile("");
    setAbout("");
    setUrl("");
    setChoice("");

    setFirstNameError("");
    setEmailError("");
    setPhoneError("");
    setGenderError("");
    setSubjectError("");
  };

  return (
    <div className="parent">
      <h2>Form in React</h2>

      <form onSubmit={handleSubmit}>
        <label>First Name*</label>
        <input
          type="text"
          value={firstName}
          placeholder="Enter First Name"
          onChange={(e) => setFirstName(e.target.value)}
        />
        {firstNameError && <p className="error">{firstNameError}</p>}

        <label>Last Name*</label>
        <input
          type="text"
          value={lastName}
          placeholder="Enter Last Name"
          onChange={(e) => setLastName(e.target.value)}
        />

        <label>Email*</label>
        <input
          type="email"
          value={email}
          placeholder="Enter Email"
          onChange={(e) => setEmail(e.target.value)}
        />
        {emailError && <p className="error">{emailError}</p>}

        <label>Contact*</label>
        <input
          type="tel"
          value={phone}
          placeholder="Enter Mobile Number"
          onChange={(e) => setPhone(e.target.value)}
        />
        {phoneError && <p className="error">{phoneError}</p>}

        <label>Gender*</label>
        <div>
          <input
            type="radio"
            name="gender"
            value="Male"
            onChange={(e) => setGender(e.target.value)}
          /> Male
          <input
            type="radio"
            name="gender"
            value="Female"
            onChange={(e) => setGender(e.target.value)}
          /> Female
          <input
            type="radio"
            name="gender"
            value="Other"
            onChange={(e) => setGender(e.target.value)}
          /> Other
        </div>
        {genderError && <p className="error">{genderError}</p>}

        <label>Your best Subject*</label>
        <div>
          <input
            type="checkbox"
            value="English"
            onChange={handleCheckbox} /> English
          <input
            type="checkbox"
            value="Maths"
            onChange={handleCheckbox} /> Maths
          <input
            type="checkbox"
            value="Physics"
            onChange={handleCheckbox} /> Physics
        </div>
        {subjectError && <p className="error">{subjectError}</p>}

          <label htmlFor="file">Select file:
            <input 
             id="file" 
             type="file" 
             onChange={(e) => {
             setFile(e.target.files[0]);
          }} />
          </label>

        <label>Enter URL</label>
        <input
          type="url"
          value={url}
          placeholder="Enter URL"
          onChange={(e) => setUrl(e.target.value)}
        />

        <label>Select your choice</label>
        <select value={choice} onChange={(e) => setChoice(e.target.value)}>
          <option value="">Select your Ans</option>
          <option value="Option 1">Option 1</option>
          <option value="Option 2">Option 2</option>
        </select>

        <label>About</label>
        <textarea
          value={about}
          placeholder="About yourself"
          onChange={(e) => setAbout(e.target.value)}
        />

        <div className="buttons">
          <button type="button" onClick={handleReset}>
            Reset
          </button>
          <button type="submit">Submit</button>
        </div>
      </form>
    </div>
  );
}

export default Form;


