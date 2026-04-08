import { useState, useEffect } from 'react';

interface UseHeaderReturn {
    isActive: boolean;
    changeActive: () => void;
}

const useHeader = (): UseHeaderReturn => {
    const [isActive, setIsActive] = useState<boolean>(false)

    const changeActive = (): void => {
        setIsActive(prev => {
            document.body.classList.toggle('isLock', !prev)
            return !prev
        })
    }

    useEffect(() => {
        return () => {
            document.body.classList.remove('isLock')
        }
    }, [])

    return {
        isActive,
        changeActive
    }
}

export default useHeader