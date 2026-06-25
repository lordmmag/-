import { useState, useRef } from 'react';
import classes from './Button.module.css';

export default function Button({ children, tag = 'button', typeClass }) {
  const [isActive, setIsActive] = useState(false);
  const clickTimer = useRef(null);

  const handleClick = () => {
    if (clickTimer.current === null) {
        clickTimer.current = setTimeout(() => {
            setIsActive(true);
            clickTimer.current = null;
        }, 500);
    } else {
        clearTimeout(clickTimer.current);
        clickTimer.current = null;
        setIsActive(false);
    }
  };

  const activeClass = isActive ? classes.active : '';
  const buttonClassName = `${classes.button} ${typeClass || ''} ${activeClass}`.trim();

  let Tag = tag;

  return (
    <Tag className={buttonClassName} onClick={handleClick}>
      {children}
    </Tag>
  );
}