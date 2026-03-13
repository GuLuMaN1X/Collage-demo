const Button = ({ children, href, onClick, className = '', ...props }) => {
  if (href) {
    return (
      <a href={href} className={`button ${className}`} {...props}>
        {children}
      </a>
    );
  }
  return (
    <button className={`button ${className}`} onClick={onClick} {...props}>
      {children}
    </button>
  );
};

export default Button;