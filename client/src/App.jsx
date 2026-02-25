import React, { useState } from 'react';
import Header from './components/Header';
import Timeline from './components/Timeline';
import CardDisplay from './components/CardDisplay';
import Footer from './components/Footer';
import { data } from './data';

function App() {
    const [activeKey, setActiveKey] = useState(null);

    const handleDotClick = (key) => {
        setActiveKey(key);
    };

    const handleClose = () => {
        setActiveKey(null);
    };

    return (
        <div className="bg-white text-gray-900 min-h-screen flex flex-col items-center py-20 px-4">
            <Header />
            <Timeline
                data={data}
                activeKey={activeKey}
                onDotClick={handleDotClick}
            />
            <CardDisplay
                activeKey={activeKey}
                data={data}
                onClose={handleClose}
            />
            <Footer />
        </div>
    );
}

export default App;
