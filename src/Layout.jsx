import React from 'react';


const Layout = ({children}) => {
    return (
        <>
            <div className="bg-cream-200 w-full">
                    {children}
            </div>
        </>
    );
};

export default Layout;