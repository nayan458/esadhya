// components/animations/ScrollReveal.js
import { motion } from 'framer-motion';

const ScrollReveal = ({
    children,
    direction = 'up',
    delay = 0,
    duration = 0.6,
    distance = 60,
    className = ''
}) => {
    const getInitialPosition = () => {
        switch (direction) {
            case 'up': return { y: distance, opacity: 0 };
            case 'down': return { y: -distance, opacity: 0 };
            case 'left': return { x: distance, opacity: 0 };
            case 'right': return { x: -distance, opacity: 0 };
            case 'scale': return { scale: 0.8, opacity: 0 };
            default: return { y: distance, opacity: 0 };
        }
    };

    const getFinalPosition = () => {
        switch (direction) {
            case 'scale': return { scale: 1, opacity: 1 };
            default: return { x: 0, y: 0, opacity: 1 };
        }
    };

    return (
        <motion.div
            className={className}
            initial={getInitialPosition()}
            whileInView={getFinalPosition()}
            viewport={{ once: true, margin: '-50px' }}
            transition={{
                duration: duration,
                delay: delay,
                ease: [0.25, 0.25, 0, 1]
            }}
        >
            {children}
        </motion.div>
    );
};

export default ScrollReveal;
