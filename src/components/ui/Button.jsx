const Button = ({icon, label, click, type, style}) => {
  return (
    <button type={type} onClick={click} className={`${style} bg-(--color-primary) text-white rounded-lg px-4 py-2.5 hover:bg-(--color-secondary) transition-colors cursor-pointer border-2 border-(--color-primary) hover:border-(--color-secondary) flex items-center gap-1.5`}>
      {icon && icon}
      <p className='text-sm'>{label}</p>
    </button>
  )
}

export default Button;