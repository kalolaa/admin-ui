function AtomLabel({ children, htmlFor }) {
  return <label htmlFor={htmlFor}>{children}</label>;
}

export default AtomLabel;