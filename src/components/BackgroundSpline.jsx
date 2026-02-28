import React from 'react';
import Spline from '@splinetool/react-spline';

const BackgroundSpline = () => {
    return (
        <div
            className="absolute inset-0 hidden lg:block"
            style={{ zIndex: 0, width: '100%', height: '100%' }}
        >
            <div
                className="absolute opacity-60 flex items-center justify-center will-change-transform"
                style={{
                    width: '100%',
                    height: '140%',
                    top: 'calc(-20% + 35px)',
                    left: 0,
                    transform: 'scale(0.6) translateX(35%) translateY(-10%)',
                }}
            >
                <Spline
                    scene="https://prod.spline.design/I-uTAKBloT4xE4RG/scene.splinecode"
                    style={{ width: '100%', height: '100%' }}
                />
            </div>
        </div>
    );
};

export default BackgroundSpline;
