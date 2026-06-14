import { useState } from "react";

const CONTACT_API_URL = import.meta.env.VITE_CONTACT_API_URL;

export default function Contact(){
  const [isSending, setIsSending] = useState(false);
  const [status, setStatus] = useState({ type: "", message: "" });

  const send = async (e) => {
    e.preventDefault();

    if (!CONTACT_API_URL) {
      setStatus({
        type: "error",
        message: "Contact endpoint is not configured yet. Please set VITE_CONTACT_API_URL.",
      });
      return;
    }

    const form = e.currentTarget;
    const formData = new FormData(form);
    const payload = {
      name: String(formData.get("name") || ""),
      email: String(formData.get("email") || ""),
      message: String(formData.get("message") || ""),
      submittedAt: new Date().toISOString(),
    };
    const isGoogleScript = CONTACT_API_URL.includes("script.google.com");

    setIsSending(true);
    setStatus({ type: "", message: "" });

    try {
      const requestBody = isGoogleScript
        ? new URLSearchParams({
            name: payload.name,
            email: payload.email,
            message: payload.message,
            submittedAt: payload.submittedAt,
            timestamp: payload.submittedAt,
          })
        : JSON.stringify(payload);

      const response = await fetch(CONTACT_API_URL, {
        method: "POST",
        mode: isGoogleScript ? "no-cors" : "cors",
        headers: isGoogleScript
          ? {
              "Content-Type": "application/x-www-form-urlencoded;charset=UTF-8",
            }
          : {
              "Content-Type": "application/json",
            },
        body: requestBody,
      });

      if (!isGoogleScript && !response.ok) {
        throw new Error("Request failed");
      }

      setStatus({
        type: "success",
        message: isGoogleScript
          ? "Message sent successfully!"
          : "Message sent successfully!",
      });

      form.reset();
    } catch (error) {
      setStatus({
        type: "error",
        message: error instanceof Error ? error.message : "Could not send message right now. Please try again.",
      });
    } finally {
      setIsSending(false);
    }
  };

return(
<div className="container">
<h1 className="page-title">Contact</h1>
<p className="page-subtitle">Email: research.prabha.r@gmail.com · T John Institute of Technology, Bangalore</p>
<p className="page subtitle">Contact Info - Mobile(India):+91-9980929663,8973665145</p>

<form className="card form-wrap" onSubmit={send}>
<input name="name" type="text" placeholder="Your name" required />
<input name="email" type="email" placeholder="Your email" required />
<textarea name="message" placeholder="Write your message" rows="6" required/>
<button className="btn" disabled={isSending}>{isSending ? "Sending..." : "Send Message"}</button>
{status.message && <p role="status">{status.message}</p>}
</form>
</div>
);
}
