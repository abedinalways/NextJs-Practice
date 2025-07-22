import Link from 'next/link';
import React from 'react';

const Header = () => {
  return (
    <div className="flex justify-evenly items-center bg-gray-400 px-6 py-2 mx-10 rounded-2xl text-green-200">
      <nav>
        <h1>Next Js</h1>
      </nav>
      <ul className="flex gap-4 justify-center">
        <Link href="/" alt="">
          <li>Home</li>
        </Link>
        <Link href='/about' alt='about us'>
          <li>About</li>
        </Link>
        <Link href='/posts' alt='all posts'>
          <li>Posts</li>
        </Link>
        <Link href='/about' alt='about us'>
          <li>About</li>
        </Link>
        <li>Contact Us</li>
      </ul>
      <nav>
        <button type="button" className='bg-orange-600 p-4 text-white rounded-2xl'>Sign In</button>
      </nav>
    </div>
  );
};

export default Header;