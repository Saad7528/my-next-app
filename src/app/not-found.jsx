import Link from 'next/link';
import React from 'react';

const NotFound = () => {
    return (
        <div>
                <h1 className='text-5xl font-bold'>Vai Ai page ta NAI. URL thik kore den </h1>   
                <Link href={"/"}><button className='btn '>Home Page</button></Link>        
        </div>
    );
};

export default NotFound;