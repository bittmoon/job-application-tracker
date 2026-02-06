import { useEffect, useState } from 'react';
import JobForm from './components/JobForm';
import JobList from './components/JobList';


const STORAGE_KEY = 'job_applications';


function App() {
const [jobs, setJobs] = useState([]);
const [filter, setFilter] = useState('All');


useEffect(() => {
const storedJobs = JSON.parse(localStorage.getItem(STORAGE_KEY));
if (storedJobs) setJobs(storedJobs);
}, []);


useEffect(() => {
localStorage.setItem(STORAGE_KEY, JSON.stringify(jobs));
}, [jobs]);


const addJob = (job) => {
setJobs((prev) => [...prev, job]);
};


const updateJob = (updatedJob) => {
setJobs((prev) =>
prev.map((job) => (job.id === updatedJob.id ? updatedJob : job))
);
};


const deleteJob = (id) => {
if (window.confirm('Are you sure you want to delete this application?')) {
setJobs((prev) => prev.filter((job) => job.id !== id));
}
};


const filteredJobs =
filter === 'All' ? jobs : jobs.filter((job) => job.status === filter);


return (
<main className="container">
<header>
<h1>Job Application Tracker</h1>
<p>Track your job applications in one place</p>
</header>


<JobForm onAddJob={addJob} />


<section className="filter">
<label htmlFor="statusFilter">Filter by status:</label>
<select
id="statusFilter"
value={filter}
onChange={(e) => setFilter(e.target.value)}
>
<option>All</option>
<option>Applied</option>
<option>Interview</option>
<option>Offer</option>
<option>Rejected</option>
</select>
</section>


<JobList
jobs={filteredJobs}
onUpdateJob={updateJob}
onDeleteJob={deleteJob}
/>
</main>
);
}


export default App;