import React from 'react';

const BugList = ({ bugs }) => {
  if (!bugs.length) return <p>No bugs found.</p>;

  return (
    <ul>
      {bugs.map((bug) => (
        <li key={bug._id}>
          <strong>{bug.title}</strong> - {bug.status}
        </li>
      ))}
    </ul>
  );
};

export default BugList;
