import Image from 'next/image';
import React from 'react';

export const metadata= {
  title: 'Profile',
  description: 'Profile Data hare',
}

const Profile = () => {
    return (
        <div>
                <h1>Update your Profile</h1>
                <Image width="500" height="600" src={"/Saad.jpg"} alt='Saad'></Image>
        </div>
    );
};

export default Profile;