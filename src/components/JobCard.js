import { useState } from 'react';


function JobCard({ job, onUpdateJob, onDeleteJob }) {
const [isEditing, setIsEditing] = useState(false);
const [editedJob, setEditedJob] = useState(job);


const handleSave = () => {
onUpdateJob(editedJob);
setIsEditing(false);
};


return (
<article className="job-card">
{isEditing ? (
<>
<input
value={editedJob.company}
onChange={(e) =>
setEditedJob({ ...editedJob, company: e.target.value })
}
/>
<input
value={editedJob.role}
onChange={(e) =>
setEditedJob({ ...editedJob, role: e.target.value })
}
/>
<select
value={editedJob.status}
onChange={(e) =>
setEditedJob({ ...editedJob, status: e.target.value })
}
>
<option>Applied</option>
<option>Interview</option>
<option>Offer</option>
<option>Rejected</option>
</select>
<textarea
value={editedJob.notes}
onChange={(e) =>
setEditedJob({ ...editedJob, notes: e.target.value })
}
/>
<button onClick={handleSave}>Save</button>
</>
) : (
<>
<h3>{job.company}</h3>
<p>{job.role}</p>
<span className={`status ${job.status.toLowerCase()}`}>
{job.status}
</span>
{job.notes && <p className="notes">{job.notes}</p>}
<div className="actions">
<button onClick={() => setIsEditing(true)}>Edit</button>
<button onClick={() => onDeleteJob(job.id)}>Delete</button>
</div>
</>
)}
</article>
);
}


export default JobCard;