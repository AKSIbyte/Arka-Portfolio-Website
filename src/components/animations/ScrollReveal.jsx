import { motion } from 'framer-motion';

export const ScrollReveal = ({ children, delay = 0, direction = "up", distance = 24 }) => {
    const directions = {
        up: { y: distance },
        down: { y: -distance },
        left: { x: distance },
        right: { x: -distance },
    };

    return (
        <motion.div
            initial={{
                opacity: 0,
                ...directions[direction]
            }}
            whileInView={{
                opacity: 1,
                x: 0,
                y: 0
            }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{
                duration: 0.9,
                delay: delay,
                ease: [0.22, 1, 0.36, 1], // ease-out-expo
            }}
        >
            {children}
        </motion.div>
    );
};

export const StaggerContainer = ({ children, delayChildren = 0, staggerBy = 0.1 }) => {
    return (
        <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-80px" }}
            variants={{
                hidden: { opacity: 0 },
                show: {
                    opacity: 1,
                    transition: {
                        staggerChildren: staggerBy,
                        delayChildren: delayChildren,
                    },
                },
            }}
        >
            {children}
        </motion.div>
    );
};

export const StaggerItem = ({ children, distance = 24 }) => {
    return (
        <motion.div
            variants={{
                hidden: { opacity: 0, y: distance },
                show: {
                    opacity: 1,
                    y: 0,
                    transition: {
                        duration: 0.9,
                        ease: [0.22, 1, 0.36, 1]
                    }
                },
            }}
        >
            {children}
        </motion.div>
    );
};
