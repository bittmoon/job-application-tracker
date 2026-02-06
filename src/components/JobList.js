import JobCard from './JobCard';


function JobList({ jobs, onUpdateJob, onDeleteJob }) {
if (jobs.length === 0) {
return <p className="empty">No job applications yet.</p>;
}


return (
<section className="job-list">
{jobs.map((job) => (
<JobCard
key={job.id}
job={job}
onUpdateJob={onUpdateJob}
onDeleteJob={onDeleteJob}
/>
))}
</section>
);
}


export default JobList;