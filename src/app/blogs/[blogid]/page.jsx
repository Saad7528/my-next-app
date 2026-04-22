import React from 'react';

const BlogDetails = async ({params}) => {
    const {blogid} = await params;
    console.log("details", blogid);
    return (
        <div>
            <h1>Blog Details</h1>
        </div>
    );
};

export default BlogDetails;