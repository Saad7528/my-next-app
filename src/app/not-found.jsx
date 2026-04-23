import Link from 'next/link';
import React from 'react';

import { Roboto } from 'next/font/google'
 
const roboto = Roboto({
  weight: '400',
  subsets: ['latin'],
})
import { Poly } from 'next/font/google'
 
const poly = Poly({
  weight: '400',
  subsets: ['latin'],
})


const NotFound = () => {
    return (
        <div className={poly.className}>
                <h1 className='text-5xl font-bold'>Vai Ai page ta NAI. URL thik kore den </h1>   
                <Link href={"/"}><button className='btn '>Home Page</button></Link>        
        </div>
    );
};

export default NotFound;