import React, { useEffect, useState } from 'react';
import API from '../api';
import BugList from '../components/BugList';
import BugForm from '../components/BugForm';

const Home = () => {
  const [bugs, setBugs] = useState([]);

  const fetchBugs = async () => {
    const res = await API.get('/bugs');
    setBugs(res.data);
  };

  const createBug = async (bugData) => {
    await API.post('/bugs', bugData);
    fetchBugs();
  };

  useEffect(() => {
    fetchBugs();
  }, []);

  return (
    <div>
      <h1>Bug Tracker</h1>
      <BugForm onSubmit={createBug} />
      <BugList bugs={bugs} />
    </div>
  );
};

export default Home;
