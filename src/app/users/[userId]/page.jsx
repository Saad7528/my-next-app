import React from 'react';

const UserIdPage = async ({params}) => {
    const {userId} = await params;
    const res = await fetch(`https://jsonplaceholder.typicode.com/users/${userId}`)
    const user = await res.json();
console.log(userId);
    return (
        <div className='mt-10'>
            <h1 className='text-3xl font-bold'>{user.name}</h1>
            <h2 className='text-2xl font-bold'>{user.email}</h2>
            <h2 className='text-2xl font-bold'>{user.phone}</h2>
            
        </div>
    );
};

export default UserIdPage;