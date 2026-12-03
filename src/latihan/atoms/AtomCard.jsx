const AtomCard = ({ children, className = "" }) => {
  return (
    <section className={`min-h-32 rounded-xl p-5 shadow-sm ${className}`}>
      {children}
    </section>
  );
};

export default AtomCard;
