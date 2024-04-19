const Footer = () => {
  const currentDate = new Date();

  return (
    <footer className="border bg-black text-white flex flex-col">
      <div></div>
      <div className="h-12 flex justify-center items-center">
        <p className="text-xs">
          © {currentDate.getFullYear()} Martins Clothing - Todos os direitos
          reservados
        </p>
      </div>
    </footer>
  );
};

export default Footer;
