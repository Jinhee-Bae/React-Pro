import React, { useState } from 'react';

export default function AppMentor() {
  const [person, setPerson] = useState({
    name: 'Jinhee',
    title: 'Software Engineer',
    mentors: [
      {
        name: 'Bob',
        title: 'senior developer',
      },
      {
        name: 'James',
        title: 'senior developer',
      },
    ],
  });
  return (
    <div>
      <h1>
        {person.name} is {person.title}
      </h1>
      <p>mentor of {person.name}:</p>
      <ul>
        {person.mentors.map((mentor, index) => (
          <li key={index}>
            {mentor.name} ({mentor.title})
          </li>
        ))}
      </ul>
      <button
        onClick={() => {
          const prevName = prompt(`who's name would like to change?`);
          const currentName = prompt(`which name is it?`);
          setPerson((prev) => ({
            ...prev, mentors: person.mentors.map((mentor) => {
              if (mentor.name === prevName) {
                return { ...mentor, name: currentName };
              }
              return mentor;
             }),
          }));
        }}
      >
        change name of mentor
      </button>
      <button
        onClick={() => {
          const prevName = prompt(`what is name of the mentor?`);
          const currentName = prompt(`which title is he or she have?`);
          setPerson((prev) => ({
            ...prev, mentors: [...prev.mentors, {name: prevName, title:currentName}],
          }));
        }}> Add new Mentor </button>
      <button
        onClick={() => {
          const name = prompt(`who's name would like to remove?`);
          setPerson((prev) => ({
            ...prev, mentors: person.mentors.filter((m) => m.name !== name) ,
          }));
        }}
        > Remove new Mentor </button>
    </div>
  );
}
