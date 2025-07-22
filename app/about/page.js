import Link from 'next/link';
import React from 'react';

const about = () => {
  const aboutDeatil = [
    {
    id: 1,
    title: 'About Us',
    description:'we are a IT Company'  
  },
    {
    id: 2,
    title: 'About Product',
    description:'Web Page, web app'  
  },
    {
    id: 3,
    title: 'location',
    description:'Dhaka, Bangladesh'  
  },
  ]
  return (
    <div>
      <h3>This is about Page</h3>
      <ul className="flex gap-6 p-6">
        {aboutDeatil.map((ab, index) => (
          <li key={index}>
            <Link href={`/about/${ab.id}`}>{ab.title}</Link>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default about;