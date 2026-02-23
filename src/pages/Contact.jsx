export default function Contact(){
const send=(e)=>{
e.preventDefault();
window.location.href=`mailto:research.prabha.r@gmail.com?subject=Portfolio Contact&body=${e.target.message.value}`;
};

return(
<div className="container">
<h1 className="page-title">Contact</h1>
<p className="page-subtitle">Email: research.prabha.r@gmail.com · T John Institute of Technology, Bangalore</p>
<p className="page subtitle">Contact Info - Mobile(India):+91-9980929663,8973665145</p>

<form className="card form-wrap" onSubmit={send}>
<textarea name="message" placeholder="Write your message" rows="6" required/>
<button className="btn">Send Message</button>
</form>
</div>
);
}
