import Link from 'next/link';
import React from 'react';


export const metadata= {
  title: 'Users',
  description: 'All User Data hare',
}

const UsersPage = async () => {
    const res = await fetch('https://jsonplaceholder.typicode.com/users');
    const users = await res.json();
    console.log(users);
    return (
        <div className=' mt-10 grid grid-cols-4 gap-4'>
            {
                users.map(user =>
                    <div key={user.id} className=''>
                        <div className="card bg-primary text-primary-content w-96 ">
                            <div className="card-body">
                                <h2 className="card-title">{user.name}</h2>
                                <p>A card component has a figure, a body part, and inside body there are title and actions parts</p>
                                <div className="card-actions justify-end">
                                    <Link href={`/users/${user.id}`} ><button className="btn">Show Details</button></Link>
                                </div>
                            </div>
                        </div>
                    </div>)
            }
        </div>
    );
};

export default UsersPage;