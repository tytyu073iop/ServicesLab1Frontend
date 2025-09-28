'use client'

import { useEffect, useState } from 'react';
import RosterForm from '../components/RosterForm';
import RosterList from '../components/RosterList';

export const fetchData = async () => {
    const res = await fetch('http://localhost:5268/');
    const data = await res.json();
    return data;
};

export default function Home() {
  const [rosters, setRosters] = useState([]);

  const fetchRosters = async () => {
    setRosters(await fetchData());
    console.log(typeof(rosters));
  }

  useEffect(() => {
    fetchRosters();
  }, []);

  return (
    <div style={{ padding: '2rem' }}>
      <h1>Team Roster</h1>
      <RosterForm onSuccess={fetchRosters} />
      <RosterList rosters={rosters} />
    </div>
  );
}
