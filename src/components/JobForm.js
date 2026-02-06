import { useState } from 'react';


function JobForm({ onAddJob }) {
const [company, setCompany] = useState('');
const [role, setRole] = useState('');
const [status, setStatus] = useState('Applied');
const [notes, setNotes] = useState('');


const handleSubmit = (e) => {
e.preventDefault();


if (!company || !role) return;


onAddJob({
id: Date.now(),
company,
role,
status,
notes,
});


setCompany('');
setRole('');
setStatus('Applied');
setNotes('');
};


return (
<form className="job-form" onSubmit={handleSubmit}>
<input
type="text"
placeholder="Company name"
value={company}
onChange={(e) => setCompany(e.target.value)}
required
/>
<input
type="text"
placeholder="Role title"
value={role}
onChange={(e) => setRole(e.target.value)}
required
/>
<select value={status} onChange={(e) => setStatus(e.target.value)}>
<option>Applied</option>
<option>Interview</option>
<option>Offer</option>
<option>Rejected</option>
</select>
<textarea
placeholder="Notes (optional)"
value={notes}
onChange={(e) => setNotes(e.target.value)}
/>
<button type="submit">Add Application</button>
</form>
);
}


export default JobForm;