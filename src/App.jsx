import { useState, useEffect } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import "./App.css";
import en from "./en.json";
import hi from "./hi.json";

function App() {
  const [lang, setLang] = useState("hi");
  const text = lang === "hi" ? hi : en;

  const [roll, setRoll] = useState("");
  const [captcha, setCaptcha] = useState("");       // user input
  const [captchaValue, setCaptchaValue] = useState({num1: 0, num2: 0});  // actual captcha

  // Generate random captcha
  const generateCaptcha = () => {
    const num1 = Math.floor(Math.random() * 10); // 0-9
    const num2 = Math.floor(Math.random() * 10); // 0-9
    setCaptchaValue({ num1, num2 });
    setCaptcha("");  // clear input
  };

  // Generate captcha on first render
  useEffect(() => {
    generateCaptcha();
  }, []);

  const handleSubmit = () => {
    const sum = captchaValue.num1 + captchaValue.num2;
    if (parseInt(captcha) !== sum) {
      alert(text.captchaError);
      generateCaptcha();  // regenerate captcha if wrong
    } else {
      alert(text.success);
      generateCaptcha();  // regenerate captcha after success too
      setRoll("");
    }
  };

  return (
    <>
      {/* HEADER */}
      <header className="app-header">
        <div className="container">
          <div className="row align-items-center">
            <div className="col-8 col-md-9">
              <h5 className="board-title mb-1">
                माध्यमिक शिक्षा मंडल, मध्यप्रदेश
              </h5>
              <p className="board-subtitle mb-0">
                Madhya Pradesh Board of Secondary Education
              </p>
            </div>

            <div className="col-4 col-md-3 text-end d-flex justify-content-end align-items-center gap-2">
              <img
                src="https://th.bing.com/th/id/OIP.qSfkEskmGBN7-Q3zQcG5QgHaEO?w=289&h=180&c=7&r=0&o=7&pid=1.7&rm=3"
                alt="MP Online"
                className="mp-logo"
              />
              <select
                className="form-select lang-select"
                value={lang}
                onChange={(e) => setLang(e.target.value)}
              >
                <option value="hi">हिंदी</option>
                <option value="en">English</option>
              </select>
            </div>
          </div>
        </div>
      </header>

      {/* FORM */}
      <div className="container mt-5 form">
        <div className="row justify-content-center">
          <div className="col-lg-5 col-md-7 col-sm-10">
            <div className="card-box p-4">
              <h5 className="text-center mb-4 text-primary fw-bold">
                {text.exam}
              </h5>

              <div className="mb-3">
                <label className="form-label fw-semibold">
                  {text.roll}
                </label>
                <input
                  type="text"
                  className="form-control"
                  value={roll}
                  onChange={(e) => setRoll(e.target.value)}
                  placeholder="Enter Roll Number"
                />
              </div>

              <div className="mb-3">
                <label className="form-label fw-semibold">Captcha</label>
                <div className="d-flex align-items-center gap-3">
                  <div className="captcha-box">
                    {captchaValue.num1} + {captchaValue.num2} =
                  </div>
                  <input
                    type="text"
                    className="form-control"
                    placeholder="Answer"
                    value={captcha}
                    onChange={(e) => setCaptcha(e.target.value)}
                  />
                </div>
              </div>

              <div className="text-center mt-4">
                <button
                  className="btn btn-success"
                  onClick={handleSubmit}
                >
                  {text.submit}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default App;
