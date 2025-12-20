import React, { useState, useEffect } from 'react'
import { Sun, Moon } from 'lucide-react';
import { cn } from '@/lib/utils';
const ThemeToggle = () => {
    const [isDarkmode, setIsDarkmode] = useState(false);

    useEffect(() => {
        const theme = localStorage.getItem('theme');
        if(theme === 'dark'){
            document.documentElement.classList.add('dark');
            // eslint-disable-next-line react-hooks/set-state-in-effect
            setIsDarkmode(true);
        }else{
            document.documentElement.classList.remove('dark');
            setIsDarkmode(false);
        }
    }, []);
    const toggleDarkmode = () => {
        if(isDarkmode){
            document.documentElement.classList.remove('dark');
            localStorage.setItem('theme', 'light');
            setIsDarkmode(false);
        }else{
            document.documentElement.classList.add('dark');
            localStorage.setItem('theme', 'dark');
            setIsDarkmode(true);
        }
    }
  return (
    <button onClick={toggleDarkmode}   className={cn(
        "fixed max-sm:hidden top-5 right-5 z-50 p-2 rounded-full transition-colors duration-300 cursor-pointer",
        "focus:outlin-hidden"
      )}>
        {isDarkmode ? <Sun className='h-6 w-6 text-yellow-300' /> : <Moon className='h-6 w-6 text-blue-900' />}
    </button>
  )
}

export default ThemeToggle;