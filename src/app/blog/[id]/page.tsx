import React from 'react';

const BlogPage = async({params} : {params: Promise<{id: string}>}) => {
    const {id} = await params
    return (
        <div>
            <h1>This is the id: {id}</h1>
            
        </div>
    );
};

export default BlogPage;